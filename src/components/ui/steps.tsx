/**
 * @gallery form
 * @label 分步表单
 * @source shadcn
 */

/**
 * 分步流程导航（步骤条）。
 *
 * 三个状态要区分清楚：已完成（打勾）、当前（高亮）、未开始（灰）。
 * 横向在窄容器会挤，所以超过 4 步自动切竖向。
 */

import * as React from "react"
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type StepItem = {
  title: string
  description?: string
}

export interface StepsProps {
  steps: StepItem[]
  /** 当前第几步（从 0 开始） */
  current?: number
  /** 允许点击已完成的步骤回退 */
  onChange?: (index: number) => void
  orientation?: "horizontal" | "vertical" | "auto"
  className?: string
}

export function Steps({ steps, current = 0, onChange, orientation = "auto", className }: StepsProps) {
  // auto：超过 4 步转竖排，否则横排
  const dir = orientation === "auto" ? (steps.length > 4 ? "vertical" : "horizontal") : orientation

  const stateOf = (i: number) => (i < current ? "done" : i === current ? "active" : "todo")

  const Dot = ({ i }: { i: number }) => {
    const s = stateOf(i)
    return (
      <span
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-medium transition-colors",
          s === "done" && "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
          s === "active" && "border-primary bg-primary text-primary-foreground",
          s === "todo" && "border-border text-muted-foreground"
        )}
      >
        {s === "done" ? <CheckIcon className="size-3" /> : i + 1}
      </span>
    )
  }

  const Label = ({ i }: { i: number }) => {
    const s = stateOf(i)
    return (
      <div className={cn("min-w-0", dir === "horizontal" && "text-center")}>
        <p
          className={cn(
            "truncate text-xs",
            s === "active" ? "font-medium text-foreground" : s === "done" ? "text-foreground/80" : "text-muted-foreground"
          )}
        >
          {steps[i].title}
        </p>
        {steps[i].description && (
          <p className="mt-0.5 truncate text-[10px] text-muted-foreground">{steps[i].description}</p>
        )}
      </div>
    )
  }

  return (
    <div className={cn("w-full", className)}>
      {dir === "horizontal" ? (
        <div className="flex items-start gap-2">
          {steps.map((_, i) => (
            <React.Fragment key={i}>
              <button
                type="button"
                // 只有已完成的可以点回去
                disabled={i >= current || !onChange}
                onClick={() => onChange?.(i)}
                className={cn(
                  "flex min-w-0 flex-1 flex-col items-center gap-1.5 rounded-lg p-1 transition-colors",
                  i < current && onChange && "hover:bg-accent/50"
                )}
              >
                <div className="flex w-full items-center">
                  {/* 左边的连接线（第一步没有） */}
                  <span
                    className={cn(
                      "h-px flex-1",
                      i === 0 ? "bg-transparent" : i <= current ? "bg-emerald-500/50" : "bg-border"
                    )}
                  />
                  <Dot i={i} />
                  <span className={cn("h-px flex-1", i === steps.length - 1 ? "bg-transparent" : "bg-border")} />
                </div>
                <Label i={i} />
              </button>
            </React.Fragment>
          ))}
        </div>
      ) : (
        <div className="space-y-1">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              disabled={i >= current || !onChange}
              onClick={() => onChange?.(i)}
              className={cn(
                "flex w-full items-start gap-2 rounded-lg p-1.5 text-left transition-colors",
                i < current && onChange && "hover:bg-accent/50"
              )}
            >
              <div className="flex flex-col items-center">
                <Dot i={i} />
                {i < steps.length - 1 && (
                  <span
                    className={cn("my-1 w-px flex-1", i < current ? "bg-emerald-500/50" : "bg-border")}
                    style={{ minHeight: 18 }}
                  />
                )}
              </div>
              <div className="min-w-0 flex-1 pb-2">
                <Label i={i} />
              </div>
              {i < current && onChange && <ChevronRightIcon className="size-3 shrink-0 text-muted-foreground" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Steps
