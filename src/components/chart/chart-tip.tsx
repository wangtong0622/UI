"use client"

/**
 * 全站图表统一 tooltip。
 *
 * 之前每个图表各用各的（Recharts 默认白框 / canvas 里没有），
 * 视觉上完全不是一个系统。这个组件定三件事：
 *   - 毛玻璃底 + 圆角 12px + 柔阴影
 *   - 90ms 淡入上浮，不是瞬间弹出
 *   - 色点 6px，和柱子/扇区同色
 */

import type { ReactNode } from "react"

export type ChartTipRow = {
  key: string
  label: ReactNode
  value: ReactNode
  color?: string
  /** 强调整行（比如总计） */
  emphasis?: boolean
}

export function ChartTip({
  title,
  rows,
  footer,
}: {
  title?: ReactNode
  rows: ChartTipRow[]
  footer?: ReactNode
}) {
  return (
    <div
      className="pointer-events-none min-w-32 rounded-xl border border-border/60 bg-popover/85 px-3 py-2 text-xs shadow-[0_8px_24px_-6px_rgba(0,0,0,0.28)] backdrop-blur-md"
      style={{
        animation: "chart-tip-in 90ms cubic-bezier(0.22,1,0.36,1) both",
      }}
    >
      {title !== undefined && (
        <div className="mb-1.5 text-[11px] font-medium tracking-wide text-muted-foreground">{title}</div>
      )}
      <div className="space-y-1">
        {rows.map((r) => (
          <div key={r.key} className="flex items-center gap-2">
            {r.color && (
              <span
                className="size-1.5 shrink-0 rounded-full ring-2 ring-background/50"
                style={{ background: r.color }}
              />
            )}
            <span className={`min-w-0 flex-1 truncate ${r.emphasis ? "font-medium text-foreground" : "text-muted-foreground"}`}>
              {r.label}
            </span>
            <span className={`shrink-0 tabular-nums ${r.emphasis ? "font-semibold text-foreground" : "font-medium text-foreground/90"}`}>
              {r.value}
            </span>
          </div>
        ))}
      </div>
      {footer && <div className="mt-1.5 border-t border-border/50 pt-1.5 text-[10px] text-muted-foreground">{footer}</div>}
    </div>
  )
}

/** 数字带千分位 */
export function fmt(v: unknown): string {
  const n = typeof v === "number" ? v : Number(v)
  if (!Number.isFinite(n)) return String(v ?? "—")
  return n.toLocaleString("zh-CN")
}
