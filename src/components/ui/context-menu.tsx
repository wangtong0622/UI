/**
 * @gallery overlay
 * @label 右键菜单
 * @source shadcn
 */

/**
 * 右键菜单。
 *
 * 和下拉菜单的区别不只是触发方式——
 * 右键菜单要跟着鼠标位置弹出、要能还原原生右键的选中感、
 * 还要在屏幕边缘自动翻转方向。
 *
 * 这里没用 Base UI 的 Menu（它不支持坐标定位），
 * 而是自己算位置 + 监听 contextmenu。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

type Item = {
  label: string
  shortcut?: string
  icon?: React.ReactNode
  disabled?: boolean
  danger?: boolean
  onSelect?: () => void
} | { separator: true } | { heading: string }

export interface ContextMenuProps {
  items: Item[]
  children: React.ReactNode
  className?: string
  /** 菜单宽度 */
  width?: number
}

export function ContextMenu({ items, children, className, width = 200 }: ContextMenuProps) {
  const [open, setOpen] = React.useState(false)
  const [pos, setPos] = React.useState({ x: 0, y: 0 })
  const menuRef = React.useRef<HTMLDivElement>(null)

  // 弹出前先按屏幕边界算一下该往哪边翻
  const showAt = React.useCallback(
    (clientX: number, clientY: number) => {
      const mw = width
      const mh = items.length * 32 + 16
      const flipX = clientX + mw > window.innerWidth - 8 ? -mw : 0
      const flipY = clientY + mh > window.innerHeight - 8 ? -mh : 0
      setPos({ x: clientX + (flipX || 8), y: clientY + (flipY || 8) })
      setOpen(true)
    },
    [items.length, width]
  )

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("mousedown", onDown)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      <div
        className={className}
        onContextMenu={(e) => {
          e.preventDefault()
          showAt(e.clientX, e.clientY)
        }}
      >
        {children}
      </div>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          style={{ left: pos.x, top: pos.y, width }}
          className="fixed z-50 overflow-hidden rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg"
          // 从 0.96 缩放到 1，比直接出现更有"弹出来"的感觉
          {...{ ["data-context-menu"]: "" }}
        >
          <div style={{ animation: "ctx-in 120ms cubic-bezier(0.22,1,0.36,1) both" }}>
            {items.map((it, i) => {
              if ("separator" in it) {
                return <div key={`sep-${i}`} className="my-1 h-px bg-border" />
              }
              if ("heading" in it) {
                return (
                  <p key={`h-${i}`} className="px-2 py-1.5 text-[11px] text-muted-foreground">
                    {it.heading}
                  </p>
                )
              }
              return (
                <button
                  key={`${it.label}-${i}`}
                  role="menuitem"
                  type="button"
                  disabled={it.disabled}
                  onClick={() => {
                    it.onSelect?.()
                    setOpen(false)
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors",
                    it.disabled
                      ? "cursor-not-allowed text-muted-foreground/50"
                      : it.danger
                        ? "hover:bg-destructive/10 hover:text-destructive"
                        : "hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {it.icon && <span className="flex size-4 shrink-0 items-center justify-center">{it.icon}</span>}
                  <span className="flex-1 truncate">{it.label}</span>
                  {it.shortcut && (
                    <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{it.shortcut}</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

export default ContextMenu
