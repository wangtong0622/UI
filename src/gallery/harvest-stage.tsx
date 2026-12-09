import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react"
import { PreviewCard, GalleryPage } from "@/gallery/frame"
import { harvest, type HarvestItem } from "@/gallery/harvest-catalog"
import { harvestKind, type HarvestKind } from "@/gallery/harvest-kinds"
import { harvestPreview } from "@/gallery/harvest-preview"
import { cn } from "@/lib/utils"

const views = Object.fromEntries(
  harvest.map((item) => [
    item.id,
    lazy(() => item.load().then((mod) => ({ default: (mod.default ?? EmptyView) as ComponentType<{ children?: ReactNode }> }))),
  ]),
) as Record<string, ComponentType<{ children?: ReactNode }>>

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

    const fix = () => {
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
    }

    fix()
    // 组件是懒加载的，首次 fix 时可能还没挂上；
    // 用 ResizeObserver 等它有尺寸了再补，避免每次渲染都强制同步布局
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(fix)
      ro.observe(host)
      return () => ro.disconnect()
    }
  }, [])

  // 这里不能用 display:contents——有组件会量自己父元素的宽度，
  // contents 元素没有盒子，量出来是 0。
  return <div ref={ref} className="absolute inset-0 flex items-center justify-center">{children}</div>
}

/**
 * 视口附近的组件才挂载，但做两件事防卡顿：
 *
 * 1. 挂载削峰：滚到新区域时会有好几张卡同时进视口，
 *    每个 WebGL/canvas 组件挂载都要编译 shader、建上下文，
 *    挤在同一帧就是一次几百毫秒的卡顿。
 *    所以进视口的挂载请求进队列，每 50ms 放行一个。
 *
 * 2. 卸载迟滞：出 400px 不急着卸，出 1400px 才卸。
 *    来回滚动时不会反复挂载/卸载（重复编译 shader 最伤）。
 */
const mountQueue: Array<{ fn: () => void; heavy: boolean }> = []
let draining = false

// 全局同时存活的 canvas / WebGL 组件上限。
// 浏览器只允许 ~16 个 WebGL context，超了最早的会被丢弃（画面变空白）。
// 这里用 6 —— 留足余量，因为部分背景组件内部还会再建离屏 context。
const MAX_ACTIVE = 6
// 粒子/着色器类（background 页那 200 张）shader 编译要 200-300ms，
// 和普通 DOM 组件用同一个配额会让整页滚动堵几秒。
// 所以单独给它们一档更小的配额。
const MAX_HEAVY = 3
// 这几类的卡片基本都跑 WebGL / canvas，挂载开销比 DOM 组件大一个数量级
const HEAVY_KINDS = new Set(["bg", "fx", "cursor"])
let activeCount = 0
let heavyCount = 0
/** 等名额的等待者，名额释放时立刻唤醒 */
const waiters: Array<() => void> = []

function acquireSlot(heavy = false): Promise<void> {
  const ok = heavy
    ? activeCount < MAX_ACTIVE && heavyCount < MAX_HEAVY
    : activeCount < MAX_ACTIVE
  if (ok) {
    activeCount += 1
    if (heavy) heavyCount += 1
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    waiters.push(() => {
      activeCount += 1
      if (heavy) heavyCount += 1
      resolve()
    })
  })
}

function releaseSlot(heavy = false) {
  activeCount = Math.max(0, activeCount - 1)
  if (heavy) heavyCount = Math.max(0, heavyCount - 1)
  // 名额空出来后给已挂载的组件一点渲染时间，再放行下一个
  window.setTimeout(() => {
    const next = waiters.shift()
    if (next) next()
  }, 120)
}

function enqueueMount(fn: () => void, heavy = false) {
  mountQueue.push({ fn, heavy })
  if (draining) return
  draining = true
  const step = () => {
    const next = mountQueue.shift()
    if (!next) {
      draining = false
      return
    }
    void acquireSlot(next.heavy).then(() => {
      next.fn()
      // 每个挂载之间留出渲染时间，避免同一帧编译多个 shader
      window.setTimeout(step, 70)
    })
  }
  window.setTimeout(step, 60)
}

