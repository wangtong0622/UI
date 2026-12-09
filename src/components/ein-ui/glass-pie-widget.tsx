/**
 * @gallery data
 * @label 玻璃饼图
 * @source Ein UI
 */
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { GlassWidgetBase, type GlassWidgetBaseProps } from "./base-widget"

type GlowColor = NonNullable<GlassWidgetBaseProps["glowColor"]>

/** 五个切片用的色阶（同色系微调 + 一个对比色，避免花） */
const SLICE_COLORS = ["#22d3ee", "#60a5fa", "#a78bfa", "#f472b6", "#fbbf24"]

export interface GlassPieDatum {
  label: string
  value: number
}

export interface GlassPieWidgetProps {
  title?: string
  subtitle?: string
  /** 中心大数值；不给就显示总和 */
  value?: string | number
  data?: GlassPieDatum[]
  glowColor?: GlowColor
  /** 0 = 实心饼；0.5-0.8 = 甜甜圈 */
  innerRadius?: number
  /** 切片之间的角度间隙（度） */
  gapDeg?: number
  className?: string
  /** 中心下方的小字 */
  centerCaption?: string
}

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

/** 环形扇区路径（外弧 + 内弧反向） */
function arcPath(cx: number, cy: number, rOuter: number, rInner: number, start: number, end: number) {
  const large = end - start > 180 ? 1 : 0
  const p1 = polar(cx, cy, rOuter, start)
  const p2 = polar(cx, cy, rOuter, end)
  const p3 = polar(cx, cy, rInner, end)
  const p4 = polar(cx, cy, rInner, start)

  if (rInner <= 0.01) {
    return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${rOuter} ${rOuter} 0 ${large} 1 ${p2.x} ${p2.y} Z`
  }
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ")
}

export function GlassPieWidget({
  title = "Traffic sources",
  subtitle = "Last 30 days",
  value,
  data = [],
  glowColor = "cyan",
  innerRadius = 0.62,
  gapDeg = 2.2,
  className,
  centerCaption = "总计",
}: GlassPieWidgetProps) {
  const uid = React.useId()
  const view = 120
  const cx = view / 2
  const cy = view / 2
  const rOuter = 50
  const rInner = rOuter * innerRadius

  const total = React.useMemo(() => data.reduce((s, d) => s + d.value, 0) || 1, [data])

  const slices = React.useMemo(() => {
    let acc = 0
    return data.map((d, i) => {
      const sweep = (d.value / total) * 360
      const start = acc + gapDeg / 2
      const end = acc + sweep - gapDeg / 2
      acc += sweep
      return {
        label: d.label,
        value: d.value,
        pct: (d.value / total) * 100,
        start: Math.max(start, acc - sweep),
        end: Math.max(end, start + 0.4),
        color: SLICE_COLORS[i % SLICE_COLORS.length],
        key: `${d.label}-${i}`,
      }
    })
  }, [data, total, gapDeg])

  // 入场：整体旋转一圈内展开
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const [hover, setHover] = React.useState<number | null>(null)
  const display = value ?? Math.round(total).toLocaleString()

  return (
    <GlassWidgetBase className={cn("flex flex-col justify-between", className)} glowColor={glowColor}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-medium text-white">{title}</h3>
          <p className="truncate text-xs text-white/50">{subtitle}</p>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-3">
        <svg viewBox={`0 0 ${view} ${view}`} className="size-24 shrink-0" role="img" aria-label={`${title} pie chart`}>
          <defs>
            {slices.map((s) => (
              <linearGradient key={s.key} id={`pie-${uid}-${s.key}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.98" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.55" />
              </linearGradient>
            ))}
            <radialGradient id={`pie-center-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g
            style={{
              transformOrigin: `${cx}px ${cy}px`,
              transform: mounted ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0.86)",
              opacity: mounted ? 1 : 0,
              transition: "transform 700ms cubic-bezier(0.22,1,0.36,1), opacity 400ms ease",
            }}
          >
            {slices.map((s, i) => {
              const isHover = hover === i
              const mid = (s.start + s.end) / 2
              // 悬停时切片向外推
              const push = isHover ? 3 : 0
              const dir = polar(0, 0, 1, mid)
              return (
                <path
                  key={s.key}
                  d={arcPath(cx + dir.x * push, cy + dir.y * push, rOuter, rInner, s.start, s.end)}
                  fill={`url(#pie-${uid}-${s.key})`}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.4"
                  style={{ transition: "d 220ms ease, opacity 220ms ease", opacity: hover === null || isHover ? 1 : 0.55 }}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                />
              )
            })}
          </g>

          {/* 中心：高光 + 数值 */}
          <circle cx={cx} cy={cy} r={rInner} fill={`url(#pie-center-${uid})`} />
          <text x={cx} y={cy - 3} textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">
            {hover === null ? display : `${Math.round(slices[hover]?.pct ?? 0)}%`}
          </text>
          <text x={cx} y={cy + 7} textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.5)">
            {hover === null ? centerCaption : slices[hover]?.label}
          </text>
        </svg>

        {/* 图例：两列 */}
        <ul className="min-w-0 flex-1 space-y-1">
          {slices.map((s, i) => (
            <li
              key={s.key}
              className="flex items-center gap-1.5 text-[11px]"
              style={{ opacity: hover === null || hover === i ? 1 : 0.45, transition: "opacity 180ms" }}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
            >
              <span className="size-1.5 shrink-0 rounded-full" style={{ background: s.color }} />
              <span className="min-w-0 flex-1 truncate text-white/65">{s.label}</span>
              <span className="shrink-0 tabular-nums text-white/45">{Math.round(s.pct)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </GlassWidgetBase>
  )
}

export default GlassPieWidget
