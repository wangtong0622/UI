import { useEffect, useMemo, useState } from "react"
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar,
} from "recharts"
import { PreviewCard, GalleryPage } from "@/gallery/frame"
import {
  DashHeader,
  DashBento,
  DashLogStream,
  DashHeatMatrix,
  DashRanking,
  DashTopology,
  DashCompare,
  DashAlerts,
  DashFlipGroup,
  DashProgressGrid,
  DashTimeline,
  DashFullScreen,
} from "@/gallery/dashboard-bold"

// ── 1. 大屏 KPI 卡
function KpiCard({ label, value, unit, delta, spark }: { label: string; value: string; unit?: string; delta: number; spark: number[] }) {
  const up = delta >= 0
  return (
    <div className="rounded-xl border border-cyan-500/25 bg-slate-950 p-4">
      <p className="text-[11px] uppercase tracking-[0.18em] text-cyan-400/70">{label}</p>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="font-mono text-3xl font-semibold tabular-nums text-cyan-50">{value}</span>
        {unit && <span className="text-xs text-cyan-400/60">{unit}</span>}
      </div>
      <div className="mt-1 flex items-center gap-2">
        <span className={`text-xs tabular-nums ${up ? "text-emerald-400" : "text-rose-400"}`}>
          {up ? "▲" : "▼"} {Math.abs(delta)}%
        </span>
        <svg viewBox="0 0 80 18" className="h-4 w-20">
          <polyline
            points={spark.map((v, i) => `${(i / (spark.length - 1)) * 80},${18 - v * 14}`).join(" ")}
            fill="none" stroke={up ? "#34d399" : "#fb7185"} strokeWidth="1.4"
          />
        </svg>
      </div>
    </div>
  )
}

const kpis = [
  { label: "今日请求", value: "128,402", delta: 12.4, spark: [0.3, 0.5, 0.42, 0.66, 0.58, 0.82, 0.75, 0.95] },
  { label: "平均延迟", value: "42", unit: "ms", delta: -8.2, spark: [0.9, 0.82, 0.78, 0.7, 0.62, 0.55, 0.48, 0.42] },
  { label: "错误率", value: "0.31", unit: "%", delta: -2.7, spark: [0.5, 0.42, 0.38, 0.3, 0.34, 0.26, 0.2, 0.18] },
  { label: "在线用户", value: "3,204", delta: 5.1, spark: [0.4, 0.48, 0.52, 0.6, 0.64, 0.7, 0.78, 0.84] },
]

// ── 2. 环形进度仪表盘
function Gauge({ value, label, color }: { value: number; label: string; color: string }) {
  const r = 44
  const circ = 2 * Math.PI * r
  const dash = (value / 100) * circ
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 120 120" className="h-32 w-32">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(148,163,184,.18)" strokeWidth="8" />
        <circle
          cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 60 60)"
        />
        <text x="60" y="58" textAnchor="middle" className="fill-slate-100 font-mono text-lg font-semibold" style={{ fontSize: 20 }}>{value}</text>
        <text x="60" y="76" textAnchor="middle" className="fill-slate-500" style={{ fontSize: 10 }}>%</text>
      </svg>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  )
}

// ── 3. 数字翻牌
function FlipCounter({ target, label }: { target: number; label: string }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1200)
      setN(Math.floor(target * p))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return (
    <div className="rounded-lg border border-slate-700/60 bg-slate-950 p-4 text-center">
      <p className="font-mono text-4xl font-bold tabular-nums text-amber-300">{n.toLocaleString()}</p>
      <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">{label}</p>
    </div>
  )
}

// ── 4. 实时日志流
const logLines = [
  "GET /api/orders 200 42ms",
  "POST /api/checkout 201 118ms",
  "GET /api/users?page=3 200 36ms",
  "WARN cache miss key=session:8842",
  "GET /api/health 200 8ms",
  "ERROR timeout upstream=payment 3000ms",
  "GET /api/stats 200 64ms",
  "POST /api/webhook 202 21ms",
]

