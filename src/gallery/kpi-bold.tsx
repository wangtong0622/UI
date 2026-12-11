"use client"

/**
 * 大胆版 KPI 卡。
 *
 * 和 kpi-page 里那 24 张的区别：那边是"安静极简"（浅底、细线、24px 数字），
 * 这批是"深底 + 霓虹 + 超大数字 + 材质"，参考了三套真实产品里的深色主题：
 *
 * - Neon Magenta: bg #160E22 / surface #261A38 / accent #FF3E8A
 * - Emerald Dark: bg #1A2420 / surface #243530 / accent 电绿
 * - Charcoal Ember: bg #1E1C1A / surface #302C28 / accent 橙
 *
 * 共同点：大数字占主导（48-72px），标签极小，只有一个霓虹强调色，
 * 背景加一层微妙材质（噪点/扫描线/渐变），让卡片有"厚度"。
 */

import { useEffect, useRef, useState } from "react"

/* ───────── 三套配色 ───────── */
export const TONES = {
  magenta: {
    bg: "#160E22",
    surface: "#261A38",
    border: "#3C2850",
    text: "#F8F0F5",
    muted: "#9A85A8",
    accent: "#FF3E8A",
    accent2: "#C084FC",
    series: ["#FF3E8A", "#C084FC", "#FB7185", "#A78BFA", "#FDA4AF"],
  },
  emerald: {
    bg: "#1A2420",
    surface: "#243530",
    border: "#3A4D44",
    text: "#EFF5F2",
    muted: "#8FAA9C",
    accent: "#34D399",
    accent2: "#2DD4BF",
    series: ["#34D399", "#2DD4BF", "#6EE7B7", "#5EEAD4", "#A7F3D0"],
  },
  ember: {
    bg: "#1E1C1A",
    surface: "#302C28",
    border: "#464240",
    text: "#F5F3F0",
    muted: "#9A9590",
    accent: "#FB923C",
    accent2: "#F87171",
    series: ["#FB923C", "#F87171", "#FBBF24", "#FCA5A5", "#FCD34D"],
  },
  midnight: {
    bg: "#0C1120",
    surface: "#18203A",
    border: "#26304F",
    text: "#EEF2FF",
    muted: "#8B94B8",
    accent: "#3A82FF",
    accent2: "#22D3EE",
    series: ["#3A82FF", "#22D3EE", "#818CF8", "#38BDF8", "#A5B4FC"],
  },
  /** 青紫：冷调高对比，适合数据密度大的场景 */
  cyanviolet: {
    bg: "#0A1620",
    surface: "#122430",
    border: "#1E3846",
    text: "#ECFEFF",
    muted: "#7BA3B8",
    accent: "#22D3EE",
    accent2: "#A78BFA",
    series: ["#22D3EE", "#A78BFA", "#67E8F9", "#C4B5FD", "#38BDF8"],
  },
  /** 金黑：暖金 + 纯黑，适合金融/榜单 */
  gold: {
    bg: "#0F0D08",
    surface: "#1C1810",
    border: "#332B1A",
    text: "#FEF9E7",
    muted: "#A8956B",
    accent: "#F5C842",
    accent2: "#FBBF24",
    series: ["#F5C842", "#FBBF24", "#FCD34D", "#D97706", "#FDE68A"],
  },
  /** 血橙：暗红 + 火焰橙，适合告警/风险 */
  blood: {
    bg: "#160A0A",
    surface: "#261212",
    border: "#401C1C",
    text: "#FEF2F2",
    muted: "#B88585",
    accent: "#F97316",
    accent2: "#EF4444",
    series: ["#F97316", "#EF4444", "#FB923C", "#DC2626", "#FDBA74"],
  },
} as const

export type ToneName = keyof typeof TONES

/* ───────── 噪点纹理（内联 SVG，不用请求图片） ───────── */
const NOISE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E"

