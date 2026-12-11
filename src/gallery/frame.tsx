import { Children, Component, isValidElement, useDeferredValue, useEffect, useMemo, useRef, useState, type ReactElement, type ReactNode } from "react"
import { SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CardActions } from "@/gallery/card-actions"

export class Guard extends Component<
  { children: ReactNode },
  { message: string | null }
> {
  state = { message: null as string | null }

  static getDerivedStateFromError(error: Error) {
    return { message: error.message }
  }

  render() {
    if (this.state.message) {
      return (
        <p className="rounded-xl border border-destructive/30 bg-card p-4 text-sm text-destructive">
          这一块画失败了：{this.state.message}
        </p>
      )
    }
    return this.props.children
  }
}

/**
 * 一张组件卡片。整站统一用这个外观：
 * 顶部标题 + 来源，中间预览区，底部可放按钮。
 */
export function PreviewCard({
  title,
  source,
  children,
  previewClassName,
  className,
  align = "center",
  code,
  path,
  defaultDark = false,
  lockedDark = false,
  fullWidth = false,
  group,
}: {
  title: string
  /** 分组标题。同一 group 的卡片会归到一段，段首显示这个标题 */
  group?: string
  source?: string
  children: ReactNode
  previewClassName?: string
  className?: string
  /** center：内容居中；start：内容靠左（控件类面板用这个更自然） */
  align?: "center" | "start"
  /** 卡片里主组件的名字（如 "ShinyButton"），用于复制用法/源码 */
  code?: string
  /** 源码路径，不给就按 code 反查 */
  path?: string
  /** 默认深色底 */
  defaultDark?: boolean
  /** 只能一种底色显示（颜色写死在源码里），锁死切换 */
  lockedDark?: boolean
  /** 全屏时让内容撑满，而不是居中一小块 */
  fullWidth?: boolean
}) {
  const [dark, setDark] = useState(defaultDark)
  const [expanded, setExpanded] = useState(false)

  // 全屏时锁页面滚动，Esc 退出
  useEffect(() => {
    if (!expanded) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [expanded])

  const shell = cn(
    "relative flex w-full flex-1 self-stretch",
    align === "center" ? "items-center justify-center" : "items-start justify-start",
  )

  return (
    <>
      <div data-card data-card-id={title} data-card-group={group} className={cn("flex h-full flex-col overflow-hidden rounded-2xl border bg-card", className)}>
        <div className="flex items-baseline justify-between gap-3 px-4 pt-3.5">
          <h3 className="truncate text-sm font-medium">{title}</h3>
          {source ? <span className="shrink-0 text-xs text-muted-foreground">{source}</span> : null}
        </div>
        <div
          data-preview
          // data-theme 让卡片内的 CSS 变量跟着卡片自己的明暗走。
          // 不加的话，全局切深色时「浅色底」的卡片也会被染成深色
          data-theme={dark ? "dark" : "light"}
          className={cn(
            "relative mx-4 mt-3 mb-0 flex min-h-40 flex-1 items-center overflow-hidden rounded-xl border p-4",
            // 两个分支都要显式设 text-foreground：
            // 不设的话，浅色卡片会继承全局深色模式下的白色文字，
            // 而背景已经被 data-theme 重置成浅色 → 白字浅底，看不见
            // 背景必须不透明：bg-muted/30 会透出父卡片的底色，
            // 全局切深色时浅色卡片的预览区会变成深色
            dark ? "dark bg-neutral-950 text-foreground" : "bg-muted text-foreground",
            align === "center" ? "justify-center" : "justify-start",
            previewClassName,
          )}
        >
          {/* self-stretch + flex-1：让绝对定位的预览（canvas/svg）有可用的高度 */}
          <div className={shell}>{children}</div>
        </div>
        <CardActions
          title={title}
          code={code}
          path={path}
          dark={dark}
          lockedDark={lockedDark}
          onToggleDark={() => setDark((v) => !v)}
          onExpand={() => setExpanded(true)}
        />
      </div>

      {expanded ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-background"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} 全屏预览`}
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b px-5 py-3">
            <div className="flex min-w-0 items-baseline gap-2">
              <h3 className="truncate text-sm font-medium">{title}</h3>
              {source ? <span className="shrink-0 text-xs text-muted-foreground">{source}</span> : null}
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {lockedDark ? null : (
                <Button size="sm" variant="outline" className="h-8" onClick={() => setDark((v) => !v)}>
                  {dark ? "切浅色底" : "切深色底"}
                </Button>
              )}
              <Button size="sm" variant="outline" className="h-8" onClick={() => setExpanded(false)}>
                退出全屏（Esc）
              </Button>
            </div>
          </div>
          {/* 全屏容器整块铺开，组件按 100% 宽高渲染 */}
          <div
            className={cn(
              "relative flex flex-1 overflow-auto p-8",
              dark ? "dark bg-neutral-950 text-foreground" : "bg-muted/40 text-foreground",
            )}
          >
            <div
              className={cn(
                "relative flex min-h-full w-full",
                fullWidth ? "" : align === "center" ? "items-center justify-center" : "items-start justify-start",
              )}
            >
              {children}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

/** 卡片清单里的一项 */
export type CardDef = {
  id: string
  label: string
  source: string
  /** 卡片本体（一般就是一个 <PreviewCard>） */
  node: ReactNode
  /** 额外的搜索关键词 */
  keywords?: string
  /** 主组件名，用于复制用法/源码 */
  code?: string
  /** 分组标题 */
  group?: string
}

/** 拆卡用的一项：一个组件一张卡 */
export type SplitItem = {
  title: string
  source?: string
  /** 组件名，用于复制用法/源码 */
  code?: string
  node: ReactNode
  previewClassName?: string
  align?: "center" | "start"
  className?: string
}

/**
 * 把一个「塞了好几个组件」的大卡拆成每组件一张卡。
 * 用户反馈过：混在一起既看不清也没法单独复制。
 */
export function SplitCards({ items }: { items: SplitItem[] }) {
  return (
    <>
      {items.map((item) => (
        <PreviewCard
          key={item.title}
          title={item.title}
          source={item.source}
          code={item.code}
          previewClassName={item.previewClassName}
          align={item.align}
          className={item.className}
        >
          {item.node}
        </PreviewCard>
      ))}
    </>
  )
}

/**
 * 从 React children 里把卡片挑出来。
 * 这样老页面不用改成数据数组，搜索/来源筛选也能用上。
 *
 * 只认「组件元素」上的 title（PreviewCard、HarvestCard 这类），
 * 普通 DOM 元素上的 title 属性（HTML 原生提示）不算。
 */
export function collectCards(children: ReactNode): CardDef[] {
  const out: CardDef[] = []
  const seen = new Set<string>()
  const walk = (node: ReactNode) => {
    Children.forEach(node, (child) => {
      if (!isValidElement(child)) return

      // SplitCards：卡片在 items 数组里，不在 children 上。
      // 这里要把每一项重新包成 PreviewCard，否则拿到的只是裸组件内容。
      const maybeItems = (child.props as { items?: unknown }).items
      if (Array.isArray(maybeItems)) {
        for (const item of maybeItems) {
          if (!item || typeof item !== "object") continue
          const it = item as {
            title?: string
            source?: string
            node?: ReactNode
            code?: string
            previewClassName?: string
            align?: "center" | "start"
            className?: string
          }
          if (typeof it.title !== "string" || it.node === undefined) continue
          const base = it.title.replace(/\s+/g, "-")
          let id = base
          let n = 2
          while (seen.has(id)) id = `${base}-${n++}`
          seen.add(id)
          out.push({
            id,
            label: it.title,
            source: it.source ?? "",
            code: it.code,
            group: (it as { group?: string }).group,
            node: (
              <PreviewCard
                key={id}
                title={it.title}
                source={it.source}
                code={it.code}
                previewClassName={it.previewClassName}
                align={it.align}
                className={it.className}
              >
                {it.node}
              </PreviewCard>
            ),
          })
        }
        return
      }

      // 跳过原生 DOM 元素：它们的 title 只是鼠标悬停提示
      if (typeof child.type === "string") {
        walk((child.props as { children?: ReactNode }).children)
        return
      }
      const props = child.props as { title?: string; source?: string; children?: ReactNode; code?: string; group?: string }
      if (typeof props.title === "string") {
        const base = props.title.replace(/\s+/g, "-")
        let id = base
        let n = 2
        while (seen.has(id)) id = `${base}-${n++}`
        seen.add(id)
        out.push({ id, label: props.title, source: props.source ?? "", node: child, code: props.code, group: props.group })
        return
      }
      walk(props.children)
    })
  }
  walk(children)
  return out
}

/**
 * 统一页面：一个标题 + 搜索/来源筛选 + 卡片网格。
 * 所有页面都用它，格式就一致了。
 */
export function GalleryPage({
  id,
  kicker,
  title,
  note,
  children,
  batch = 16,
}: {
  id: string
  kicker: string
  title: string
  note: string
  children: ReactNode
  batch?: number
}) {
  const cards = useMemo(() => collectCards(children), [children])
  const [query, setQuery] = useState("")
  const [source, setSource] = useState("全部")
  const [count, setCount] = useState(batch)
  const [showAllSources, setShowAllSources] = useState(false)

  // 组件级深链：#page/组件名 → 滚动到那张卡并高亮
  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, "")
    const seg = raw.split("/")
    if (seg.length < 2) return
    const target = decodeURIComponent(seg.slice(1).join("/"))
    if (!target) return
    // 等卡片渲染完
    const timer = window.setTimeout(() => {
      const el = Array.from(document.querySelectorAll<HTMLElement>("[data-card-id]"))
        .find((n) => n.dataset.cardId === target)
      if (!el) return
      el.scrollIntoView({ behavior: "smooth", block: "center" })
      el.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-background")
      window.setTimeout(() => {
        el.classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-background")
      }, 2600)
    }, 400)
    return () => window.clearTimeout(timer)
  }, [])

  // 全局搜索跳转过来时，把组件名填进页面内搜索框
  useEffect(() => {
    const onSeek = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (typeof detail !== "string") return
      setQuery(detail)
      setSource("全部")
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
    window.addEventListener("gallery:seek", onSeek)
    return () => window.removeEventListener("gallery:seek", onSeek)
  }, [])
  // 打字时让输入框先响应，筛选延后一帧，避免每个按键都重排整个网格
  const deferredQuery = useDeferredValue(query)

  const sources = useMemo(
    () => ["全部", ...Array.from(new Set(cards.map((card) => card.source)))],
    [cards],
  )

  const visible = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase()
    return cards.filter((card) => {
      if (source !== "全部" && card.source !== source) return false
      if (!needle) return true
      return (
        card.label.toLowerCase().includes(needle) ||
        card.id.toLowerCase().includes(needle) ||
        (card.keywords ?? "").toLowerCase().includes(needle)
      )
    })
  }, [cards, deferredQuery, source])

  useEffect(() => {
    setCount(batch)
  }, [deferredQuery, source, batch])

  const shown = visible.slice(0, count)

  return (
    <div data-section={id}>
      <p className="text-xs tracking-wide text-muted-foreground">{kicker}</p>
      <h2 className="mt-1 text-2xl font-medium tracking-tight">{title}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{note}</p>

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex h-9 min-w-48 flex-1 items-center gap-2 rounded-lg border bg-background px-2.5 text-sm">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              placeholder="搜索组件"
              aria-label="搜索组件"
              className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <p className="text-xs text-muted-foreground">
            {visible.length} / {cards.length}
          </p>
        </div>
        {sources.length > 2 && (
          <div className="flex flex-col gap-1.5">
            {/* 默认只露前 8 个来源，其余折叠——图表页有上百个来源，
                全铺开会变成一堵按钮墙，反而找不到东西 */}
            <div className="flex flex-wrap gap-1">
              {(showAllSources ? sources : sources.slice(0, 8)).map((item) => (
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
              {sources.length > 8 && (
                <Button
                  size="sm"
                  className="h-7 shrink-0 px-2 text-xs"
                  variant="ghost"
                  onClick={() => setShowAllSources((v) => !v)}
                >
                  {showAllSources ? "收起" : `+${sources.length - 8} 个来源`}
                </Button>
              )}
            </div>
            {/* 选中了被折叠的来源时，补显当前选中项 */}
            {!showAllSources && source !== "全部" && !sources.slice(0, 8).includes(source) && (
              <div className="flex flex-wrap gap-1">
                <Button
                  size="sm"
                  className="h-7 shrink-0 px-2 text-xs"
                  variant="default"
                  onClick={() => setSource("全部")}
                >
                  {source} ✕
                </Button>
              </div>
            )}
          </div>
        )}
        {/* 分区快跳：184 张卡一页滚到底太累，先给一眼能点的目录 */}
        {(() => {
          // 用 visible 而不是 shown：分区目录要列全，不能只列首屏批次
          const gs = [...new Set(visible.map((c) => c.group).filter(Boolean))] as string[]
          if (gs.length < 2) return null
          return (
            <div className="flex flex-wrap items-center gap-1 rounded-lg border bg-muted/30 px-2 py-1.5">
              <span className="mr-1 text-[11px] text-muted-foreground">跳转</span>
              {gs.map((g) => (
                <button
                  key={g}
                  type="button"
                  className="rounded-md px-1.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  onClick={() => {
                    // 目标在后面的批次里还没渲染，先展开到包含它为止
                    const idx = visible.findIndex((c) => c.group === g)
                    if (idx >= 0 && idx >= count) setCount(idx + 8)
                    window.setTimeout(() => {
                      const el = document.querySelector<HTMLElement>(`[data-group-anchor="${g}"]`)
                      el?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }, 120)
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
          )
        })()}
        {(() => {
          // 按 group 分段：有 group 的卡片归到一段，段首显示标题
          const groups: Array<{ key: string; label: string; items: typeof shown }> = []
          for (const card of shown) {
            const key = card.group ?? ""
            const last = groups[groups.length - 1]
            if (last && last.key === key) last.items.push(card)
            else groups.push({ key, label: key, items: [card] })
          }
          return groups.map((g, gi) => (
            <div key={`${g.key}-${gi}`} data-group-anchor={g.label || undefined} className={`scroll-mt-20 ${gi > 0 ? "mt-4" : ""}`}>
              {g.label && (
                <div className="mb-3 flex items-center gap-3">
                  <h3 className="shrink-0 text-sm font-medium tracking-tight">{g.label}</h3>
                  <span className="text-[11px] text-muted-foreground">{g.items.length} 个</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
              )}
              <div className="grid gap-4 md:grid-cols-2">
                {g.items.map((card) => (
                  <div key={card.id} className="h-full">{card.node}</div>
                ))}
              </div>
            </div>
          ))
        })()}
        {count < visible.length && (
          <Button variant="outline" className="mx-auto" onClick={() => setCount((value) => value + batch)}>
            再看 {Math.min(batch, visible.length - count)} 个（还剩 {visible.length - count} 个）
          </Button>
        )}
      </div>
    </div>
  )
}

export function Section({
  id,
  kicker,
  title,
  note,
  children,
}: {
  id: string
  kicker: string
  title: string
  note: string
  children: ReactNode
}) {
  return (
    <div data-section={id}>
      <p className="text-xs tracking-wide text-muted-foreground">{kicker}</p>
      <h2 className="mt-1 text-2xl font-medium tracking-tight">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        {note}
      </p>
      <div className="mt-6 grid gap-4">{children}</div>
    </div>
  )
}

export function WhenVisible({
  id,
  children,
  minHeight = 720,
  start = false,
}: {
  id: string
  children: ReactNode
  minHeight?: number
  start?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(start)
  const [height, setHeight] = useState(minHeight)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting && node.offsetHeight > 120) {
          setHeight(node.offsetHeight)
        }
      },
      { rootMargin: "280px 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id={id}
      ref={ref}
      className="scroll-mt-24"
      style={visible ? undefined : { minHeight: height }}
    >
      {visible ? (
        children
      ) : (
        <div className="rounded-xl border border-dashed px-4 py-8 text-sm text-muted-foreground">
          滚到附近再启动这一栏，避免整页动画一起跑。
        </div>
      )}
    </section>
  )
}

/**
 * 预览台。组件一律摆在这一层，不再贴在卡片左上角。
 * 小组件自己占中间；要撑满的（比如图表）在外面写 w-full。
 */
export function Stage({
  children,
  className,
  minHeight = "13rem",
}: {
  children: ReactNode
  className?: string
  minHeight?: string
}) {
  return (
    <div
      className={cn("relative flex w-full items-center justify-center", className)}
      style={{ minHeight }}
    >
      {children}
    </div>
  )
}

export function Focus({ children }: { children: ReactNode }) {
  const panels = Children.toArray(children).filter(
    (child): child is ReactElement<{ title?: string; source?: string; children?: ReactNode }> =>
      isValidElement(child) && typeof (child.props as { title?: string }).title === "string",
  )
  const [index, setIndex] = useState(0)
  const item = panels[Math.min(index, Math.max(panels.length - 1, 0))]
  if (!item) return null
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        {panels.map((panel, panelIndex) => (
          <Button
            key={`${panel.props.title}-${panelIndex}`}
            size="sm"
            variant={panelIndex === index ? "default" : "outline"}
            onClick={() => setIndex(panelIndex)}
          >
            {panel.props.title}
          </Button>
        ))}
      </div>
      <Panel title={String(item.props.title)} source={String(item.props.source ?? "")} minHeight="13rem">
        {item.props.children}
      </Panel>
    </div>
  )
}

export function PickOne({
  items,
  minHeight = "12rem",
}: {
  items: { title: string; source: string; node: ReactNode }[]
  minHeight?: string
}) {
  const [title, setTitle] = useState(items[0]?.title ?? "")
  const item = items.find((entry) => entry.title === title) ?? items[0]
  if (!item) return null
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        {items.map((entry) => (
          <Button
            key={entry.title}
            size="sm"
            variant={entry.title === item.title ? "default" : "outline"}
            onClick={() => setTitle(entry.title)}
          >
            {entry.title}
          </Button>
        ))}
      </div>
      <Panel title={item.title} source={item.source} minHeight={minHeight}>
        {item.node}
      </Panel>
    </div>
  )
}

export function Panel({
  title,
  source,
  children,
  className,
  minHeight = "10rem",
  align = "center",
}: {
  title: string
  source: string
  children: ReactNode
  className?: string
  minHeight?: string
  /** center：内容居中；start：内容靠左（控件类面板用这个更自然） */
  align?: "center" | "start"
}) {
  return (
    <div className={cn("rounded-xl border bg-card p-5", className)}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium">{title}</h3>
        <span className="shrink-0 text-xs text-muted-foreground">{source}</span>
      </div>
      {/* 内容摆在这一层的正中；需要撑满的组件自己写 w-full */}
      <div
        className={cn(
          "relative flex w-full flex-col",
          align === "center" ? "items-center justify-center" : "items-start justify-start",
        )}
        style={{ minHeight }}
      >
        {children}
      </div>
    </div>
  )
}