function LogStream() {
  const [rows, setRows] = useState<string[]>(logLines.slice(0, 4))
  useEffect(() => {
    let i = 4
    const id = window.setInterval(() => {
      setRows((cur) => [...cur.slice(-5), logLines[i % logLines.length]])
      i++
    }, 1400)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="h-48 overflow-hidden rounded-lg border border-emerald-500/25 bg-black p-3 font-mono text-[11px] leading-relaxed">
      {rows.map((line, i) => (
        <p key={`${line}-${i}`} className={line.startsWith("ERROR") ? "text-rose-400" : line.startsWith("WARN") ? "text-amber-300" : "text-emerald-400/80"}>
          <span className="text-slate-600">›</span> {line}
        </p>
      ))}
      <span className="inline-block h-3 w-1.5 animate-pulse bg-emerald-400" />
    </div>
  )
}

// ── 5. 排行榜
const ranking = [
  { name: "支付超时", value: 86, color: "#f43f5e" },
  { name: "验证码变慢", value: 64, color: "#fb923c" },
  { name: "索引延迟", value: 41, color: "#fbbf24" },
  { name: "库存同步失败", value: 28, color: "#22d3ee" },
  { name: "订单重复", value: 15, color: "#818cf8" },
]

function Ranking() {
  return (
    <div className="grid gap-2">
      {ranking.map((r, i) => (
        <div key={r.name} className="flex items-center gap-3">
          <span className="w-4 font-mono text-xs text-slate-500">{i + 1}</span>
          <span className="w-28 truncate text-xs text-slate-300">{r.name}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full" style={{ width: `${r.value}%`, background: r.color }} />
          </div>
          <span className="w-8 text-right font-mono text-xs tabular-nums text-slate-400">{r.value}</span>
        </div>
      ))}
    </div>
  )
}

// ── 6. 热力日历
function HeatmapCalendar() {
  const cells = useMemo(() => Array.from({ length: 7 * 12 }, () => Math.random()), [])
  return (
    <div className="grid grid-cols-12 gap-1">
      {cells.map((v, i) => (
        <div
          key={i}
          className="aspect-square rounded-sm"
          style={{ background: `rgba(34,211,238,${0.08 + v * 0.72})` }}
          title={`${Math.round(v * 100)}%`}
        />
      ))}
    </div>
  )
}

// ── 7. 趋势折线
const trendData = Array.from({ length: 24 }, (_, i) => ({
  h: `${i}:00`,
  a: 120 + Math.round(Math.sin(i / 3) * 40) + i * 4,
  b: 80 + Math.round(Math.cos(i / 4) * 30) + i * 2,
}))

// ── 8. 构成条
const composition = [
  { name: "直接访问", value: 42, color: "#22d3ee" },
  { name: "搜索引擎", value: 28, color: "#818cf8" },
  { name: "社交媒体", value: 18, color: "#f472b6" },
  { name: "广告投放", value: 12, color: "#fbbf24" },
]

function CompositionBar() {
  return (
    <div>
      <div className="flex h-6 overflow-hidden rounded-md">
        {composition.map((c) => (
          <div key={c.name} style={{ width: `${c.value}%`, background: c.color }} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {composition.map((c) => (
          <div key={c.name} className="flex items-center gap-2 text-xs text-slate-400">
            <span className="size-2 rounded-sm" style={{ background: c.color }} />
            {c.name} <span className="ml-auto font-mono tabular-nums text-slate-300">{c.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 9. 雷达图（用 RadialBar 模拟）
const radialData = [
  { name: "性能", value: 82, fill: "#22d3ee" },
  { name: "可用性", value: 94, fill: "#34d399" },
  { name: "安全", value: 71, fill: "#818cf8" },
  { name: "成本", value: 58, fill: "#fbbf24" },
]

export function DashboardPage() {
  return (
    <GalleryPage
      id="dashboard"
      kicker="可视化"
      title="大屏与可视化"
      note="数据大屏组件：KPI 卡、环形仪表、数字翻牌、实时日志、排行榜、热力日历、趋势折线、构成条、雷达图。深底霓虹色，适合监控大屏。"
    >
      <PreviewCard title="KPI 指标卡" source="大屏 · 深底霓虹" align="start">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
        </div>
      </PreviewCard>

      <PreviewCard title="环形仪表盘" source="SVG stroke-dasharray" align="start">
        <div className="flex flex-wrap justify-around gap-4">
          <Gauge value={82} label="CPU" color="#22d3ee" />
          <Gauge value={64} label="内存" color="#818cf8" />
          <Gauge value={41} label="磁盘" color="#fbbf24" />
          <Gauge value={93} label="网络" color="#34d399" />
        </div>
      </PreviewCard>

      <PreviewCard title="数字翻牌" source="requestAnimationFrame 计数" align="start">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <FlipCounter target={128402} label="请求" />
          <FlipCounter target={3204} label="在线" />
          <FlipCounter target={42} label="延迟 ms" />
          <FlipCounter target={99} label="可用性 %" />
        </div>
      </PreviewCard>

      <PreviewCard title="实时日志流" source="自动滚动 + 级别着色" align="start">
        <LogStream />
      </PreviewCard>

      <PreviewCard title="排行榜" source="带进度条" align="start">
        <Ranking />
      </PreviewCard>

      <PreviewCard title="热力日历" source="12 × 7 网格" align="start">
        <HeatmapCalendar />
      </PreviewCard>

      <PreviewCard title="趋势折线" source="Recharts · 双系列 24h" previewClassName="h-64 p-0">
        <div className="h-64 w-full p-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="h" stroke="#64748b" fontSize={10} tickLine={false} interval={3} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} width={30} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", fontSize: 11 }} />
              <Line type="monotone" dataKey="a" stroke="#22d3ee" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="b" stroke="#818cf8" strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </PreviewCard>

      <PreviewCard title="面积趋势" source="Recharts · AreaChart" previewClassName="h-64 p-0">
        <div className="h-64 w-full p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="areaC" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="h" stroke="#64748b" fontSize={10} tickLine={false} interval={3} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} width={30} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", fontSize: 11 }} />
              <Area type="monotone" dataKey="a" stroke="#22d3ee" fill="url(#areaC)" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </PreviewCard>

      <PreviewCard title="柱状对比" source="Recharts · BarChart" previewClassName="h-60 p-0">
        <div className="h-60 w-full p-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trendData.slice(0, 12)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="h" stroke="#64748b" fontSize={10} tickLine={false} interval={1} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} width={30} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", fontSize: 11 }} />
              <Bar dataKey="a" fill="#22d3ee" radius={[3, 3, 0, 0]} />
              <Bar dataKey="b" fill="#818cf8" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </PreviewCard>

      <PreviewCard title="雷达能力图" source="Recharts · RadialBar" previewClassName="h-56 p-0">
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart data={radialData} innerRadius="20%" outerRadius="90%" startAngle={90} endAngle={-270}>
              <RadialBar dataKey="value" background={{ fill: "#1e293b" }} cornerRadius={4} />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </PreviewCard>

      <PreviewCard title="构成条形图" source="纯 CSS 堆叠" align="start">
        <CompositionBar />
      </PreviewCard>

      <PreviewCard title="综合看板" source="KPI + 图表组合" align="start">
        <div className="grid gap-3 rounded-xl border border-slate-700/50 bg-slate-950 p-4 lg:grid-cols-[1fr_260px]">
          <div className="grid gap-2">
            <div className="grid grid-cols-3 gap-2">
              {[
                { l: "QPS", v: "1,842", c: "text-cyan-300" },
                { l: "P99", v: "128ms", c: "text-amber-300" },
                { l: "错误", v: "0.4%", c: "text-rose-300" },
              ].map((k) => (
                <div key={k.l} className="rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-center">
                  <p className={`font-mono text-lg font-semibold tabular-nums ${k.c}`}>{k.v}</p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">{k.l}</p>
                </div>
              ))}
            </div>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <XAxis dataKey="h" hide />
                  <YAxis hide />
                  <Line type="monotone" dataKey="a" stroke="#22d3ee" strokeWidth={1.4} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid gap-2">
            <Ranking />
          </div>
        </div>
      </PreviewCard>
      <PreviewCard group="深色大屏 · 大胆配色" title="大屏头部" source="标题 + 实时时钟 + 服务状态灯" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashHeader tone="midnight" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="Bento 大屏" source="4×3 非对称网格，主图占 2×2" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashBento tone="magenta" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="实时日志流" source="每 1.4s 推一条，自动下滑" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashLogStream tone="emerald" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="活动热力矩阵" source="7×20 网格，140 天" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashHeatMatrix tone="ember" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="区域排行榜" source="名次徽章 + 进度条 + 环比" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashRanking tone="midnight" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="服务拓扑图" source="节点呼吸 + 连线流动" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashTopology tone="emerald" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="双列对比" source="本期实条 + 上期淡条" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashCompare tone="magenta" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="告警流" source="P1/P2/P3 三级 + 左侧色条" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashAlerts tone="ember" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="数字翻牌组" source="四个指标并排 + 涨跌色" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashFlipGroup tone="midnight" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="任务进度矩阵" source="9 格任务 + 细进度条" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashProgressGrid tone="emerald" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="事件时间轴" source="垂直时间线 + 彩色节点" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashTimeline tone="magenta" /></div>
      </PreviewCard>

      <PreviewCard group="深色大屏 · 大胆配色" title="整屏大屏模拟" source="三列完整布局 + 实时波形" align="start" previewClassName="p-0" lockedDark>
        <div className="w-full"><DashFullScreen tone="midnight" /></div>
      </PreviewCard>
    </GalleryPage>
  )
}
