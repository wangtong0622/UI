/**
 * @gallery overlay
 * @label 异常页
 * @source shadcn
 */

/**
 * 异常状态页：403 / 404 / 500 / 维护中。
 *
 * 大号状态码 + 极简说明，是错误页的常见做法——
 * 用户此刻只想知道"发生了什么"和"往哪走"，不需要更多装饰。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

type Code = "403" | "404" | "500" | "503"

const COPY: Record<Code, { title: string; desc: string }> = {
  "403": { title: "没有访问权限", desc: "你的账号不能查看这个页面。如果认为有误，请联系管理员开通。" },
  "404": { title: "页面不存在", desc: "链接可能已经失效，或者地址输错了。" },
  "500": { title: "服务出错了", desc: "服务器遇到内部错误，我们已经收到告警，请稍后再试。" },
  "503": { title: "服务维护中", desc: "系统正在升级，预计 30 分钟后恢复。" },
}

export interface ExceptionProps {
  code?: Code
  title?: string
  description?: string
  /** 底部操作（一般是"回到首页"） */
  extra?: React.ReactNode
  className?: string
}

export function Exception({ code = "404", title, description, extra, className }: ExceptionProps) {
  const c = COPY[code]
  return (
    <div className={cn("flex w-full flex-col items-center px-6 py-8 text-center", className)}>
      {/* 状态码用特大号，是这页的视觉主体 */}
      <p className="font-mono text-5xl font-semibold leading-none tracking-tighter text-muted-foreground/40">
        {code}
      </p>
      <h3 className="mt-4 text-base font-medium">{title ?? c.title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-5 text-muted-foreground">{description ?? c.desc}</p>
      {extra && <div className="mt-5 flex items-center gap-2">{extra}</div>}
    </div>
  )
}

export default Exception
