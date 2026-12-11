"use client"

/**
 * 大屏专用组件。
 *
 * 大屏和普通仪表盘不一样：观看距离远、信息密度高、通常 24h 挂着。
 * 所以这里一律深底 + 高对比 + 大字号，网格和发光是必要的——
 * 远看时细线和小字根本看不见。
 *
 * 配色沿用 kpi-bold 的四套深色主题。
 */

import { useEffect, useMemo, useRef, useState } from "react"
import { TONES, type ToneName } from "@/gallery/kpi-bold"

/* ───────── 通用：网格背景 ───────── */
function GridBg({ color }: { color: string }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }}
    />
  )
}

function Panel({
  tone,
  children,
  className = "",
  grid = true,
}: {
  tone: ToneName
  children: React.ReactNode
  className?: string
  grid?: boolean
}) {
  const t = TONES[tone]
  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${className}`}
      style={{ background: t.bg, borderColor: t.border, color: t.text }}
    >
      {grid && <GridBg color={t.accent} />}
      <div className="relative h-full">{children}</div>
    </div>
  )
}

/* ══════════════════════════════════════════
   1. 大屏头部：标题 + 时间 + 状态灯
   ══════════════════════════════════════════ */
export function DashHeader({ tone = "midnight" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  const hh = String(now.getHours()).padStart(2, "0")
  const mm = String(now.getMinutes()).padStart(2, "0")
  const ss = String(now.getSeconds()).padStart(2, "0")
  return (
    <Panel tone={tone} className="p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="flex size-9 items-center justify-center rounded-lg border"
            style={{ borderColor: `${t.accent}55`, background: `${t.accent}18` }}
          >
            <span className="font-mono text-sm font-bold" style={{ color: t.accent }}>
              OS
            </span>
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-wide">运营监控大屏</h2>
            <p className="text-[10px]" style={{ color: t.muted }}>
              Operations Command Center · v2.4
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            {["API", "DB", "CDN"].map((s) => (
              <span key={s} className="flex items-center gap-1 text-[10px]" style={{ color: t.muted }}>
                <i className="size-1.5 animate-pulse rounded-full" style={{ background: t.accent }} />
                {s}
              </span>
            ))}
          </div>
          <p className="font-mono text-xl font-bold tabular-nums" style={{ color: t.text }}>
            {hh}:{mm}
            <span className="text-xs" style={{ color: t.muted }}>
              :{ss}
            </span>
          </p>
        </div>
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   2. Bento 大屏布局：非对称网格
   ══════════════════════════════════════════ */
export function DashBento({ tone = "magenta" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const bars = [42, 58, 51, 70, 64, 82, 76, 91, 85, 96, 88, 99]
  return (
    <Panel tone={tone} className="p-3">
      <div className="grid grid-cols-4 grid-rows-3 gap-2" style={{ height: 300 }}>
        {/* 主图 2x2 */}
        <div className="col-span-2 row-span-2 rounded-lg p-3" style={{ background: t.surface }}>
          <div className="flex items-baseline justify-between">
            <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: t.muted }}>
              GMV Trend
            </p>
            <span className="font-mono text-[10px]" style={{ color: t.accent }}>
              +24.8%
            </span>
          </div>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums" style={{ color: t.text }}>
            ¥28.4M
          </p>
          <div className="mt-3 flex h-20 items-end gap-0.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{ height: `${h}%`, background: i > 8 ? t.accent : `${t.accent}55` }}
              />
            ))}
          </div>
        </div>
        {/* 右上两个 */}
        <div className="rounded-lg p-2.5" style={{ background: t.surface }}>
          <p className="text-[10px]" style={{ color: t.muted }}>订单量</p>
          <p className="font-mono text-xl font-bold tabular-nums" style={{ color: t.accent }}>8,420</p>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: t.surface }}>
          <p className="text-[10px]" style={{ color: t.muted }}>客单价</p>
          <p className="font-mono text-xl font-bold tabular-nums" style={{ color: t.text }}>¥337</p>
        </div>
        {/* 中间一行 */}
        <div className="col-span-2 rounded-lg p-2.5" style={{ background: t.surface }}>
          <p className="text-[10px]" style={{ color: t.muted }}>城市分布</p>
          <div className="mt-1.5 space-y-1">
            {[["上海", 82], ["北京", 71], ["深圳", 64], ["杭州", 48]].map(([c, v]) => (
              <div key={String(c)} className="flex items-center gap-1.5">
                <span className="w-8 text-[10px]" style={{ color: t.muted }}>{c}</span>
                <div className="h-1 flex-1 rounded-full" style={{ background: `${t.text}10` }}>
                  <div className="h-full rounded-full" style={{ width: `${v}%`, background: t.accent }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* 底部三格 */}
        <div className="rounded-lg p-2.5" style={{ background: t.surface }}>
          <p className="text-[10px]" style={{ color: t.muted }}>转化</p>
          <p className="font-mono text-base font-bold" style={{ color: t.accent }}>4.1%</p>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: t.surface }}>
          <p className="text-[10px]" style={{ color: t.muted }}>退款</p>
          <p className="font-mono text-base font-bold" style={{ color: t.text }}>0.8%</p>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: `${t.accent}18` }}>
          <p className="text-[10px]" style={{ color: t.accent }}>预警</p>
          <p className="font-mono text-base font-bold" style={{ color: t.accent }}>2</p>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: t.surface }}>
          <p className="text-[10px]" style={{ color: t.muted }}>在线</p>
          <p className="font-mono text-base font-bold" style={{ color: t.text }}>1.2k</p>
        </div>
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   3. 实时日志流（自动滚动）
   ══════════════════════════════════════════ */
export function DashLogStream({ tone = "emerald" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const [rows, setRows] = useState<Array<{ id: number; t: string; lvl: string; msg: string }>>([])
  const idRef = useRef(0)
  useEffect(() => {
    const msgs = [
      ["INFO", "GET /api/orders 200 · 12ms"],
      ["INFO", "cache hit ratio 94.2%"],
      ["WARN", "p95 latency 480ms > 300ms"],
      ["INFO", "worker-3 heartbeat ok"],
      ["ERROR", "payment gateway timeout"],
      ["INFO", "sync inventory 1,204 rows"],
      ["INFO", "GET /api/users 200 · 8ms"],
      ["WARN", "queue depth 1,840"],
    ]
    const push = () => {
      const now = new Date()
      const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`
      const m = msgs[Math.floor(Math.random() * msgs.length)]
      setRows((prev) => [{ id: idRef.current++, t: ts, lvl: m[0], msg: m[1] }, ...prev].slice(0, 9))
    }
    for (let i = 0; i < 6; i++) push()
    const id = window.setInterval(push, 1400)
    return () => window.clearInterval(id)
  }, [])
  const toneOf = (l: string) => (l === "ERROR" ? "#F87171" : l === "WARN" ? "#FBBF24" : t.accent)
  return (
    <Panel tone={tone} className="p-3" grid={false}>
      <div className="flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
          Live Log
        </p>
        <span className="flex items-center gap-1 text-[10px]" style={{ color: t.accent }}>
          <i className="size-1 animate-pulse rounded-full" style={{ background: t.accent }} />
          streaming
        </span>
      </div>
      <div className="mt-2 space-y-0.5 font-mono text-[10px]">
        {rows.map((r) => (
          <div key={r.id} className="flex gap-2" style={{ animation: "fade-slide 240ms ease-out" }}>
            <span className="shrink-0" style={{ color: t.muted }}>{r.t}</span>
            <span className="w-9 shrink-0 font-semibold" style={{ color: toneOf(r.lvl) }}>{r.lvl}</span>
            <span className="min-w-0 truncate" style={{ color: `${t.text}cc` }}>{r.msg}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   4. 区域热力矩阵（类似 GitHub 贡献图）
   ══════════════════════════════════════════ */
export function DashHeatMatrix({ tone = "ember" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const cells = useMemo(
    () => Array.from({ length: 7 * 20 }, (_, i) => Math.abs(Math.sin(i * 0.4)) * Math.abs(Math.cos(i * 0.17))),
    []
  )
  const shade = (v: number) => {
    const a = Math.round(20 + v * 200).toString(16).padStart(2, "0")
    return `${t.accent}${a}`
  }
  return (
    <Panel tone={tone} className="p-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
          Activity Heatmap
        </p>
        <div className="flex items-center gap-1 text-[10px]" style={{ color: t.muted }}>
          低
          {[0.15, 0.4, 0.65, 0.9].map((v) => (
            <i key={v} className="size-1.5 rounded-sm" style={{ background: shade(v) }} />
          ))}
          高
        </div>
      </div>
      <div className="mt-2 flex gap-[2px]" style={{ display: "grid", gridTemplateColumns: "repeat(20, 1fr)" }}>
        {cells.map((v, i) => (
          <div key={i} className="aspect-square rounded-[1px]" style={{ background: shade(v) }} />
        ))}
      </div>
      <p className="mt-2 text-[10px]" style={{ color: t.muted }}>
        7 行 × 20 列 · 最近 140 天
      </p>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   5. 排行榜（带名次徽章）
   ══════════════════════════════════════════ */
export function DashRanking({ tone = "midnight" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const rows = [
    { n: "华东战区", v: 8420, d: 12.4 },
    { n: "华南战区", v: 7180, d: 8.2 },
    { n: "华北战区", v: 6240, d: -2.1 },
    { n: "西南战区", v: 5120, d: 5.7 },
    { n: "东北战区", v: 3980, d: -4.3 },
  ]
  const max = Math.max(...rows.map((r) => r.v))
  return (
    <Panel tone={tone} className="p-3">
      <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
        Regional Ranking
      </p>
      <div className="mt-2 space-y-1.5">
        {rows.map((r, i) => (
          <div key={r.n} className="flex items-center gap-2">
            <span
              className="flex size-4 shrink-0 items-center justify-center rounded text-[10px] font-bold"
              style={{
                background: i < 3 ? t.accent : `${t.text}12`,
                color: i < 3 ? t.bg : t.muted,
              }}
            >
              {i + 1}
            </span>
            <span className="w-16 shrink-0 truncate text-[10px]" style={{ color: t.text }}>
              {r.n}
            </span>
            <div className="h-1.5 flex-1 rounded-full" style={{ background: `${t.text}0d` }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${(r.v / max) * 100}%`, background: i === 0 ? t.accent : `${t.accent}77` }}
              />
            </div>
            <span className="w-10 shrink-0 text-right font-mono text-[10px] tabular-nums" style={{ color: t.text }}>
              {r.v.toLocaleString()}
            </span>
            <span
              className="w-9 shrink-0 text-right text-[10px] tabular-nums"
              style={{ color: r.d >= 0 ? t.accent : "#F87171" }}
            >
              {r.d >= 0 ? "+" : ""}
              {r.d}%
            </span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   6. 服务拓扑（节点 + 连线）
   ══════════════════════════════════════════ */
export function DashTopology({ tone = "emerald" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const nodes = [
    { id: "gw", x: 20, y: 50, l: "网关", s: 1 },
    { id: "auth", x: 50, y: 20, l: "鉴权", s: 1 },
    { id: "api", x: 50, y: 50, l: "API", s: 1 },
    { id: "db", x: 80, y: 30, l: "DB", s: 0 },
    { id: "cache", x: 80, y: 70, l: "缓存", s: 1 },
    { id: "queue", x: 50, y: 80, l: "队列", s: 0 },
  ]
  const edges = [
    ["gw", "auth"],
    ["gw", "api"],
    ["api", "db"],
    ["api", "cache"],
    ["api", "queue"],
    ["auth", "db"],
  ]
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  return (
    <Panel tone={tone} className="p-3">
      <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
        Service Topology
      </p>
      <svg viewBox="0 0 100 100" className="mt-2 w-full" style={{ height: 170 }}>
        {edges.map(([a, b]) => {
          const na = byId[a]
          const nb = byId[b]
          return (
            <line
              key={`${a}-${b}`}
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              stroke={`${t.accent}44`}
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-7" dur="1.2s" repeatCount="indefinite" />
            </line>
          )
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="5" fill={n.s ? t.accent : "#F87171"} opacity="0.22">
              <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx={n.x} cy={n.y} r="2.6" fill={n.s ? t.accent : "#F87171"} />
            <text x={n.x} y={n.y + 9} textAnchor="middle" fontSize="4" fill={t.muted}>
              {n.l}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex items-center gap-3 text-[10px]" style={{ color: t.muted }}>
        <span className="flex items-center gap-1">
          <i className="size-1.5 rounded-full" style={{ background: t.accent }} />正常
        </span>
        <span className="flex items-center gap-1">
          <i className="size-1.5 rounded-full bg-red-400" />异常
        </span>
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   7. 双列对比条（本期 vs 上期）
   ══════════════════════════════════════════ */
export function DashCompare({ tone = "magenta" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const rows = [
    { l: "访问", a: 12480, b: 10820 },
    { l: "注册", a: 3820, b: 3240 },
    { l: "下单", a: 1640, b: 1480 },
    { l: "支付", a: 512, b: 580 },
  ]
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b]))
  return (
    <Panel tone={tone} className="p-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
          Period Compare
        </p>
        <div className="flex gap-2 text-[10px]">
          <span className="flex items-center gap-1" style={{ color: t.accent }}>
            <i className="size-1.5 rounded-full" style={{ background: t.accent }} />本期
          </span>
          <span className="flex items-center gap-1" style={{ color: t.muted }}>
            <i className="size-1.5 rounded-full" style={{ background: `${t.muted}66` }} />上期
          </span>
        </div>
      </div>
      <div className="mt-2 space-y-2">
        {rows.map((r) => (
          <div key={r.l}>
            <div className="flex items-center justify-between text-[10px]">
              <span style={{ color: t.muted }}>{r.l}</span>
              <span className="font-mono tabular-nums" style={{ color: t.text }}>
                {r.a.toLocaleString()}
              </span>
            </div>
            <div className="mt-0.5 space-y-0.5">
              <div className="h-1.5 rounded-full" style={{ background: `${t.text}0d` }}>
                <div className="h-full rounded-full" style={{ width: `${(r.a / max) * 100}%`, background: t.accent }} />
              </div>
              <div className="h-1 rounded-full" style={{ background: `${t.text}0d` }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(r.b / max) * 100}%`, background: `${t.muted}66` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   8. 告警流（带等级色）
   ══════════════════════════════════════════ */
export function DashAlerts({ tone = "ember" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const items = [
    { lvl: "P1", msg: "支付网关超时率 4.2%", t: "2 分钟前", c: "#F87171" },
    { lvl: "P2", msg: "华东区 3 台实例 CPU > 90%", t: "8 分钟前", c: "#FBBF24" },
    { lvl: "P3", msg: "CDN 缓存命中率下降至 88%", t: "23 分钟前", c: "#60A5FA" },
    { lvl: "P2", msg: "消息队列堆积 1,840 条", t: "41 分钟前", c: "#FBBF24" },
    { lvl: "P3", msg: "日志采集延迟 12s", t: "1 小时前", c: "#60A5FA" },
  ]
  return (
    <Panel tone={tone} className="p-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
          Active Alerts
        </p>
        <span className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold" style={{ background: "#F8717122", color: "#F87171" }}>
          5 待处理
        </span>
      </div>
      <div className="mt-2 space-y-1">
        {items.map((it, i) => (
          <div
            key={i}
            className="flex items-start gap-2 rounded-md px-2 py-1.5"
            style={{ background: `${it.c}0f`, borderLeft: `2px solid ${it.c}` }}
          >
            <span className="shrink-0 font-mono text-[10px] font-bold" style={{ color: it.c }}>
              {it.lvl}
            </span>
            <span className="min-w-0 flex-1 text-[10px]" style={{ color: t.text }}>
              {it.msg}
            </span>
            <span className="shrink-0 text-[10px]" style={{ color: t.muted }}>
              {it.t}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   9. 数字翻牌组（多个指标）
   ══════════════════════════════════════════ */
export function DashFlipGroup({ tone = "midnight" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const items = [
    { l: "今日 GMV", v: 284730, pre: "¥", d: 12.4 },
    { l: "新增用户", v: 1284, pre: "", d: 8.2 },
    { l: "订单数", v: 8420, pre: "", d: -2.1 },
    { l: "退款额", v: 12480, pre: "¥", d: -18.4 },
  ]
  return (
    <Panel tone={tone} className="p-3">
      <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
        Today Summary
      </p>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {items.map((it) => (
          <div key={it.l} className="rounded-lg px-2 py-2.5" style={{ background: t.surface }}>
            <p className="text-[10px]" style={{ color: t.muted }}>{it.l}</p>
            <p className="mt-1 font-mono text-lg font-bold leading-none tabular-nums" style={{ color: t.text }}>
              <span className="text-[10px] font-normal" style={{ color: t.muted }}>{it.pre}</span>
              {it.v.toLocaleString("zh-CN")}
            </p>
            <p className="mt-1 text-[10px] tabular-nums" style={{ color: it.d >= 0 ? t.accent : "#F87171" }}>
              {it.d >= 0 ? "▲" : "▼"} {Math.abs(it.d)}%
            </p>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   10. 进度矩阵（任务网格）
   ══════════════════════════════════════════ */
export function DashProgressGrid({ tone = "emerald" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const tasks = [
    { n: "数据同步", p: 100 },
    { n: "索引导入", p: 82 },
    { n: "报表生成", p: 64 },
    { n: "缓存预热", p: 100 },
    { n: "模型训练", p: 38 },
    { n: "灰度发布", p: 91 },
    { n: "日志归档", p: 100 },
    { n: "指标聚合", p: 55 },
    { n: "告警规则", p: 12 },
  ]
  return (
    <Panel tone={tone} className="p-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
          Task Progress
        </p>
        <span className="text-[10px]" style={{ color: t.accent }}>
          3 / 9 完成
        </span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {tasks.map((tk) => (
          <div key={tk.n} className="rounded-md p-1.5" style={{ background: t.surface }}>
            <div className="flex items-center justify-between">
              <span className="truncate text-[10px]" style={{ color: t.text }}>{tk.n}</span>
              <span className="shrink-0 font-mono text-[10px] tabular-nums" style={{ color: tk.p === 100 ? t.accent : t.muted }}>
                {tk.p}
              </span>
            </div>
            <div className="mt-1 h-0.5 rounded-full" style={{ background: `${t.text}10` }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${tk.p}%`, background: tk.p === 100 ? t.accent : `${t.accent}88` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   11. 事件时间轴（垂直）
   ══════════════════════════════════════════ */
export function DashTimeline({ tone = "magenta" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const events = [
    { t: "09:12", h: "发布 v2.4.0", d: "灰度 10% · 无异常", c: t.accent },
    { t: "10:38", h: "扩容 3 台", d: "华东区 · 自动触发", c: t.accent },
    { t: "13:05", h: "支付超时", d: "P1 · 已恢复", c: "#F87171" },
    { t: "15:20", h: "配置变更", d: "限流阈值 800 → 1200", c: t.series[1] },
    { t: "17:45", h: "数据回补", d: "12 万条 · 完成", c: t.accent },
  ]
  return (
    <Panel tone={tone} className="p-3">
      <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: t.muted }}>
        Event Timeline
      </p>
      <div className="relative mt-2 pl-4">
        <div className="absolute left-[5px] top-1 bottom-1 w-px" style={{ background: `${t.text}14` }} />
        <div className="space-y-2">
          {events.map((e, i) => (
            <div key={i} className="relative">
              <div
                className="absolute -left-4 top-1 size-2 rounded-full border-2"
                style={{ borderColor: e.c, background: t.bg }}
              />
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[10px]" style={{ color: t.muted }}>{e.t}</span>
                <span className="text-[10px] font-medium" style={{ color: t.text }}>{e.h}</span>
              </div>
              <p className="text-[10px]" style={{ color: t.muted }}>{e.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

/* ══════════════════════════════════════════
   12. 全屏大屏模拟（完整布局）
   ══════════════════════════════════════════ */
export function DashFullScreen({ tone = "midnight" }: { tone?: ToneName }) {
  const t = TONES[tone]
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setTick((v) => v + 1), 1500)
    return () => window.clearInterval(id)
  }, [])
  const wave = Array.from({ length: 40 }, (_, i) => 50 + Math.sin((i + tick) * 0.4) * 30)
  return (
    <Panel tone={tone} className="p-2.5" grid={false}>
      <GridBg color={t.accent} />
      <div className="relative">
        {/* 顶栏 */}
        <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: `${t.text}12` }}>
          <div className="flex items-center gap-2">
            <span className="h-2 w-0.5 rounded-full" style={{ background: t.accent }} />
            <h3 className="text-[11px] font-semibold tracking-wider">智慧运营中心</h3>
          </div>
          <div className="flex items-center gap-3 text-[10px]" style={{ color: t.muted }}>
            <span>数据更新 {tick}s</span>
            <span className="flex items-center gap-1">
              <i className="size-1 animate-pulse rounded-full" style={{ background: t.accent }} />
              运行中
            </span>
          </div>
        </div>
        {/* 主体三列 */}
        <div className="mt-2 grid grid-cols-3 gap-2">
          {/* 左列 */}
          <div className="space-y-2">
            <div className="rounded-md p-2" style={{ background: t.surface }}>
              <p className="text-[10px]" style={{ color: t.muted }}>总营收</p>
              <p className="font-mono text-xl font-bold tabular-nums" style={{ color: t.accent }}>¥28.4M</p>
              <p className="text-[10px]" style={{ color: t.muted }}>▲ 24.8% 环比</p>
            </div>
            <div className="rounded-md p-2" style={{ background: t.surface }}>
              <p className="mb-1 text-[10px]" style={{ color: t.muted }}>渠道构成</p>
              {[["线上", 68], ["门店", 22], ["分销", 10]].map(([l, v], i) => (
                <div key={String(l)} className="flex items-center gap-1 text-[10px]">
                  <span className="w-7" style={{ color: t.muted }}>{l}</span>
                  <div className="h-0.5 flex-1 rounded-full" style={{ background: `${t.text}10` }}>
                    <div className="h-full rounded-full" style={{ width: `${v}%`, background: t.series[i] }} />
                  </div>
                  <span className="tabular-nums" style={{ color: t.text }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          {/* 中列：大波形 */}
          <div className="rounded-md p-2" style={{ background: t.surface }}>
            <p className="text-[10px]" style={{ color: t.muted }}>实时流量</p>
            <svg viewBox="0 0 100 40" className="mt-1 w-full" style={{ height: 82 }}>
              <defs>
                <linearGradient id={`fs-${tone}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={t.accent} stopOpacity="0.5" />
                  <stop offset="100%" stopColor={t.accent} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={`M 0 40 ${wave.map((v, i) => `L ${(i / (wave.length - 1)) * 100} ${40 - (v / 100) * 38}`).join(" ")} L 100 40 Z`}
                fill={`url(#fs-${tone})`}
              />
              <path
                d={`M 0 ${40 - (wave[0] / 100) * 38} ${wave.map((v, i) => `L ${(i / (wave.length - 1)) * 100} ${40 - (v / 100) * 38}`).join(" ")}`}
                fill="none"
                stroke={t.accent}
                strokeWidth="0.8"
              />
            </svg>
            <div className="mt-1 grid grid-cols-3 gap-1">
              {[["QPS", "1,842"], ["延迟", "12ms"], ["错误", "0.02%"]].map(([k, v]) => (
                <div key={k} className="rounded px-1 py-0.5" style={{ background: `${t.text}08` }}>
                  <p className="text-[7px]" style={{ color: t.muted }}>{k}</p>
                  <p className="font-mono text-[10px] tabular-nums" style={{ color: t.text }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
          {/* 右列 */}
          <div className="space-y-2">
            <div className="rounded-md p-2" style={{ background: t.surface }}>
              <p className="text-[10px]" style={{ color: t.muted }}>在线用户</p>
              <p className="font-mono text-xl font-bold tabular-nums" style={{ color: t.text }}>12,840</p>
              <div className="mt-1 flex gap-0.5">
                {Array.from({ length: 20 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{ height: 3 + ((i * 7) % 12), background: `${t.accent}${i > 14 ? "ee" : "55"}` }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-md p-2" style={{ background: t.surface }}>
              <p className="mb-1 text-[10px]" style={{ color: t.muted }}>今日事件</p>
              {[["09:12", "发布 v2.4", t.accent], ["13:05", "支付超时", "#F87171"], ["17:45", "数据回补", t.accent]].map(([tm, h, c]) => (
                <div key={String(tm)} className="flex items-center gap-1 text-[10px]">
                  <span style={{ color: t.muted }}>{tm}</span>
                  <span className="flex-1 truncate" style={{ color: t.text }}>{h}</span>
                  <i className="size-1 rounded-full" style={{ background: c as string }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Panel>
  )
}
