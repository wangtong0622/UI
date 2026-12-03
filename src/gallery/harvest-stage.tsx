import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react"
import { CheckIcon, ClipboardIcon, CodeIcon, MoonIcon, SunIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Section } from "@/gallery/frame"
import { harvest, type HarvestItem } from "@/gallery/harvest-catalog"
import { harvestKind, type HarvestKind } from "@/gallery/harvest-kinds"
import { harvestPreview } from "@/gallery/harvest-preview"
import { componentName, getSource, sourceSnippet, usageSnippet } from "@/gallery/harvest-code"
import { cn } from "@/lib/utils"

const views = Object.fromEntries(
  harvest.map((item) => [
    item.id,
    lazy(() => item.load().then((mod) => ({ default: (mod.default ?? EmptyView) as ComponentType<{ children?: ReactNode }> }))),
  ]),
) as Record<string, ComponentType<{ children?: ReactNode }>>

const BATCH = 24

function EmptyView() {
  return <p className="p-6 text-sm text-muted-foreground">这个组件没有可显示的内容。</p>
}

class Boundary extends Component<{ resetKey: string; children: ReactNode }, { error: boolean }> {
  state = { error: false }
  static getDerivedStateFromError() {
    return { error: true }
  }
  componentDidUpdate(prev: { resetKey: string; children: ReactNode }) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: false })
  }
  render() {
    if (this.state.error) return <p className="p-6 text-sm text-muted-foreground">这个组件没能跑起来。</p>
    return this.props.children
  }
}

const SKIP_TAGS = new Set(["STYLE", "LINK", "SCRIPT", "META", "TEMPLATE", "NOSCRIPT"])

/**
 * 有不少组件是在自己的 effect 里先量容器尺寸、再手搓 DOM（canvas/svg）。
 * 容器一开始是 0×0 的话，画出来就是空的，而且不会再补画。
 *
 * 所以这里在组件挂载时（layout effect，比组件自己的 useEffect 早），
 * 先把根节点的尺寸撑起来，让它内部有可用的参照框。
 */
function Fit({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return
    // 有些组件会先渲染一个 <style>，真正的界面在后面的兄弟节点上
    let comp: HTMLElement | null = null
    for (const child of Array.from(host.children)) {
      if (SKIP_TAGS.has(child.tagName)) continue
      comp = child as HTMLElement
      break
    }
    if (!comp) return
    const position = getComputedStyle(comp).position
    if (position === "absolute" || position === "fixed") return
    const rect = comp.getBoundingClientRect()
    const hostRect = host.getBoundingClientRect()
    const width = hostRect.width
    const height = hostRect.height
    if (width < 4 || height < 4) return
    // w-screen 之类的组件别横向撑出预览框
    comp.style.maxWidth = `${width}px`
    if (rect.width < 4 || rect.height < 4) {
      comp.style.width = `${width}px`
      comp.style.height = `${height}px`
    }
  })
  // 这里不能用 display:contents——有组件会量自己父元素的宽度，
  // contents 元素没有盒子，量出来是 0。
  return <div ref={ref} className="absolute inset-0 flex items-center justify-center">{children}</div>
}

/**
 * 只挂载视口附近的组件。
 * 一页有上百个组件，很多是 WebGL/canvas 的——浏览器同时只允许十来个
 * WebGL 上下文，超了会把旧上下文丢掉，表现就是「点一下浏览器就卡死」。
 * 所以进到视口附近才挂载，离开就卸载。
 */
