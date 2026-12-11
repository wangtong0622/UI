/**
 * @gallery overlay
 * @label 公告栏
 * @source shadcn
 */

/**
 * 页面顶部的滚动公告条。
 *
 * 和 toast 的区别：它是常驻的、横跨整行的，
 * 而且文字会自动横向滚动（内容超过容器宽度时才滚）。
 */

import * as React from "react"
import { MegaphoneIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Tone = "info" | "warning" | "success" | "danger"

const TONE: Record<Tone, string> = {
  info: "border-sky-500/30 bg-sky-500/8 text-sky-700 dark:text-sky-300",
  warning: "border-amber-500/30 bg-amber-500/8 text-amber-700 dark:text-amber-300",
  success: "border-emerald-500/30 bg-emerald-500/8 text-emerald-700 dark:text-emerald-300",
  danger: "border-rose-500/30 bg-rose-500/8 text-rose-700 dark:text-rose-300",
}

export interface NoticeBarProps {
  text: string
  tone?: Tone
  /** 左侧图标，不想要就传 null */
  icon?: React.ReactNode
  /** 右边可点的事 */
  action?: React.ReactNode
  /** 关掉后触发 */
  onClose?: () => void
  /** 文字是否滚动 */
  scrollable?: boolean
  className?: string
}

export function NoticeBar({
  text,
  tone = "info",
  icon,
  action,
  onClose,
  scrollable = true,
  className,
}: NoticeBarProps) {
  const [closed, setClosed] = React.useState(false)
  if (closed) return null

  return (
    <div
      className={cn(
        "flex items-center gap-2 overflow-hidden rounded-lg border px-3 py-2 text-xs",
        TONE[tone],
        className
      )}
    >
      <span className="shrink-0">{icon ?? <MegaphoneIcon className="size-3.5" />}</span>

      {/* 滚动：内容宽于容器时用 marquee，否则静止 */}
      <div className="min-w-0 flex-1 overflow-hidden">
        <p className={cn("truncate", scrollable && "motion-safe:animate-[marquee_18s_linear_infinite] hover:[animation-play-state:paused]")}>
          {text}
        </p>
      </div>

      {action && <span className="shrink-0">{action}</span>}
      {onClose && (
        <button
          type="button"
          onClick={() => {
            setClosed(true)
            onClose()
          }}
          className="shrink-0 rounded p-0.5 opacity-60 transition-opacity hover:opacity-100"
          aria-label="关闭公告"
        >
          <XIcon className="size-3.5" />
        </button>
      )}
    </div>
  )
}

export default NoticeBar
