/**
 * @gallery nav
 * @label 菜单栏
 * @source shadcn
 */

/**
 * 桌面程序那种顶部菜单栏（文件/编辑/视图），不是下拉菜单。
 *
 * 特点：菜单项横向排列、每项都能展开、展开时其它项保持可见、
 * 移开鼠标自动收起（原生应用的体验）。
 */

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type MenuItem = { label: string; shortcut?: string; disabled?: boolean; onSelect?: () => void } | { separator: true }

type Menu = { label: string; items: MenuItem[] }

export interface MenubarProps {
  menus: Menu[]
  className?: string
}

export function Menubar({ menus, className }: MenubarProps) {
  const [open, setOpen] = React.useState<number | null>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (open === null) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null)
    }
    window.addEventListener("mousedown", onDown)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className={cn("relative inline-flex items-center gap-0.5", className)}>
      {menus.map((m, i) => (
        <div key={m.label} className="relative">
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            // 打开状态下移过其它项会跟着切换——原生菜单就这样
            onPointerEnter={() => open !== null && setOpen(i)}
            className={cn(
              "flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs transition-colors",
              open === i ? "bg-accent text-accent-foreground" : "hover:bg-accent/60"
            )}
          >
            {m.label}
            <ChevronDownIcon className="size-3 opacity-50" />
          </button>
          {open === i && (
            <div
              role="menu"
              className="absolute left-0 top-full z-50 mt-1 w-48 overflow-hidden rounded-xl border bg-popover p-1 shadow-lg"
              style={{ animation: "ctx-in 120ms cubic-bezier(0.22,1,0.36,1) both" }}
            >
              {m.items.map((it, j) => {
                if ("separator" in it) return <div key={`s-${j}`} className="my-1 h-px bg-border" />
                return (
                  <button
                    key={`${it.label}-${j}`}
                    type="button"
                    role="menuitem"
                    disabled={it.disabled}
                    onClick={() => {
                      it.onSelect?.()
                      setOpen(null)
                    }}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs",
                      it.disabled
                        ? "cursor-not-allowed text-muted-foreground/50"
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <span className="flex-1 truncate">{it.label}</span>
                    {it.shortcut && (
                      <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{it.shortcut}</span>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default Menubar
