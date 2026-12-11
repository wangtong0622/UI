/**
 * @gallery nav
 * @label 侧边栏
 * @source shadcn
 */

/**
 * 可折叠 + 可拖拽宽度的应用侧边栏。
 *
 * 三个真实需求都做了：
 * - 折叠：只留图标列，给主内容让出空间
 * - 拖拽：鼠标拖右边缘改宽度，双击边缘复位
 * - 分组：支持多级导航和收起的分组标题
 */

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type NavGroup = {
  title?: string
  items: Array<{ id: string; label: string; icon?: React.ReactNode; badge?: string }>
}

export interface SidebarProps {
  groups: NavGroup[]
  activeId?: string
  onSelect?: (id: string) => void
  /** 默认宽度 */
  defaultWidth?: number
  /** 最窄 / 最宽 */
  minWidth?: number
  maxWidth?: number
  collapsed?: boolean
  onCollapsedChange?: (v: boolean) => void
  className?: string
}

export function Sidebar({
  groups,
  activeId,
  onSelect,
  defaultWidth = 220,
  minWidth = 168,
  maxWidth = 320,
  collapsed,
  onCollapsedChange,
  className,
}: SidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = React.useState(false)
  const isCollapsed = collapsed ?? internalCollapsed
  const setCollapsed = (v: boolean) => {
    setInternalCollapsed(v)
    onCollapsedChange?.(v)
  }

  const [width, setWidth] = React.useState(defaultWidth)
  const [dragging, setDragging] = React.useState(false)
  const railRef = React.useRef<HTMLDivElement>(null)

  // 拖拽：改的是容器宽度，最小/最大夹住
  React.useEffect(() => {
    if (!dragging) return
    const onMove = (e: MouseEvent) => {
      const left = railRef.current?.getBoundingClientRect().left ?? 0
      const w = Math.round(e.clientX - left)
      setWidth(Math.min(maxWidth, Math.max(minWidth, w)))
    }
    const onUp = () => setDragging(false)
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
  }, [dragging, minWidth, maxWidth])

  const w = isCollapsed ? 52 : width

  return (
    <div
      ref={railRef}
      style={{ width: w }}
      className={cn(
        "relative flex shrink-0 flex-col overflow-hidden rounded-xl border bg-card transition-[width] duration-200",
        !dragging && "ease-out",
        className
      )}
    >
      {/* 折叠按钮 */}
      <div className="flex items-center justify-between px-2 py-2">
        {!isCollapsed && <p className="truncate px-1 text-[10px] uppercase tracking-wider text-muted-foreground">导航</p>}
        <button
          type="button"
          onClick={() => setCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? "展开侧边栏" : "折叠侧边栏"}
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          {isCollapsed ? <ChevronRightIcon className="size-3.5" /> : <ChevronLeftIcon className="size-3.5" />}
        </button>
      </div>

      {/* 导航 */}
      <nav className="flex-1 overflow-y-auto px-1.5 pb-2">
        {groups.map((g, gi) => (
          <div key={g.title ?? gi} className={gi > 0 ? "mt-3" : ""}>
            {g.title && !isCollapsed && (
              <p className="mb-1 px-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">{g.title}</p>
            )}
            <div className="space-y-0.5">
              {g.items.map((it) => {
                const active = it.id === activeId
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => onSelect?.(it.id)}
                    title={isCollapsed ? it.label : undefined}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors",
                      active ? "bg-accent font-medium text-accent-foreground" : "hover:bg-accent/50",
                      isCollapsed && "justify-center px-0"
                    )}
                  >
                    {it.icon && <span className="flex size-4 shrink-0 items-center justify-center">{it.icon}</span>}
                    {!isCollapsed && (
                      <>
                        <span className="min-w-0 flex-1 truncate text-left">{it.label}</span>
                        {it.badge && (
                          <span className="shrink-0 rounded-full bg-muted px-1.5 text-[10px] tabular-nums text-muted-foreground">
                            {it.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* 右边缘拖拽条 */}
      {!isCollapsed && (
        <div
          onMouseDown={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDoubleClick={() => setWidth(defaultWidth)}
          className={cn(
            "absolute inset-y-0 right-0 w-1.5 cursor-col-resize",
            dragging ? "bg-primary/40" : "hover:bg-primary/20"
          )}
          title="拖拽调整宽度，双击复位"
        />
      )}
    </div>
  )
}

export default Sidebar
