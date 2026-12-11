/**
 * @gallery nav
 * @label 锚点
 * @source shadcn
 */

/**
 * 锚点导航：长文档右侧的目录索引。
 *
 * 两个关键能力：
 * - 滚动时自动高亮当前所在的章节（监听 IntersectionObserver，不用算偏移）
 * - 点击跳转时用 scroll-margin-top 避开吸顶导航
 */

import * as React from "react"
import { cn } from "@/lib/utils"

export type AnchorItem = {
  id: string
  label: string
  /** 二级条目 */
  children?: AnchorItem[]
}

export interface AnchorProps {
  items: AnchorItem[]
  /** 吸顶区域高度，跳转时会留出这段距离 */
  offset?: number
  className?: string
  /** 当前高亮项的回调 */
  onChange?: (id: string) => void
}

export function Anchor({ items, offset = 64, className, onChange }: AnchorProps) {
  const [active, setActive] = React.useState<string>("")

  // 扁平化，方便监听所有目标
  const flat = React.useMemo(() => {
    const out: AnchorItem[] = []
    const walk = (list: AnchorItem[], depth: number) => {
      for (const it of list) {
        out.push(it)
        if (it.children) walk(it.children, depth + 1)
      }
    }
    walk(items, 0)
    return out
  }, [items])

  React.useEffect(() => {
    if (!flat.length) return
    const targets = flat.map((f) => document.getElementById(f.id)).filter((x): x is HTMLElement => !!x)
    if (!targets.length) return

    // 用「距离顶部最近且已越过吸顶区」的那个当高亮
    const io = new IntersectionObserver(
      () => {
        let current = targets[0]?.id ?? ""
        for (const t of targets) {
          const top = t.getBoundingClientRect().top
          if (top <= offset + 8) current = t.id
        }
        setActive(current)
        onChange?.(current)
      },
      { rootMargin: `-${offset}px 0px -60% 0px`, threshold: [0, 0.5, 1] } as IntersectionObserverInit
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [flat, offset, onChange])

  const jump = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    // scroll-margin-top 在目标元素上设，比算 offset 更稳
    el.style.scrollMarginTop = `${offset + 8}px`
    el.scrollIntoView({ behavior: "smooth", block: "start" })
    setActive(id)
  }

  const Row = ({ it, depth }: { it: AnchorItem; depth: number }) => {
    const on = active === it.id
    return (
      <>
        <button
          type="button"
          onClick={() => jump(it.id)}
          style={{ paddingLeft: 8 + depth * 12 }}
          className={cn(
            "flex w-full items-center gap-1.5 rounded-md py-1 pr-2 text-left text-xs transition-colors",
            on ? "bg-accent/60 font-medium text-accent-foreground" : "text-muted-foreground hover:bg-accent/40 hover:text-foreground"
          )}
        >
          {/* 当前项左侧一条竖线 */}
          <span className={cn("h-3 w-px shrink-0", on ? "bg-primary" : "bg-transparent")} />
          <span className="min-w-0 flex-1 truncate">{it.label}</span>
        </button>
        {it.children?.map((c) => <Row key={c.id} it={c} depth={depth + 1} />)}
      </>
    )
  }

  return (
    <nav className={cn("w-44 shrink-0", className)}>
      <p className="mb-1.5 px-2 text-[10px] uppercase tracking-wider text-muted-foreground">目录</p>
      <div className="space-y-0.5">
        {items.map((it) => (
          <Row key={it.id} it={it} depth={0} />
        ))}
      </div>
    </nav>
  )
}

export default Anchor
