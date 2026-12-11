/**
 * @gallery overlay
 * @label 全局提示
 * @source shadcn
 */

/**
 * 右上角堆叠的通知（比 toast 更持久，能堆多条、带进度条）。
 *
 * toast 是"一闪而过"，全局提示是"值得停下来看一眼"——
 * 所以这里有标题、有描述、有进度条、能单独关闭。
 */

import * as React from "react"
import { CheckCircle2Icon, XCircleIcon, InfoIcon, AlertTriangleIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Kind = "success" | "error" | "info" | "warning"

export type NotifyItem = {
  id: string
  kind: Kind
  title: string
  description?: string
  /** 自动消失的毫秒数，0 表示不消失 */
  duration?: number
}

const TONE: Record<Kind, { icon: React.ReactNode; bar: string }> = {
  success: { icon: <CheckCircle2Icon className="size-4 text-emerald-500" />, bar: "bg-emerald-500" },
  error: { icon: <XCircleIcon className="size-4 text-rose-500" />, bar: "bg-rose-500" },
  info: { icon: <InfoIcon className="size-4 text-sky-500" />, bar: "bg-sky-500" },
  warning: { icon: <AlertTriangleIcon className="size-4 text-amber-500" />, bar: "bg-amber-500" },
}

/** 单条通知 */
function NotifyCard({ item, onClose }: { item: NotifyItem; onClose: (id: string) => void }) {
  const t = TONE[item.kind]
  const duration = item.duration ?? 5000
  const [pct, setPct] = React.useState(100)

  React.useEffect(() => {
    if (!duration) return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.max(0, 1 - (now - start) / duration)
      setPct(p * 100)
      if (p <= 0) {
        onClose(item.id)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [duration, item.id, onClose])

  return (
    <div
      className="relative w-72 overflow-hidden rounded-xl border bg-popover p-3 shadow-lg"
      style={{ animation: "ctx-in 140ms cubic-bezier(0.22,1,0.36,1) both" }}
    >
      <div className="flex items-start gap-2">
        <span className="mt-0.5 shrink-0">{t.icon}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium">{item.title}</p>
          {item.description && <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{item.description}</p>}
        </div>
        <button
          type="button"
          onClick={() => onClose(item.id)}
          aria-label="关闭通知"
          className="shrink-0 rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          <XIcon className="size-3.5" />
        </button>
      </div>
      {duration > 0 && (
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-border">
          <div className={cn("h-full transition-none", t.bar)} style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  )
}

export interface NotifyStackProps {
  items: NotifyItem[]
  onClose: (id: string) => void
}

/** 容器：固定右上角，新通知在上 */
export function NotifyStack({ items, onClose }: NotifyStackProps) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] flex flex-col items-end gap-2">
      {items.map((it) => (
        <div key={it.id} className="pointer-events-auto">
          <NotifyCard item={it} onClose={onClose} />
        </div>
      ))}
    </div>
  )
}

/** 演示用：直接在卡片里显示一条（不用挂全局） */
export function NotifyDemo({ item }: { item: NotifyItem }) {
  return (
    <div className="flex w-full justify-center">
      <NotifyCard item={item} onClose={() => {}} />
    </div>
  )
}

export default NotifyDemo
