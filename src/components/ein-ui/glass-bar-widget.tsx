/**
 * @gallery data
 * @label 玻璃柱状图
 * @source Ein UI
 */
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { GlassWidgetBase, type GlassWidgetBaseProps } from "./base-widget"

type GlowColor = NonNullable<GlassWidgetBaseProps["glowColor"]>

const PALETTES: Record<GlowColor, { from: string; to: string; rgb: string }> = {
  cyan: { from: "#22d3ee", to: "#3b82f6", rgb: "34, 211, 238" },
  purple: { from: "#c084fc", to: "#818cf8", rgb: "192, 132, 252" },
  blue: { from: "#60a5fa", to: "#3b82f6", rgb: "96, 165, 250" },
  pink: { from: "#f472b6", to: "#fb7185", rgb: "244, 114, 182" },
  green: { from: "#34d399", to: "#2dd4bf", rgb: "52, 211, 153" },
  amber: { from: "#fbbf24", to: "#fb923c", rgb: "251, 191, 36" },
  red: { from: "#f87171", to: "#fb7185", rgb: "248, 113, 113" },
}

const VIEW_W = 280
const VIEW_H = 96
const PAD_L = 6
const PAD_R = VIEW_W - 6
const TOP = 6
const BOTTOM = 82

export interface GlassBarDatum {
  label: string
  value: number
}

export interface GlassBarWidgetProps {
  title?: string
  subtitle?: string
  value?: string | number
  change?: string
  data?: GlassBarDatum[]
  glowColor?: GlowColor
  /** 柱子之间的空隙比例 0-1 */
  gapRatio?: number
  /** 柱子圆角（viewBox 单位） */
  radius?: number
  className?: string
}

export function GlassBarWidget({
  title = "Monthly volume",
  subtitle = "Last 12 months",
  value = "18,420",
  change = "+8.2%",
  data = [],
  glowColor = "cyan",
  gapRatio = 0.36,
  radius = 3,
  className,
}: GlassBarWidgetProps) {
  const uid = React.useId()
  const gradId = `bar-grad-${uid}`
  const capId = `bar-cap-${uid}`
  const palette = PALETTES[glowColor]

  const bars = React.useMemo(() => {
    if (!data.length) return []
    const max = Math.max(...data.map((d) => d.value)) || 1
    const slot = (PAD_R - PAD_L) / data.length
    const barW = slot * (1 - gapRatio)

    return data.map((d, i) => {
      const h = Math.max(2, (d.value / max) * (BOTTOM - TOP))
      return {
        label: d.label,
        x: PAD_L + i * slot + (slot - barW) / 2,
        y: BOTTOM - h,
        w: barW,
        h,
      }
    })
  }, [data, gapRatio])

  const isNeg = change?.trim().startsWith("-") ?? false
  // 每根柱子入场错开
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <GlassWidgetBase className={cn("flex flex-col justify-between", className)} glowColor={glowColor}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-medium text-white">{title}</h3>
          <p className="truncate text-xs text-white/50">{subtitle}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-lg font-semibold tabular-nums text-white">{value}</div>
          {change && (
            <div className={cn("text-xs tabular-nums", isNeg ? "text-red-400" : "text-emerald-400")}>{change}</div>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="mt-3 h-24 w-full overflow-visible"
        role="img"
        aria-label={`${title} bar chart`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.from} stopOpacity="0.95" />
            <stop offset="100%" stopColor={palette.to} stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id={capId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 基线 */}
        <line x1={PAD_L} y1={BOTTOM} x2={PAD_R} y2={BOTTOM} stroke="rgba(255,255,255,0.18)" strokeWidth="0.6" />

        {bars.map((b, i) => (
          <g key={`${b.label}-${i}`}>
            {/* 柱体：从底部往上长出 */}
            <rect
              x={b.x}
              width={b.w}
              y={mounted ? b.y : BOTTOM}
              height={mounted ? b.h : 0}
              rx={radius}
              fill={`url(#${gradId})`}
              style={{
                transition: `y 620ms cubic-bezier(0.22,1,0.36,1) ${i * 45}ms, height 620ms cubic-bezier(0.22,1,0.36,1) ${i * 45}ms`,
              }}
            />
            {/* 柱顶高光 */}
            {mounted && b.h > 6 && (
              <rect x={b.x} y={b.y} width={b.w} height="1" rx="0.5" fill={`url(#${capId})`} opacity="0.7" />
            )}
          </g>
        ))}

        {/* 横轴标签：条目多时抽稀 */}
        {bars.map((b, i) => {
          const step = Math.max(1, Math.ceil(bars.length / 7))
          if (i % step !== 0) return null
          return (
            <text
              key={`l-${i}`}
              x={b.x + b.w / 2}
              y={VIEW_H - 2}
              textAnchor="middle"
              fontSize="6"
              fill="rgba(255,255,255,0.42)"
            >
              {b.label}
            </text>
          )
        })}
      </svg>
    </GlassWidgetBase>
  )
}

export default GlassBarWidget