function LazyMount({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") {
      setShow(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => setShow(entry.isIntersecting),
      { rootMargin: "400px" },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className="absolute inset-0">{show ? children : null}</div>
}

function CardPreview({ id, dark }: { id: string; dark: boolean }) {
  const View = views[id]
  if (!View) return null
  const preview = harvestPreview[id]
  const sample =
    preview?.child === "text"
      ? "示例文字"
      : preview?.child === "box"
        ? <div className="rounded-2xl border bg-background px-8 py-10 text-sm shadow-sm">示例</div>
        : null
  const rawProps = preview?.props
  const props = typeof rawProps === "function" ? rawProps(dark) : rawProps
  const filter = preview?.filter
  return (
    // text-foreground 不能省：.dark 只改 CSS 变量，继承下来的 color 不会跟着变
    <div
      className={cn(
        "relative size-full overflow-hidden text-foreground",
        dark ? "dark bg-neutral-950" : "bg-muted/30",
      )}
    >
      <Fit>
        <Boundary resetKey={id}>
          <Suspense fallback={<p className="p-4 text-xs text-muted-foreground">正在载入</p>}>
            {filter ? (
              <div className="relative flex size-full items-center justify-center">
                <View key={id} {...props} />
                <div
                  style={{ filter: `url(#${filter.id})` }}
                  className="rounded-2xl bg-gradient-to-br from-sky-400 via-fuchsia-500 to-amber-300 px-10 py-6 text-lg font-bold text-white"
                >
                  滤镜效果
                </div>
              </div>
            ) : props && sample !== null ? (
              // 既要 props 又要 children 的组件，两个都得给
              <View key={id} {...props}>{sample}</View>
            ) : props ? (
              <View key={id} {...props} />
            ) : sample === null ? (
              <View key={id} />
            ) : (
              <View key={id}>{sample}</View>
            )}
          </Suspense>
        </Boundary>
      </Fit>
    </div>
  )
}

function CopyButtons({ item }: { item: HarvestItem }) {
  const [done, setDone] = useState<"" | "usage" | "source">("")

  const copy = useCallback(
    async (mode: "usage" | "source") => {
      try {
        const source = await getSource(item.path)
        const name = componentName(source, item.id)
        const text = mode === "usage" ? usageSnippet(item, name) : sourceSnippet(item, source)
        await navigator.clipboard.writeText(text)
        setDone(mode)
        window.setTimeout(() => setDone(""), 1600)
        toast.success(mode === "usage" ? "用法已复制" : "源码已复制")
      } catch {
        toast.error("复制失败，浏览器不让读剪贴板")
      }
    },
    [item],
  )

  return (
    <>
      <Button size="sm" variant="outline" className="h-8" onClick={() => copy("usage")}>
        {done === "usage" ? <CheckIcon /> : <ClipboardIcon />}
        复制用法
      </Button>
      <Button size="sm" variant="outline" className="h-8" onClick={() => copy("source")}>
        {done === "source" ? <CheckIcon /> : <CodeIcon />}
        复制源码
      </Button>
    </>
  )
}

function ComponentCard({ item, darkDefault }: { item: HarvestItem; darkDefault: boolean }) {
  const [dark, setDark] = useState(darkDefault)
  const need = harvestPreview[item.id]?.needs
  // 只能一种底色显示的组件（needs），直接锁死底色
  const isDark = need ? need === "dark" : dark

  return (
    <div data-card className="flex flex-col overflow-hidden rounded-2xl border bg-card">
      <div className="flex items-baseline justify-between gap-3 px-4 pt-3.5">
        <h3 className="truncate text-sm font-medium">{item.label}</h3>
        <span className="shrink-0 text-xs text-muted-foreground">{item.source}</span>
      </div>
      <div data-preview className="relative mx-4 mt-3 h-56 overflow-hidden rounded-xl border">
        <LazyMount>
          <CardPreview id={item.id} dark={isDark} />
        </LazyMount>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 p-3">
        <Button
          size="sm"
          variant="outline"
          className="h-8"
          disabled={Boolean(need)}
          onClick={() => setDark((value) => !value)}
        >
          {isDark ? <MoonIcon /> : <SunIcon />}
          {isDark ? "深色底" : "浅色底"}
        </Button>
        <CopyButtons item={item} />
      </div>
    </div>
  )
}

/** 单独占一大块的预览，给图表词典、滚动、窗口这些页面用 */
export function HarvestFrame({ id, dark = false }: { id: string; dark?: boolean }) {
  return (
    <div className="relative h-[34rem] overflow-auto rounded-2xl border">
      <div className="absolute inset-0">
        <CardPreview id={id} dark={dark} />
      </div>
    </div>
  )
}

export function harvestByKind(kind: HarvestKind | HarvestKind[]) {
  const kinds = Array.isArray(kind) ? kind : [kind]
  return harvest.filter((item) => kinds.includes(harvestKind[item.id]))
}

export function HarvestStage({
  kind,
  kicker,
  title,
  note,
}: {
  kind: HarvestKind | HarvestKind[]
  kicker: string
  title: string
  note: string
}) {
  const items = useMemo(() => harvestByKind(kind), [kind])
  const [source, setSource] = useState("全部")
  const [query, setQuery] = useState("")
  const [count, setCount] = useState(BATCH)
  const sources = useMemo(() => ["全部", ...Array.from(new Set(items.map((item) => item.source)))], [items])
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return items.filter((item) => {
      if (source !== "全部" && item.source !== source) return false
      if (!needle) return true
      return item.label.toLowerCase().includes(needle) || item.id.includes(needle)
    })
  }, [items, query, source])

  // 背景/特效/光标这类基本都画浅色粒子，默认深底；其余默认浅底
  const darkDefault = kind === "bg" || kind === "fx" || kind === "cursor"

  useEffect(() => {
    setCount(BATCH)
  }, [query, source, kind])

  const shown = visible.slice(0, count)

  return (
    <Section id={`harvest-${kind}`} kicker={kicker} title={title} note={note}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex h-9 min-w-48 flex-1 items-center rounded-lg border bg-background px-2.5 text-sm">
            <input
              value={query}
              placeholder="搜索这一类"
              aria-label="搜索这一类"
              className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <p className="text-xs text-muted-foreground">
            {visible.length} / {items.length}
          </p>
        </div>
        {sources.length > 2 && (
          <div className="flex flex-wrap gap-1">
            {sources.map((item) => (
              <Button
                key={item}
                size="sm"
                className="h-7 shrink-0 px-2 text-xs"
                variant={item === source ? "default" : "outline"}
                onClick={() => setSource(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((item) => (
            <ComponentCard key={item.id} item={item} darkDefault={darkDefault} />
          ))}
        </div>
        {count < visible.length && (
          <Button
            variant="outline"
            className="mx-auto"
            onClick={() => setCount((value) => value + BATCH)}
          >
            再看 {Math.min(BATCH, visible.length - count)} 个（还剩 {visible.length - count} 个）
          </Button>
        )}
      </div>
    </Section>
  )
}
