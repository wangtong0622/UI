import { useEffect, useRef, useState, useMemo } from "react"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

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
          <span className="rounded-sm border border-cyan-500/30 px-1 py-0.5 font-mono text-[9px] text-cyan-400/70">LIVE</span>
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
    </GalleryPage>
  )
}
