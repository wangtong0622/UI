/**
 * @gallery overlay
 * @label 结果页
 * @source shadcn
 */

/**
 * 操作结果反馈页：成功 / 失败 / 处理中 / 等待中。
 *
 * 四态用同一套骨架，只换图标和配色——
 * 这样批量使用时视觉是连贯的，不会因为"成功页绿色、
 * 失败页红色"而在中间过渡时跳。
 */

import * as React from "react"
import { CheckCircle2Icon, XCircleIcon, Loader2Icon, InfoIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Status = "success" | "error" | "processing" | "info"

const TONE: Record<Status, { icon: React.ReactNode; ring: string; text: string; bg: string; defaultTitle: string; defaultDesc: string }> = {
  success: {
    icon: <CheckCircle2Icon className="size-6" />,
    ring: "ring-emerald-500/30",
    text: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    defaultTitle: "提交成功",
    defaultDesc: "你的信息已经进入审核队列，通常 1-2 个工作日内会有结果。",
  },
  error: {
    icon: <XCircleIcon className="size-6" />,
    ring: "ring-rose-500/30",
    text: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-500/10",
    defaultTitle: "提交失败",
    defaultDesc: "服务器返回 500，请稍后重试。如果反复失败，请联系管理员。",
  },
  processing: {
    icon: <Loader2Icon className="size-6 animate-spin" />,
    ring: "ring-sky-500/30",
    text: "text-sky-600 dark:text-sky-400",
    bg: "bg-sky-500/10",
    defaultTitle: "正在处理",
    defaultDesc: "任务已开始执行，预计需要 3 分钟。完成后会通知你。",
  },
  info: {
    icon: <InfoIcon className="size-6" />,
    ring: "ring-amber-500/30",
    text: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    defaultTitle: "需要补充信息",
    defaultDesc: "你还缺少 2 项必填材料，补齐后才能继续。",
  },
}

export interface ResultProps {
  status?: Status
  title?: string
  description?: string
  /** 底部操作区（按钮） */
  extra?: React.ReactNode
  /** 补充内容，显示在描述下面 */
  children?: React.ReactNode
  className?: string
}

export function Result({ status = "success", title, description, extra, children, className }: ResultProps) {
  const t = TONE[status]
  return (
    <div className={cn("flex w-full flex-col items-center px-6 py-8 text-center", className)}>
      <div
        className={cn(
          "flex size-14 items-center justify-center rounded-full ring-4",
          t.bg,
          t.ring,
          t.text
        )}
      >
        {t.icon}
      </div>
      <h3 className="mt-4 text-base font-medium">{title ?? t.defaultTitle}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-5 text-muted-foreground">{description ?? t.defaultDesc}</p>
      {children && <div className="mt-3 w-full max-w-sm">{children}</div>}
      {extra && <div className="mt-5 flex items-center gap-2">{extra}</div>}
    </div>
  )
}

export default Result
