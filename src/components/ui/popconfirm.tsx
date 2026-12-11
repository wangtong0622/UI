/**
 * @gallery overlay
 * @label 气泡确认
 * @source shadcn
 */

/**
 * 气泡确认：点击按钮后在旁边弹出"确定吗？"，不是弹窗打断流程。
 *
 * 和 AlertDialog 的区别：它贴着触发元素出现、不遮罩、轻量。
 * 删除这类破坏性操作最常见。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

type Placement = "top" | "bottom" | "left" | "right"

export interface PopconfirmProps {
  /** 触发元素 */
  children: React.ReactNode
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void
  onCancel?: () => void
  placement?: Placement
  /** 确认按钮是否危险色 */
  danger?: boolean
  className?: string
}

const POS: Record<Placement, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
}

export function Popconfirm({
  children,
  title,
  description,
  confirmText = "确定",
  cancelText = "取消",
  onConfirm,
  onCancel,
  placement = "top",
  danger = false,
  className,
}: PopconfirmProps) {
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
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
    <span ref={rootRef} className={cn("relative inline-flex", className)}>
      <span
        onClick={(e) => {
          e.preventDefault()
          setOpen((v) => !v)
        }}
        // 触发元素自己不处理点击，交给外层
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            setOpen((v) => !v)
          }
        }}
      >
        {children}
      </span>

      {open && (
        <div
          role="dialog"
          aria-label={title}
          className={cn(
            "absolute z-50 w-56 rounded-xl border bg-popover p-3 text-popover-foreground shadow-lg",
            POS[placement]
          )}
          style={{ animation: "ctx-in 120ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <p className="text-xs font-medium">{title}</p>
          {description && <p className="mt-1 text-[11px] leading-4 text-muted-foreground">{description}</p>}
          <div className="mt-2.5 flex justify-end gap-1.5">
            <button
              type="button"
              onClick={() => {
                onCancel?.()
                setOpen(false)
              }}
              className="rounded-md border bg-background px-2 py-1 text-[11px] transition-colors hover:bg-accent"
            >
              {cancelText}
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm?.()
                setOpen(false)
              }}
              className={cn(
                "rounded-md px-2 py-1 text-[11px] font-medium text-white transition-opacity hover:opacity-90",
                danger ? "bg-destructive" : "bg-primary"
              )}
            >
              {confirmText}
            </button>
          </div>
        </div>
      )}
    </span>
  )
}

export default Popconfirm
