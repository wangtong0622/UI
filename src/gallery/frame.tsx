import { Children, Component, isValidElement, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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
