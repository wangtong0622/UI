import { useEffect, useRef, useState, useMemo } from "react"
import { PreviewCard, GalleryPage } from "@/gallery/frame"
import { CountUp } from "@/components/lightswind/count-up"
import {
  BoldNeonHero,
  BoldGradientNumber,
  BoldRingHero,
  BoldScanline,
  BoldSplit,
  BoldStacked,
  BoldRings,
  BoldThermo,
  BoldFunnel,
  BoldRadar,
  BoldBento,
  BoldPulse,
} from "@/gallery/kpi-bold"

/* ─────────────────────────────────────────────
   通用工具
   ───────────────────────────────────────────── */

/** 生成一条平滑的假时序数据 */
function series(n: number, seed = 1) {
  const out: number[] = []
  let v = 0.5
  for (let i = 0; i < n; i++) {
    const wobble =
      Math.sin(i * 0.55 + seed) * 0.22 +
      Math.sin(i * 1.3 + seed * 2.1) * 0.12 +
      Math.sin(i * 0.21 + seed * 0.7) * 0.18
    v = Math.min(1, Math.max(0.05, 0.5 + wobble + (i / n) * 0.22))
    out.push(v)
  }
  return out
}

/** SVG 折线 sparkline */
function Spark({
  data,
  stroke,
  fill,
  h = 28,
  w = 88,
}: {
  data: number[]
  stroke: string
  fill?: boolean
  h?: number
  w?: number
}) {
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - v * (h - 4) - 2}`).join(" ")
  const id = useMemo(() => `sg-${Math.random().toString(36).slice(2, 8)}`, [])
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-7 w-full" preserveAspectRatio="none">
      {fill && (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity="0.35" />
              <stop offset="100%" stopColor={stroke} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${id})`} />
        </>
      )}
      <polyline points={pts} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

/** SVG 迷你柱状 */
function MiniBars({ data, color, h = 26 }: { data: number[]; color: string; h?: number }) {
  return (
    <div className="flex h-7 items-end gap-[3px]">
      {data.map((v, i) => (
        <span
          key={i}
          className="w-1 rounded-sm"
          style={{ height: `${Math.max(8, v * h)}px`, background: color, opacity: 0.45 + v * 0.55 }}
        />
      ))}
    </div>
  )
}