/** 视口懒挂载 + 全局 WebGL 名额限制。其他页面要把重组件塞进来时用它。 */
export function LazyMount({ id, children, heavy = false }: { id: string; children: ReactNode; heavy?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  // 是否正占着全局名额
  const holding = useRef(false)

  // 名额随渲染状态增减；组件真正卸载时兜底释放
  useEffect(() => {
    if (show && !holding.current) {
      holding.current = true
    } else if (!show && holding.current) {
      holding.current = false
      releaseSlot(heavy)
    }
  }, [show])

  useEffect(() => {
    return () => {
      if (holding.current) {
        holding.current = false
        releaseSlot(heavy)
      }
    }
  }, [])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") {
      setShow(true)
      holding.current = true
      return
    }
    let queued = false
    const mountIO = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !queued) {
          queued = true
          enqueueMount(() => setShow(true), heavy)
        }
      },
      { rootMargin: "300px" },
    )
    const unmountIO = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          queued = false
          setShow(false)
        }
      },
      { rootMargin: "1500px" },
    )
    mountIO.observe(node)
    unmountIO.observe(node)
    return () => {
      mountIO.disconnect()
      unmountIO.disconnect()
    }
  }, [id])

  return <div ref={ref} data-lazy={id} className="absolute inset-0">{show ? children : null}</div>
}

function CardPreview({ id, dark }: { id: string; dark: boolean }) {
  const preview = harvestPreview[id]
  // 只吃一种底色的组件（颜色写死在源码里），左右并排显示两种底色，
  // 这样不管切到哪一边都看得见。
  if (preview?.needs) {
    return (
      <div className="grid size-full grid-cols-2 gap-px bg-border">
        <div className="relative overflow-hidden bg-muted/30">
          <OnePreview id={id} dark={false} />
        </div>
        <div className="dark relative overflow-hidden bg-neutral-950">
          <OnePreview id={id} dark />
        </div>
      </div>
    )
  }
  return <OnePreview id={id} dark={dark} />
}

function OnePreview({ id, dark }: { id: string; dark: boolean }) {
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

function HarvestCard({
  item,
  darkDefault,
  title,
  source,
}: {
  item: HarvestItem
  darkDefault: boolean
  title: string
  source: string
}) {
  const need = harvestPreview[item.id]?.needs
  // 只能一种底色显示的组件（needs）锁死切换；其余跟随用户
  return (
    <PreviewCard
      title={title}
      source={source}
      code={item.id}
      path={item.path}
      defaultDark={need ? need === "dark" : darkDefault}
      lockedDark={Boolean(need)}
      previewClassName="h-56 p-0"
      fullWidth
    >
      <HarvestPreview id={item.id} need={need} darkDefault={darkDefault} />
    </PreviewCard>
  )
}

/** 预览本体：需要锁底色的用双底并排，其余跟随卡片底色 */
function HarvestPreview({
  id,
  need,
  darkDefault,
}: {
  id: string
  need?: "dark" | "light"
  darkDefault: boolean
}) {
  const host = useRef<HTMLDivElement>(null)
  const [dark, setDark] = useState(darkDefault)

  // 跟随父级卡片的 dark class（卡片按钮改了底色要同步）
  useEffect(() => {
    const node = host.current
    if (!node) return
    const panel = node.closest("[data-preview]")
    const read = () => setDark(panel?.classList.contains("dark") ?? darkDefault)
    read()
    if (!panel) return
    const mo = new MutationObserver(read)
    mo.observe(panel, { attributes: true, attributeFilter: ["class"] })
    return () => mo.disconnect()
  }, [darkDefault])

  return (
    <div ref={host} className="relative h-full w-full">
      <LazyMount id={id} heavy={HEAVY_KINDS.has(harvestKind[id] ?? "")}>
        <CardPreview id={id} dark={need ? need === "dark" : dark} />
      </LazyMount>
    </div>
  )
}

export function harvestByKind(kind: HarvestKind | HarvestKind[]) {
  const kinds = Array.isArray(kind) ? kind : [kind]
  return harvest.filter((item) => kinds.includes(harvestKind[item.id]))
}

export function HarvestCards({ kind }: { kind: HarvestKind | HarvestKind[] }) {
  const items = useMemo(() => harvestByKind(kind), [kind])
  // 背景/特效/光标这类基本都画浅色粒子，默认深底；其余默认浅底
  const darkDefault = kind === "bg" || kind === "fx" || kind === "cursor"
  return (
    <>
      {items.map((item) => (
        <HarvestCard
          key={item.id}
          item={item}
          darkDefault={darkDefault}
          title={item.label}
          source={item.source}
        />
      ))}
    </>
  )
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
  return (
    <GalleryPage id={`harvest-${kind}`} kicker={kicker} title={title} note={note}>
      <HarvestCards kind={kind} />
    </GalleryPage>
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
