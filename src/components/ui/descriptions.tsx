/**
 * @gallery data
 * @label 描述列表
 * @source shadcn
 */

/**
 * 键值对展示（详情页、订单信息、账户资料都用它）。
 *
 * 两种布局：水平（标签左、值右，适合窄容器）
 * 和垂直（标签上、值下，适合卡片里的密集信息）。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

export type DescriptionsItem = {
  label: string
  value: React.ReactNode
  /** 横跨几列 */
  span?: number
}

export interface DescriptionsProps {
  items: DescriptionsItem[]
  /** 列数 */
  column?: 1 | 2 | 3
  layout?: "horizontal" | "vertical"
  /** 是否带边框（分割线） */
  bordered?: boolean
  title?: React.ReactNode
  className?: string
}

export function Descriptions({ items, column = 2, layout = "horizontal", bordered = false, title, className }: DescriptionsProps) {
  return (
    <div className={cn("w-full", className)}>
      {title && <p className="mb-2 text-xs font-medium">{title}</p>}
      <div
        className={cn("grid gap-x-4 gap-y-2.5", bordered && "rounded-lg border p-3")}
        style={{ gridTemplateColumns: `repeat(${column}, minmax(0, 1fr))` }}
      >
        {items.map((it, i) => (
          <div
            key={`${it.label}-${i}`}
            style={{ gridColumn: it.span ? `span ${it.span}` : undefined }}
            className={cn(
              "min-w-0",
              layout === "horizontal" ? "flex items-baseline gap-2 text-xs" : "text-xs"
            )}
          >
            <span className={cn("shrink-0 text-muted-foreground", layout === "horizontal" ? "w-[5.5rem]" : "block text-[10px]")}>
              {it.label}
            </span>
            <span className={cn("min-w-0 break-words", layout === "vertical" && "mt-0.5 block")}>
              {it.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Descriptions