/** SVG 圆环进度 */
function Ring({
  value,
  size = 64,
  stroke = 7,
  color,
  track = "rgba(148,163,184,0.18)",
  children,
}: {
  value: number
  size?: number
  stroke?: number
  color: string
  track?: string
  children?: React.ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${(value / 100) * c} ${c}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}

/** 变化徽章 */
function Delta({ v, invert = false }: { v: number; invert?: boolean }) {
  const up = v >= 0
  const good = invert ? !up : up
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium tabular-nums ${
        good ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"
      }`}
    >
      {up ? "▲" : "▼"}{Math.abs(v).toFixed(1)}%
    </span>
  )
}

/* ═════════════════════════════════════════════
   1. 经典 Sparkline 卡（浅色）
   ═════════════════════════════════════════════ */
function CardSparkline() {
  const d = useMemo(() => series(14, 1), [])
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">月度收入</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">¥482,900</p>
        </div>
        <Delta v={12.4} />
      </div>
      <div className="mt-3">
        <Spark data={d} stroke="#6366f1" fill />
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">较上月增加 ¥52,400</p>
    </div>
  )
}

/* ═════════════════════════════════════════════
   2. 玻璃拟态卡（深底）
   ═════════════════════════════════════════════ */
function CardGlass() {
  const d = useMemo(() => series(16, 3), [])
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <div
        className="pointer-events-none absolute -right-6 -top-8 size-24 rounded-full blur-2xl"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.5), transparent 70%)" }}
      />
      <p className="text-[11px] uppercase tracking-[0.16em] text-white/45">实时吞吐</p>
      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="font-mono text-2xl font-semibold text-white">1,842</span>
        <span className="text-[11px] text-white/40">req/s</span>
      </div>
      <div className="mt-2">
        <Spark data={d} stroke="#38bdf8" fill />
      </div>
      <div className="mt-2 flex items-center gap-2 text-[10px] text-white/40">
        <span className="inline-block size-1.5 rounded-full bg-emerald-400" />
        正常 · P99 128ms
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   3. 环形进度卡
   ═════════════════════════════════════════════ */
function CardRing() {
  return (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-4">
      <Ring value={78} color="#22d3ee" size={64}>
        <span className="font-mono text-sm font-semibold">78%</span>
      </Ring>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">存储使用</p>
        <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums">1.56 TB</p>
        <p className="text-[11px] text-muted-foreground">共 2.0 TB</p>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   4. RAG 状态卡（红黄绿）
   ═════════════════════════════════════════════ */
function CardRAG() {
  const rows = [
    { name: "API 网关", v: 92, state: "good" },
    { name: "数据库", v: 64, state: "warn" },
    { name: "缓存层", v: 28, state: "bad" },
  ]
  const colors = { good: "#34d399", warn: "#fbbf24", bad: "#fb7185" }
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs text-muted-foreground">服务健康度</p>
      <div className="mt-3 grid gap-2">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full" style={{ background: colors[r.state as keyof typeof colors] }} />
            <span className="w-20 truncate text-xs text-foreground/80">{r.name}</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full" style={{ width: `${r.v}%`, background: colors[r.state as keyof typeof colors] }} />
            </div>
            <span className="w-8 text-right font-mono text-[11px] tabular-nums text-muted-foreground">{r.v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   5. 目标达成卡
   ═════════════════════════════════════════════ */
function CardTarget() {
  const cur = 3240, target = 5000
  const pct = (cur / target) * 100
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-baseline justify-between">
        <p className="text-xs text-muted-foreground">季度目标</p>
        <span className="font-mono text-[11px] text-muted-foreground">{Math.round(pct)}%</span>
      </div>
      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">
        {cur.toLocaleString()}
        <span className="ml-1 text-sm font-normal text-muted-foreground">/ {target.toLocaleString()}</span>
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-1.5 text-[11px] text-muted-foreground">还差 {target - cur} 达成</p>
    </div>
  )
}

/* ═════════════════════════════════════════════
   6. 迷你柱状卡
   ═════════════════════════════════════════════ */
function CardBars() {
  const d = useMemo(() => series(12, 7), [])
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">本周活跃</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">12,480</p>
        </div>
        <Delta v={-3.2} />
      </div>
      <div className="mt-3">
        <MiniBars data={d} color="#f59e0b" />
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">周一至周日</p>
    </div>
  )
}

/* ═════════════════════════════════════════════
   7. 大数字对比卡
   ═════════════════════════════════════════════ */
function CardCompare() {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs text-muted-foreground">转化率</p>
      <div className="mt-2 flex items-end gap-3">
        <div>
          <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">4.82%</p>
          <p className="text-[10px] text-muted-foreground">本期</p>
        </div>
        <div className="mb-1 border-l pl-3">
          <p className="font-mono text-sm tabular-nums text-muted-foreground">3.91%</p>
          <p className="text-[10px] text-muted-foreground">上期</p>
        </div>
      </div>
      <div className="mt-3 flex gap-1">
        <div className="h-1.5 flex-[4.82] rounded-full bg-emerald-500" />
        <div className="h-1.5 flex-[3.91] rounded-full bg-muted-foreground/30" />
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   8. 多指标卡（一卡多值）
   ═════════════════════════════════════════════ */
function CardMulti() {
  const items = [
    { l: "请求", v: "128.4k", d: 12.4 },
    { l: "延迟", v: "42ms", d: -8.2 },
    { l: "错误", v: "0.31%", d: -2.7 },
  ]
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs text-muted-foreground">过去 24 小时</p>
      <div className="mt-3 grid grid-cols-3 divide-x">
        {items.map((it) => (
          <div key={it.l} className="px-2 first:pl-0 last:pr-0">
            <p className="text-[10px] text-muted-foreground">{it.l}</p>
            <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums">{it.v}</p>
            <p className={`text-[10px] tabular-nums ${it.d >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
              {it.d >= 0 ? "+" : ""}{it.d}%
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   9. 极简超大数字卡
   ═════════════════════════════════════════════ */
function CardMinimal() {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">在线用户</p>
      <p className="mt-2 font-mono text-4xl font-bold leading-none tabular-nums tracking-tight">3,204</p>
      <div className="mt-3 flex items-center gap-1.5">
        <span className="inline-flex gap-0.5">
          {[1, 1, 1, 1, 0.5].map((v, i) => (
            <span key={i} className="h-3 w-0.5 rounded-full bg-foreground/70" style={{ opacity: v }} />
          ))}
        </span>
        <span className="text-[10px] text-muted-foreground">实时</span>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   10. 渐变强调卡
   ═════════════════════════════════════════════ */
function CardGradient() {
  const d = useMemo(() => series(18, 11), [])
  return (
    <div className="relative overflow-hidden rounded-xl border-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-4 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
          <circle cx="85" cy="15" r="40" fill="rgba(255,255,255,0.25)" />
          <circle cx="10" cy="90" r="30" fill="rgba(255,255,255,0.15)" />
        </svg>
      </div>
      <div className="relative">
        <p className="text-[11px] uppercase tracking-[0.16em] text-white/70">本月新增</p>
        <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">+2,847</p>
        <div className="mt-2 opacity-90">
          <Spark data={d} stroke="rgba(255,255,255,0.9)" />
        </div>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   11. 带图标的紧凑卡
   ═════════════════════════════════════════════ */
function CardIcon() {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/12 text-indigo-500">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
          <path d="M3 3v18h18" strokeLinecap="round" />
          <path d="M7 15l4-4 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-muted-foreground">GMV</p>
        <p className="font-mono text-lg font-semibold tabular-nums">¥1.28M</p>
      </div>
      <Delta v={8.6} />
    </div>
  )
}

/* ═════════════════════════════════════════════
   12. 实时跳动卡
   ═════════════════════════════════════════════ */
function CardLive() {
  const [n, setN] = useState(1842)
  const d = useRef(series(20, 5))
  useEffect(() => {
    const id = window.setInterval(() => {
      setN((v) => Math.max(800, v + Math.round((Math.random() - 0.45) * 90)))
      d.current = [...d.current.slice(1), Math.random() * 0.6 + 0.3]
    }, 1200)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center gap-1.5">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        <p className="text-xs text-muted-foreground">当前请求</p>
      </div>
      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">{n.toLocaleString()}</p>
      <div className="mt-2">
        <Spark data={d.current} stroke="#34d399" fill />
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   13. 加热度色阶卡
   ═════════════════════════════════════════════ */
function CardHeat() {
  const cells = useMemo(() => Array.from({ length: 35 }, () => Math.random()), [])
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-baseline justify-between">
        <p className="text-xs text-muted-foreground">近 5 周活跃</p>
        <span className="font-mono text-[11px] text-muted-foreground">35 天</span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1">
        {cells.map((v, i) => (
          <div
            key={i}
            className="aspect-square rounded-[3px]"
            style={{ background: `rgba(99,102,241,${0.08 + v * 0.82})` }}
          />
        ))}
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   14. 双环卡（双指标）
   ═════════════════════════════════════════════ */
function CardDoubleRing() {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs text-muted-foreground">资源占用</p>
      <div className="mt-3 flex items-center justify-around">
        <Ring value={64} size={56} stroke={6} color="#818cf8">
          <span className="font-mono text-[11px] font-semibold">64%</span>
        </Ring>
        <Ring value={38} size={56} stroke={6} color="#22d3ee">
          <span className="font-mono text-[11px] font-semibold">38%</span>
        </Ring>
      </div>
      <div className="mt-2 flex justify-around text-[10px] text-muted-foreground">
        <span>CPU</span>
        <span>内存</span>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   15. 大屏 KPI（深底霓虹）
   ═════════════════════════════════════════════ */
function CardScreen() {
  const d = useMemo(() => series(22, 13), [])
  return (
    <div className="relative overflow-hidden rounded-xl border border-cyan-500/25 bg-[#050b14] p-4">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 80% 0%, rgba(34,211,238,0.12), transparent 60%)" }} />
      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-400/60">今日请求</p>
          <span className="rounded-sm border border-cyan-500/30 px-1 py-0.5 font-mono text-[10px] text-cyan-400/70">LIVE</span>
        </div>
        <p className="mt-1.5 font-mono text-3xl font-bold tabular-nums text-cyan-50" style={{ textShadow: "0 0 18px rgba(34,211,238,0.5)" }}>
          128,402
        </p>
        <div className="mt-2 opacity-80">
          <Spark data={d} stroke="#22d3ee" fill />
        </div>
        <div className="mt-1.5 flex items-center gap-3 font-mono text-[10px] text-cyan-400/50">
          <span>▲ 12.4%</span>
          <span>P99 128ms</span>
        </div>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   16. 数字滚动卡（CountUp 入场）
   ═════════════════════════════════════════════ */
function CardCountUp() {
  const d = useMemo(() => series(18, 5), [])
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">累计注册用户</p>
          <div className="mt-1 font-mono tabular-nums">
            <CountUp
              value={1284936}
              duration={1600}
              separator=","
              animationStyle="spring"
              className="!text-2xl !font-semibold"
            />
          </div>
        </div>
        <Delta v={8.2} />
      </div>
      <div className="mt-3">
        <Spark data={d} stroke="#22d3ee" fill />
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">滚进视口时数字从 0 滚动到目标值</p>
    </div>
  )
}

/* ═════════════════════════════════════════════
   17. 3D 透视卡（倾斜 + 深度）
   ═════════════════════════════════════════════ */
function Card3D() {
  const d = useMemo(() => series(12, 7), [])
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">季度 GMV</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">¥2,184.6万</p>
        </div>
        <Delta v={-3.1} invert />
      </div>
      <div className="mt-3 h-20 [perspective:420px]">
        <div
          className="relative h-full w-full rounded-lg bg-gradient-to-br from-indigo-500/20 via-transparent to-transparent p-2 transition-transform duration-500 hover:[transform:rotateX(18deg)_rotateY(-12deg)]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="flex h-full items-end gap-1">
            {d.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-gradient-to-t from-indigo-500/80 to-indigo-400/40 transition-all duration-500"
                style={{ height: `${Math.max(8, v * 100)}%`, transform: `translateZ(${i * 1.2}px)` }}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">鼠标悬停，整块图表绕 X 轴翻转</p>
    </div>
  )
}

/* ═════════════════════════════════════════════
   18. 悬挂工牌卡（吊绳 + 摆动）
   ═════════════════════════════════════════════ */
function CardBadge() {
  const [swing, setSwing] = useState(0)
  return (
    <div className="rounded-xl border bg-gradient-to-b from-slate-100 to-slate-200 p-4 dark:from-slate-900 dark:to-slate-800">
      <div className="flex justify-center">
        <div
          className="origin-top transition-transform duration-700 ease-out"
          style={{ transform: `rotate(${swing}deg)` }}
          onMouseEnter={() => setSwing(3)}
          onMouseLeave={() => setSwing(-2)}
        >
          {/* 吊绳 */}
          <div className="mx-auto h-4 w-px bg-slate-400/60" />
          <div className="mx-auto size-1.5 rounded-full border border-slate-400/70 bg-background" />
          {/* 卡片 */}
          <div className="mt-1 w-36 rounded-lg border bg-card p-3 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-[10px] font-bold text-white">
                WT
              </div>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium">王桐</p>
                <p className="truncate text-[10px] text-muted-foreground">前端工程师</p>
              </div>
            </div>
            <div className="mt-2 border-t pt-2">
              <p className="text-[10px] text-muted-foreground">本月工时</p>
              <p className="font-mono text-lg font-semibold tabular-nums">168.5</p>
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px]">
              <span className="text-muted-foreground">完成度</span>
              <span className="font-medium text-emerald-500">98%</span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">悬停时工牌像挂在绳子上一样摆动</p>
    </div>
  )
}

/* ═════════════════════════════════════════════
   19. 交互渐变卡（鼠标跟随光斑）
   ═════════════════════════════════════════════ */
function CardGradientFollow() {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const [on, setOn] = useState(false)
  const d = useMemo(() => series(16, 9), [])
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
      }}
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      className="relative overflow-hidden rounded-xl border bg-card p-4"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: on ? 1 : 0,
          background: `radial-gradient(180px circle at ${pos.x}% ${pos.y}%, rgba(139,92,246,0.18), transparent 65%)`,
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground">转化率</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">6.82%</p>
          </div>
          <Delta v={2.1} />
        </div>
        <div className="mt-3">
          <Spark data={d} stroke="#a78bfa" fill />
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">光斑跟着鼠标走，离开后淡出</p>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   20. 终端卡（等宽 + 扫描线）
   ═════════════════════════════════════════════ */
function CardTerminal() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1400)
    return () => window.clearInterval(id)
  }, [])
  const lines = [
    { k: "cpu", v: 42 + (tick % 5) * 2, unit: "%" },
    { k: "mem", v: 68 + (tick % 3), unit: "%" },
    { k: "disk", v: 24, unit: "%" },
    { k: "net", v: 312 + (tick % 7) * 9, unit: "Mb/s" },
  ]
  return (
    <div className="relative overflow-hidden rounded-xl border border-emerald-500/25 bg-[#0a1410] p-4 font-mono">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ background: "repeating-linear-gradient(0deg, #4ade80 0 1px, transparent 1px 3px)" }}
      />
      <div className="relative">
        <div className="flex items-center gap-1.5 text-[10px] text-emerald-500/60">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          <span>node-07 · uptime 42d</span>
        </div>
        <div className="mt-2 space-y-1">
          {lines.map((l) => (
            <div key={l.k} className="flex items-center justify-between text-[11px]">
              <span className="text-emerald-500/50">{l.k.padEnd(5, " ")}</span>
              <span className="tabular-nums text-emerald-400">{String(l.v).padStart(4, " ")}{l.unit}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex h-6 items-end gap-0.5">
          {Array.from({ length: 24 }, (_, i) => (
            <div
              key={i}
              className="flex-1 bg-emerald-500/60 transition-all duration-700"
              style={{ height: `${20 + Math.abs(Math.sin((i + tick) * 0.6)) * 80}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   21. 状态矩阵卡（多指标九宫格）
   ═════════════════════════════════════════════ */
function CardMatrix() {
  const cells = [
    { l: "API", v: 99.98, s: "ok" },
    { l: "DB", v: 99.95, s: "ok" },
    { l: "缓存", v: 99.2, s: "ok" },
    { l: "队列", v: 97.4, s: "warn" },
    { l: "搜索", v: 99.9, s: "ok" },
    { l: "CDN", v: 100, s: "ok" },
    { l: "鉴权", v: 99.99, s: "ok" },
    { l: "支付", v: 94.1, s: "bad" },
    { l: "通知", v: 99.7, s: "ok" },
  ]
  const tone = {
    ok: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    warn: "bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/20",
    bad: "bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/20",
  }
  return (
    <div className="rounded-xl border bg-card p-3">
      <div className="flex items-center justify-between px-1">
        <p className="text-xs text-muted-foreground">服务健康度</p>
        <span className="text-[10px] text-emerald-500">7 / 9 正常</span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {cells.map((c) => (
          <div key={c.l} className={`rounded-lg border px-2 py-1.5 ${tone[c.s as keyof typeof tone]}`}>
            <p className="text-[10px] opacity-70">{c.l}</p>
            <p className="font-mono text-[11px] font-semibold tabular-nums">{c.v}%</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   22. 趋势分叉卡（两条线，交叉点标注）
   ═════════════════════════════════════════════ */
function CardFork() {
  const a = useMemo(() => series(20, 2), [])
  const b = useMemo(() => series(20, 12).map((v) => 1 - v * 0.7), [])
  const w = 160, h = 52
  const toPath = (d: number[]) =>
    d.map((v, i) => `${i === 0 ? "M" : "L"} ${(i / (d.length - 1)) * w} ${h - v * (h - 6) - 3}`).join(" ")
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">新客 vs 老客</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-xl font-semibold tabular-nums text-indigo-500">8,420</span>
            <span className="text-[10px] text-muted-foreground">/</span>
            <span className="font-mono text-xl font-semibold tabular-nums text-amber-500">5,180</span>
          </div>
        </div>
        <Delta v={14.7} />
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-14 w-full" preserveAspectRatio="none">
        <path d={toPath(a)} fill="none" stroke="#6366f1" strokeWidth="1.6" />
        <path d={toPath(b)} fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="0" />
        <circle cx={w} cy={h - a[a.length - 1] * (h - 6) - 3} r="2.4" fill="#6366f1" />
        <circle cx={w} cy={h - b[b.length - 1] * (h - 6) - 3} r="2.4" fill="#f59e0b" />
      </svg>
      <div className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-indigo-500" />新客</span>
        <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-amber-500" />老客</span>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   23. 分段进度卡（多段堆叠环）
   ═════════════════════════════════════════════ */
function CardSegmented() {
  const segs = [
    { l: "已完成", v: 62, c: "#10b981" },
    { l: "进行中", v: 23, c: "#3b82f6" },
    { l: "待开始", v: 11, c: "#f59e0b" },
    { l: "已阻塞", v: 4, c: "#ef4444" },
  ]
  const R = 32
  const C = 2 * Math.PI * R
  let acc = 0
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs text-muted-foreground">本季度任务分布</p>
      <div className="mt-2 flex items-center gap-4">
        <svg viewBox="0 0 80 80" className="size-20 shrink-0 -rotate-90">
          <circle cx="40" cy="40" r={R} fill="none" stroke="currentColor" strokeWidth="9" className="text-muted/30" />
          {segs.map((s) => {
            const len = (s.v / 100) * C
            const el = (
              <circle
                key={s.l}
                cx="40"
                cy="40"
                r={R}
                fill="none"
                stroke={s.c}
                strokeWidth="9"
                strokeDasharray={`${len - 2} ${C - len + 2}`}
                strokeDashoffset={-acc}
                strokeLinecap="round"
              />
            )
            acc += len
            return el
          })}
        </svg>
        <div className="min-w-0 flex-1 space-y-1">
          {segs.map((s) => (
            <div key={s.l} className="flex items-center gap-1.5 text-[11px]">
              <span className="size-1.5 shrink-0 rounded-full" style={{ background: s.c }} />
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{s.l}</span>
              <span className="shrink-0 tabular-nums font-medium">{s.v}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════
   24. 迷你仪表盘卡（三指标 + 弧线）
   ═════════════════════════════════════════════ */
function CardGauges() {
  const gauges = [
    { l: "响应", v: 82, c: "#22d3ee", u: "ms" },
    { l: "可用", v: 99, c: "#34d399", u: "%" },
    { l: "错误", v: 12, c: "#f472b6", u: "次" },
  ]
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs text-muted-foreground">服务指标</p>
      <div className="mt-2 flex items-center justify-around">
        {gauges.map((g) => {
          const R = 22
          const C = Math.PI * R // 半圆
          const len = (g.v / 100) * C
          return (
            <div key={g.l} className="flex flex-col items-center">
              <svg viewBox="0 0 56 32" className="w-14">
                <path
                  d={`M 6 28 A ${R} ${R} 0 0 1 50 28`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="text-muted/30"
                />
                <path
                  d={`M 6 28 A ${R} ${R} 0 0 1 50 28`}
                  fill="none"
                  stroke={g.c}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={`${len} ${C}`}
                />
              </svg>
              <p className="font-mono text-sm font-semibold tabular-nums">{g.v}<span className="text-[10px] font-normal text-muted-foreground">{g.u}</span></p>
              <p className="text-[10px] text-muted-foreground">{g.l}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function KpiPage() {
  return (
    <GalleryPage
      id="kpi"
      kicker="可视化"
      title="KPI 卡片"
      note="15 种视觉语言各不相同的指标卡：Sparkline、玻璃拟态、环形进度、RAG 状态、目标达成、迷你柱状、对比、多指标、超大数字、渐变强调、图标紧凑、实时跳动、热度色阶、双环、大屏霓虹。全部纯 SVG/CSS，零依赖。"
    >
      <PreviewCard title="Sparkline 卡" source="折线 + 面积渐变 + 变化徽章" align="start">
        <CardSparkline />
      </PreviewCard>

      <PreviewCard title="玻璃拟态卡" source="backdrop-blur + 光晕" align="start">
        <div className="rounded-xl bg-gradient-to-br from-slate-900 to-indigo-950 p-3">
          <CardGlass />
        </div>
      </PreviewCard>

      <PreviewCard title="环形进度卡" source="SVG stroke-dasharray" align="start">
        <CardRing />
      </PreviewCard>

      <PreviewCard title="RAG 状态卡" source="红黄绿指示灯 + 进度条" align="start">
        <CardRAG />
      </PreviewCard>

      <PreviewCard title="目标达成卡" source="渐变进度条" align="start">
        <CardTarget />
      </PreviewCard>

      <PreviewCard title="迷你柱状卡" source="12 根竖条" align="start">
        <CardBars />
      </PreviewCard>

      <PreviewCard title="对比卡" source="本期 vs 上期" align="start">
        <CardCompare />
      </PreviewCard>

      <PreviewCard title="多指标卡" source="一卡三值" align="start">
        <CardMulti />
      </PreviewCard>

      <PreviewCard title="超大数字卡" source="极简排版" align="start">
        <CardMinimal />
      </PreviewCard>

      <PreviewCard title="渐变强调卡" source="渐变底 + 装饰圆" align="start">
        <CardGradient />
      </PreviewCard>

      <PreviewCard title="图标紧凑卡" source="水平布局" align="start">
        <CardIcon />
      </PreviewCard>

      <PreviewCard title="实时跳动卡" source="1.2s 刷新 + ping 动画" align="start">
        <CardLive />
      </PreviewCard>

      <PreviewCard title="热度色阶卡" source="35 格 5 周" align="start">
        <CardHeat />
      </PreviewCard>

      <PreviewCard title="双环卡" source="两个圆环并排" align="start">
        <CardDoubleRing />
      </PreviewCard>

      <PreviewCard title="大屏霓虹卡" source="深底 + 文字辉光" align="start">
        <CardScreen />
      </PreviewCard>
      <PreviewCard title="数字滚动卡" source="CountUp 滚进视口从 0 到目标值" align="start">
        <CardCountUp />
      </PreviewCard>

      <PreviewCard title="3D 透视卡" source="悬停绕 X 轴翻转 18°" align="start">
        <Card3D />
      </PreviewCard>

      <PreviewCard title="悬挂工牌卡" source="吊绳 + 悬停摆动" align="start">
        <CardBadge />
      </PreviewCard>

      <PreviewCard title="光斑跟随卡" source="径向渐变跟鼠标" align="start">
        <CardGradientFollow />
      </PreviewCard>

      <PreviewCard title="终端卡" source="等宽 + 扫描线 + 实时跳动" align="start">
        <CardTerminal />
      </PreviewCard>

      <PreviewCard title="状态矩阵卡" source="9 宫格健康度，三色分级" align="start">
        <CardMatrix />
      </PreviewCard>

      <PreviewCard title="趋势分叉卡" source="双线对比 + 端点标记" align="start">
        <CardFork />
      </PreviewCard>

      <PreviewCard title="分段进度卡" source="多段堆叠环 + 图例" align="start">
        <CardSegmented />
      </PreviewCard>

      <PreviewCard title="迷你仪表盘卡" source="三个半圆弧线并排" align="start">
        <CardGauges />
      </PreviewCard>
      <PreviewCard group="大胆配色 · 深色霓虹" title="霓虹大数字" source="52px 数字 + 文字辉光 + 逐根生长的柱" align="start" lockedDark>
        <div className="w-full"><BoldNeonHero tone="magenta" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="渐变数字卡" source="渐变文字 + 分段占比条" align="start" lockedDark>
        <div className="w-full"><BoldGradientNumber tone="emerald" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="进度光环卡" source="大环 + drop-shadow 辉光 + 明细" align="start" lockedDark>
        <div className="w-full"><BoldRingHero tone="ember" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="扫描线卡" source="CRT 质感 + 移动扫描带" align="start" lockedDark>
        <div className="w-full"><BoldScanline tone="midnight" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="分屏对比卡" source="左右两半 + 底部比例条" align="start" lockedDark>
        <div className="w-full"><BoldSplit tone="magenta" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="堆叠占比卡" source="40px 百分比 + 三段堆叠" align="start" lockedDark>
        <div className="w-full"><BoldStacked tone="emerald" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="环形阵列卡" source="四小环并排，各带辉光" align="start" lockedDark>
        <div className="w-full"><BoldRings tone="ember" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="温度计卡" source="竖直液柱 + 渐变 + 发光" align="start" lockedDark>
        <div className="w-full"><BoldThermo tone="midnight" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="漏斗卡" source="四级递进，宽度即转化" align="start" lockedDark>
        <div className="w-full"><BoldFunnel tone="magenta" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="迷你雷达卡" source="六轴雷达 + 右侧数值" align="start" lockedDark>
        <div className="w-full"><BoldRadar tone="emerald" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="Bento 组合卡" source="3 列网格，大格 + 小格 + 长条" align="start" lockedDark>
        <div className="w-full"><BoldBento tone="ember" /></div>
      </PreviewCard>

      <PreviewCard group="大胆配色 · 深色霓虹" title="脉冲卡" source="呼吸光晕 + 30 天状态条" align="start" lockedDark>
        <div className="w-full"><BoldPulse tone="midnight" /></div>
      </PreviewCard>
    </GalleryPage>
  )
}