function Shell({
  tone,
  children,
  className = "",
  noise = false,
}: {
  tone: ToneName
  children: React.ReactNode
  className?: string
  noise?: boolean
}) {
  const t = TONES[tone]
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 ${className}`}
      style={{ background: t.surface, borderColor: t.border, color: t.text }}
    >
      {noise && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{ backgroundImage: `url("${NOISE}")`, backgroundSize: "120px 120px" }}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  )
}

/* ══════════════════════════════════════════
   1. 霓虹大数字 —— 数字就是主角
   ══════════════════════════════════════════ */
export function BoldNeonHero({ tone = "magenta" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const [n, setN] = useState(0)
  useEffect(() => {
    const target = 284730
    const start = performance.now()
    const raf = requestAnimationFrame(function step(now) {
      const p = Math.min(1, (now - start) / 1400)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <Shell tone={tone} noise>
      <div className="flex items-start justify-between">
        <p className="text-[10px] uppercase tracking-[0.24em]" style={{ color: t.muted }}>
          Monthly Revenue
        </p>
        <span
          className="rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{ background: `${t.accent}22`, color: t.accent }}
        >
          +24.8%
        </span>
      </div>
      <p
        className="mt-3 font-mono text-[52px] font-bold leading-none tracking-tighter tabular-nums"
        style={{ color: t.text, textShadow: `0 0 40px ${t.accent}55` }}
      >
        {n.toLocaleString("zh-CN")}
      </p>
      <div className="mt-3 flex items-end gap-1">
        {[38, 52, 44, 68, 58, 76, 64, 88, 72, 94, 82, 96].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm transition-all"
            style={{ height: h * 0.34, background: i > 8 ? t.accent : `${t.accent}55` }}
          />
        ))}
      </div>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   2. 渐变数字 —— 文字本身是渐变
   ══════════════════════════════════════════ */
export function BoldGradientNumber({ tone = "emerald" }: { tone?: ToneName }) {
  const t = TONES[tone]
  return (
    <Shell tone={tone}>
      <p className="text-[10px] uppercase tracking-[0.24em]" style={{ color: t.muted }}>
        Active Users
      </p>
      <p
        className="mt-2 font-mono text-[56px] font-extrabold leading-none tracking-tighter tabular-nums"
        style={{
          backgroundImage: `linear-gradient(135deg, ${t.accent}, ${t.accent2} 55%, ${t.series[2]})`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        48.2k
      </p>
      <div className="mt-4 space-y-1.5">
        {[
          ["桌面端", 62, t.series[0]],
          ["移动端", 28, t.series[1]],
          ["平板", 10, t.series[2]],
        ].map(([l, v, c]) => (
          <div key={String(l)} className="flex items-center gap-2">
            <span className="w-12 shrink-0 text-[10px]" style={{ color: t.muted }}>
              {l}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: `${t.text}10` }}>
              <div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} />
            </div>
            <span className="w-7 shrink-0 text-right text-[10px] tabular-nums" style={{ color: t.muted }}>
              {v}%
            </span>
          </div>
        ))}
      </div>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   3. 进度光环 —— 大环 + 中心数字
   ══════════════════════════════════════════ */
export function BoldRingHero({ tone = "ember" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const pct = 78
  const R = 56
  const C = 2 * Math.PI * R
  return (
    <Shell tone={tone} noise>
      <div className="flex items-center gap-5">
        <div className="relative shrink-0">
          <svg viewBox="0 0 140 140" className="size-32 -rotate-90">
            <circle cx="70" cy="70" r={R} fill="none" stroke={`${t.text}12`} strokeWidth="12" />
            <circle
              cx="70"
              cy="70"
              r={R}
              fill="none"
              stroke={t.accent}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * C} ${C}`}
              style={{ filter: `drop-shadow(0 0 8px ${t.accent}88)` }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-3xl font-bold tabular-nums" style={{ color: t.text }}>
              {pct}
            </span>
            <span className="text-[10px] uppercase tracking-wider" style={{ color: t.muted }}>
              percent
            </span>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: t.muted }}>
            Storage Used
          </p>
          <p className="mt-1 font-mono text-xl font-semibold tabular-nums" style={{ color: t.text }}>
            78.4 / 100 GB
          </p>
          <div className="mt-3 space-y-1.5">
            {[
              ["数据库", 42, t.series[0]],
              ["静态资源", 26, t.series[1]],
              ["缓存", 10, t.series[2]],
            ].map(([l, v, c]) => (
              <div key={String(l)} className="flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1.5" style={{ color: t.muted }}>
                  <i className="size-1.5 rounded-full" style={{ background: c as string }} />
                  {l}
                </span>
                <span className="tabular-nums" style={{ color: t.text }}>
                  {v} GB
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   4. 扫描线卡 —— CRT 质感
   ══════════════════════════════════════════ */
export function BoldScanline({ tone = "midnight" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const [v, setV] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setV(Math.random()), 1100)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-5"
      style={{ background: t.bg, borderColor: t.border, color: t.text }}
    >
      {/* 扫描线 */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ background: `repeating-linear-gradient(0deg, ${t.accent} 0 1px, transparent 1px 3px)` }}
      />
      {/* 移动扫描带 */}
      <div
        className="pointer-events-none absolute inset-x-0 h-16 opacity-20"
        style={{
          background: `linear-gradient(180deg, transparent, ${t.accent}, transparent)`,
          animation: "scan 3.4s linear infinite",
        }}
      />
      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="size-1.5 animate-pulse rounded-full" style={{ background: t.accent }} />
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
            live · node-07
          </p>
        </div>
        <p
          className="mt-2 font-mono text-[46px] font-bold leading-none tabular-nums"
          style={{ color: t.accent, textShadow: `0 0 24px ${t.accent}66` }}
        >
          {(1240 + v * 260).toFixed(0)}
          <span className="ml-1 text-base font-normal" style={{ color: t.muted }}>
            req/s
          </span>
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
          {[
            ["p50", "12ms"],
            ["p95", "48ms"],
            ["err", "0.02%"],
          ].map(([k, val]) => (
            <div key={k} className="rounded-md px-2 py-1.5" style={{ background: `${t.text}08` }}>
              <p style={{ color: t.muted }}>{k}</p>
              <p className="tabular-nums" style={{ color: t.text }}>
                {val}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   5. 分屏对比 —— 左右两个极端
   ══════════════════════════════════════════ */
export function BoldSplit({ tone = "magenta" }: { tone?: ToneName }) {
  const t = TONES[tone]
  return (
    <div className="overflow-hidden rounded-2xl border" style={{ borderColor: t.border }}>
      <div className="grid grid-cols-2">
        <div className="relative p-5" style={{ background: t.surface, color: t.text }}>
          <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
            This Month
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums">¥184.2k</p>
          <p className="mt-1 text-[11px]" style={{ color: t.accent }}>
            ↑ 18.4%
          </p>
        </div>
        <div className="relative p-5" style={{ background: t.bg, color: t.text }}>
          <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
            Last Month
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums" style={{ color: t.muted }}>
            ¥155.6k
          </p>
          <p className="mt-1 text-[11px]" style={{ color: t.muted }}>
            —
          </p>
        </div>
      </div>
      <div className="flex h-1.5">
        <div style={{ width: "54%", background: t.accent }} />
        <div style={{ width: "46%", background: `${t.muted}55` }} />
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   6. 堆叠条卡 —— 横向占比 + 超大百分比
   ══════════════════════════════════════════ */
export function BoldStacked({ tone = "emerald" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const segs = [
    { l: "正常", v: 72, c: t.series[0] },
    { l: "警告", v: 19, c: t.series[2] },
    { l: "异常", v: 9, c: t.series[1] },
  ]
  return (
    <Shell tone={tone}>
      <div className="flex items-baseline justify-between">
        <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: t.muted }}>
          Service Health
        </p>
        <p className="font-mono text-[40px] font-bold leading-none tabular-nums" style={{ color: t.accent }}>
          72<span className="text-lg" style={{ color: t.muted }}>%</span>
        </p>
      </div>
      <div className="mt-4 flex h-3 overflow-hidden rounded-full" style={{ background: `${t.text}0d` }}>
        {segs.map((s) => (
          <div key={s.l} style={{ width: `${s.v}%`, background: s.c }} />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        {segs.map((s) => (
          <div key={s.l} className="flex items-center gap-1.5 text-[10px]" style={{ color: t.muted }}>
            <i className="size-1.5 rounded-full" style={{ background: s.c }} />
            {s.l} {s.v}%
          </div>
        ))}
      </div>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   7. 环形阵列 —— 多个小环并排
   ══════════════════════════════════════════ */
export function BoldRings({ tone = "ember" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const items = [
    { l: "CPU", v: 62 },
    { l: "内存", v: 84 },
    { l: "磁盘", v: 41 },
    { l: "网络", v: 93 },
  ]
  return (
    <Shell tone={tone} noise>
      <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: t.muted }}>
        Resource Monitor
      </p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {items.map((it, idx) => {
          const R = 22
          const C = 2 * Math.PI * R
          const c = t.series[idx % t.series.length]
          return (
            <div key={it.l} className="flex flex-col items-center">
              <div className="relative">
                <svg viewBox="0 0 56 56" className="size-14 -rotate-90">
                  <circle cx="28" cy="28" r={R} fill="none" stroke={`${t.text}10`} strokeWidth="5" />
                  <circle
                    cx="28"
                    cy="28"
                    r={R}
                    fill="none"
                    stroke={c}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`${(it.v / 100) * C} ${C}`}
                    style={{ filter: `drop-shadow(0 0 4px ${c}88)` }}
                  />
                </svg>
                <span
                  className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-semibold tabular-nums"
                  style={{ color: t.text }}
                >
                  {it.v}
                </span>
              </div>
              <p className="mt-1 text-[10px]" style={{ color: t.muted }}>
                {it.l}
              </p>
            </div>
          )
        })}
      </div>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   8. 温度计卡 —— 竖直液柱
   ══════════════════════════════════════════ */
export function BoldThermo({ tone = "midnight" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const cols = [
    { l: "Q1", v: 42 },
    { l: "Q2", v: 68 },
    { l: "Q3", v: 55 },
    { l: "Q4", v: 92 },
  ]
  return (
    <Shell tone={tone}>
      <div className="flex items-start justify-between">
        <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: t.muted }}>
          Quarterly Growth
        </p>
        <span className="font-mono text-[11px] tabular-nums" style={{ color: t.accent }}>
          +92%
        </span>
      </div>
      <div className="mt-4 flex h-28 items-end justify-around gap-3">
        {cols.map((c, i) => (
          <div key={c.l} className="flex flex-1 flex-col items-center gap-1">
            <span className="font-mono text-[10px] tabular-nums" style={{ color: t.text }}>
              {c.v}
            </span>
            <div
              className="relative w-full overflow-hidden rounded-full"
              style={{ height: "100%", background: `${t.text}08` }}
            >
              <div
                className="absolute bottom-0 w-full rounded-full transition-all"
                style={{
                  height: `${c.v}%`,
                  background: `linear-gradient(0deg, ${t.accent}, ${t.series[i % t.series.length]})`,
                  boxShadow: `0 0 12px ${t.accent}44`,
                }}
              />
            </div>
            <span className="text-[10px]" style={{ color: t.muted }}>
              {c.l}
            </span>
          </div>
        ))}
      </div>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   9. 漏斗卡 —— 三层递进
   ══════════════════════════════════════════ */
export function BoldFunnel({ tone = "magenta" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const steps = [
    { l: "访问", v: 12480, w: 100 },
    { l: "注册", v: 3820, w: 68 },
    { l: "激活", v: 1640, w: 44 },
    { l: "付费", v: 512, w: 26 },
  ]
  return (
    <Shell tone={tone} noise>
      <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: t.muted }}>
        Conversion Funnel
      </p>
      <div className="mt-3 space-y-1.5">
        {steps.map((s, i) => (
          <div key={s.l} className="flex items-center gap-2">
            <div
              className="flex h-7 items-center justify-end rounded-md pr-2 font-mono text-[10px] tabular-nums transition-all"
              style={{
                width: `${s.w}%`,
                background: `linear-gradient(90deg, ${t.accent}${i === 3 ? "cc" : "55"}, ${t.accent})`,
                color: "#fff",
              }}
            >
              {s.v.toLocaleString("zh-CN")}
            </div>
            <span className="shrink-0 text-[10px]" style={{ color: t.muted }}>
              {s.l}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 font-mono text-[11px]" style={{ color: t.accent }}>
        整体转化 4.1%
      </p>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   10. 迷你雷达 —— 六轴
   ══════════════════════════════════════════ */
export function BoldRadar({ tone = "emerald" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const vals = [88, 72, 94, 65, 81, 76]
  const labels = ["性能", "可用", "设计", "文档", "生态", "维护"]
  const cx = 70
  const cy = 68
  const R = 48
  const pts = vals
    .map((v, i) => {
      const a = (i / vals.length) * Math.PI * 2 - Math.PI / 2
      return `${cx + Math.cos(a) * R * (v / 100)},${cy + Math.sin(a) * R * (v / 100)}`
    })
    .join(" ")
  return (
    <Shell tone={tone}>
      <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: t.muted }}>
        Capability
      </p>
      <div className="mt-1 flex items-center gap-2">
        <svg viewBox="0 0 140 136" className="size-32 shrink-0">
          {[0.33, 0.66, 1].map((k) => (
            <polygon
              key={k}
              points={Array.from({ length: 6 }, (_, i) => {
                const a = (i / 6) * Math.PI * 2 - Math.PI / 2
                return `${cx + Math.cos(a) * R * k},${cy + Math.sin(a) * R * k}`
              }).join(" ")}
              fill="none"
              stroke={`${t.text}10`}
              strokeWidth="1"
            />
          ))}
          <polygon points={pts} fill={`${t.accent}33`} stroke={t.accent} strokeWidth="1.8" />
          {vals.map((v, i) => {
            const a = (i / vals.length) * Math.PI * 2 - Math.PI / 2
            return (
              <circle
                key={i}
                cx={cx + Math.cos(a) * R * (v / 100)}
                cy={cy + Math.sin(a) * R * (v / 100)}
                r="2.2"
                fill={t.accent}
              />
            )
          })}
        </svg>
        <div className="min-w-0 flex-1 space-y-1">
          {labels.map((l, i) => (
            <div key={l} className="flex items-center justify-between text-[10px]">
              <span style={{ color: t.muted }}>{l}</span>
              <span className="font-mono tabular-nums" style={{ color: t.text }}>
                {vals[i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ══════════════════════════════════════════
   11. Bento 组合 —— 4 格拼一块
   ══════════════════════════════════════════ */
export function BoldBento({ tone = "ember" }: { tone?: ToneName }) {
  const t = TONES[tone]
  return (
    <div className="grid grid-cols-3 gap-1.5 rounded-2xl border p-1.5" style={{ background: t.bg, borderColor: t.border }}>
      {/* 大格 */}
      <div className="col-span-2 row-span-2 rounded-xl p-4" style={{ background: t.surface, color: t.text }}>
        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
          Total Revenue
        </p>
        <p className="mt-1 font-mono text-[34px] font-bold leading-none tracking-tighter tabular-nums" style={{ color: t.accent }}>
          ¥2.84M
        </p>
        <div className="mt-3 flex h-10 items-end gap-0.5">
          {[30, 44, 38, 58, 52, 70, 62, 84, 76, 92, 86, 98].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `${t.accent}${i > 8 ? "ee" : "55"}` }} />
          ))}
        </div>
      </div>
      {/* 两个小格 */}
      <div className="rounded-xl p-3" style={{ background: t.surface, color: t.text }}>
        <p className="text-[10px]" style={{ color: t.muted }}>订单</p>
        <p className="font-mono text-lg font-semibold tabular-nums">8,420</p>
      </div>
      <div className="rounded-xl p-3" style={{ background: t.surface, color: t.text }}>
        <p className="text-[10px]" style={{ color: t.muted }}>客单价</p>
        <p className="font-mono text-lg font-semibold tabular-nums">¥337</p>
      </div>
      {/* 底部长条 */}
      <div className="col-span-3 flex items-center justify-between rounded-xl px-3 py-2" style={{ background: `${t.accent}18` }}>
        <span className="text-[10px]" style={{ color: t.accent }}>
          较上月增长 24.8%
        </span>
        <span className="font-mono text-[10px]" style={{ color: t.muted }}>
          updated 2m ago
        </span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   12. 脉冲卡 —— 呼吸光晕
   ══════════════════════════════════════════ */
export function BoldPulse({ tone = "midnight" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const ref = useRef<HTMLDivElement>(null)
  const [pulse, setPulse] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setPulse((p) => (p + 1) % 3), 1600)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border p-5"
      style={{ background: t.surface, borderColor: t.border, color: t.text }}
    >
      {/* 呼吸光晕 */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full blur-3xl transition-all duration-1000"
        style={{ background: t.accent, opacity: 0.18 + pulse * 0.08 }}
      />
      <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: t.muted }}>
        Uptime
      </p>
      <div className="mt-1 flex items-baseline gap-2">
        <p className="font-mono text-[44px] font-bold leading-none tabular-nums" style={{ color: t.text }}>
          99.98
        </p>
        <span className="text-base" style={{ color: t.accent }}>
          %
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="h-6 flex-1 rounded-sm"
            style={{
              background: i === 29 ? t.accent : i > 25 ? `${t.accent}88` : `${t.text}18`,
            }}
          />
        ))}
      </div>
      <p className="mt-2 text-[10px]" style={{ color: t.muted }}>
        最近 30 天 · 无中断
      </p>
    </div>
  )
}
