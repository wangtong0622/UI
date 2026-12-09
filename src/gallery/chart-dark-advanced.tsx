"use client"

/**
 * 深色霓虹 · 进阶图表。
 *
 * 这批和前面那 10 个 Recharts 版的区别：
 * 1. 图表类型是 Recharts 不擅长的（瀑布/漏斗/热力/桑基/烛台/树图），全部 canvas 手绘
 * 2. 三种动效都做进去了：
 *    - 呼吸：柱子/色块按 sin(t) 轻微起伏
 *    - 流光：沿路径移动的高亮点，速度随数值
 *    - 扫描：横向扫过一遍的光带
 * 3. 三套新配色：青紫 / 金黑 / 血橙
 */

import { useEffect, useRef, useState } from "react"
import { TONES, type ToneName } from "@/gallery/kpi-bold"

/* ───── 通用画布：懒启动 + DPR + 帧率 ───── */
type DrawFn = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void

function Stage({
  draw,
  tone,
  height = 260,
  fps = 50,
}: {
  draw: DrawFn
  tone: ToneName
  height?: number
  fps?: number
}) {
  const box = useRef<HTMLDivElement>(null)
  const cvs = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)
  const t = TONES[tone]

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "200px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!live) return
    const c = cvs.current
    if (!c) return
    const ctx = c.getContext("2d")
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    const resize = () => {
      const r = c.getBoundingClientRect()
      w = r.width
      h = r.height
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(c)
    let raf = 0
    let last = 0
    const start = performance.now()
    const gap = 1000 / fps
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < gap) return
      last = now
      ctx.clearRect(0, 0, w, h)
      draw(ctx, w, h, (now - start) / 1000)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [live, draw, fps])

  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden rounded-lg"
      style={{ height, background: t.bg }}
    >
      {/* 背景光晕 */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full blur-3xl"
        style={{ background: t.accent, opacity: 0.1 }}
      />
      <canvas ref={cvs} className="relative block h-full w-full" />
    </div>
  )
}

/** 画一个发光矩形（两层：外扩低透明 + 内部实色） */
function glowRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  alpha = 1,
  radius = 2
) {
  ctx.save()
  ctx.shadowColor = color
  ctx.shadowBlur = 10
  ctx.globalAlpha = alpha * 0.85
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, radius)
  ctx.fill()
  ctx.restore()
}

const D = {
  months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月"],
  waterfall: [120, 86, -42, 154, 68, -28, 186, 112],
  funnel: [
    { l: "访问", v: 12480 },
    { l: "浏览", v: 8240 },
    { l: "加购", v: 3860 },
    { l: "下单", v: 1640 },
    { l: "付费", v: 512 },
  ],
  candles: Array.from({ length: 26 }, (_, i) => {
    const base = 100 + Math.sin(i * 0.5) * 18 + i * 1.6
    const end = base + Math.sin(i * 1.3 + 1) * 12
    const hi = Math.max(base, end) + Math.abs(Math.cos(i * 0.9)) * 10
    const lo = Math.min(base, end) - Math.abs(Math.sin(i * 1.1)) * 10
    return { o: base, c: end, h: hi, l: lo }
  }),
  sankey: {
    nodes: [
      { id: "a", l: "搜索", v: 620, x: 0.08, y: 0.28 },
      { id: "b", l: "直接", v: 380, x: 0.08, y: 0.62 },
      { id: "c", l: "社交", v: 240, x: 0.08, y: 0.86 },
      { id: "d", l: "落地", v: 1000, x: 0.46, y: 0.45 },
      { id: "e", l: "文档", v: 520, x: 0.84, y: 0.24 },
      { id: "f", l: "注册", v: 480, x: 0.84, y: 0.66 },
    ],
    links: [
      { s: "a", t: "d", v: 620 },
      { s: "b", t: "d", v: 380 },
      { s: "c", t: "d", v: 240 },
      { s: "d", t: "e", v: 520 },
      { s: "d", t: "f", v: 480 },
    ],
  },
  treemap: [
    { l: "核心", v: 42 },
    { l: "扩展", v: 24 },
    { l: "工具", v: 16 },
    { l: "文档", v: 10 },
    { l: "测试", v: 6 },
    { l: "其他", v: 2 },
  ],
}

/* ══════════════════════════════════════════
   1. 瀑布图 —— 累计变化 + 呼吸
   ══════════════════════════════════════════ */
function Waterfall({ tone }: { tone: ToneName }) {
  const t = TONES[tone]
  const draw = useRef<DrawFn>((ctx, w, h, time) => {
    const padX = 30
    const padTop = 22
    const padBot = 26
    const plotW = w - padX * 2
    const plotH = h - padTop - padBot
    const n = D.waterfall.length
    const gap = plotW / n
    const bw = gap * 0.56
    const total = D.waterfall.reduce((s, v) => s + Math.max(0, v), 0)
    const maxV = Math.max(...D.waterfall.map((v) => Math.abs(v))) * 1.4

    let cum = 0
    const pts: Array<[number, number]> = []

    D.waterfall.forEach((v, i) => {
      const startY = h - padBot - (cum / maxV) * plotH
      cum += v
      const endY = h - padBot - (cum / maxV) * plotH
      const x = padX + i * gap + (gap - bw) / 2
      const up = v >= 0
      const color = up ? t.accent : t.accent2
      const top = Math.min(startY, endY)
      const bh = Math.max(3, Math.abs(endY - startY))

      // 呼吸：高度轻微起伏
      const breathe = 1 + Math.sin(time * 1.4 + i * 0.5) * 0.015

      glowRect(ctx, x, top, bw, bh * breathe, color, 0.9, 2)

      // 连接线
      if (i < n - 1) {
        ctx.strokeStyle = `${t.muted}55`
        ctx.lineWidth = 1
        ctx.setLineDash([2, 3])
        ctx.beginPath()
        ctx.moveTo(x + bw, endY)
        ctx.lineTo(x + bw + (gap - bw), endY)
        ctx.stroke()
        ctx.setLineDash([])
      }

      pts.push([x + bw / 2, endY])

      // 标签
      ctx.fillStyle = t.muted
      ctx.font = "9px ui-monospace, monospace"
      ctx.textAlign = "center"
      ctx.fillText(D.months[i], x + bw / 2, h - 8)
    })

    // 累计曲线 + 流光
    ctx.strokeStyle = `${t.accent}aa`
    ctx.lineWidth = 1.4
    ctx.beginPath()
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
    ctx.stroke()

    // 沿折线移动的光点
    const prog = (time * 0.35) % 1
    const segIdx = Math.min(pts.length - 2, Math.floor(prog * (pts.length - 1)))
    const f = prog * (pts.length - 1) - segIdx
    const px = pts[segIdx][0] + (pts[segIdx + 1][0] - pts[segIdx][0]) * f
    const py = pts[segIdx][1] + (pts[segIdx + 1][1] - pts[segIdx][1]) * f
    const g = ctx.createRadialGradient(px, py, 0, px, py, 12)
    g.addColorStop(0, "#fff")
    g.addColorStop(0.4, t.accent)
    g.addColorStop(1, "transparent")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(px, py, 12, 0, Math.PI * 2)
    ctx.fill()

    // 总计
    ctx.fillStyle = t.text
    ctx.font = "600 11px ui-monospace, monospace"
    ctx.textAlign = "right"
    ctx.fillText(`净增 ${total}`, w - padX, 14)
  })
  return <Stage draw={draw.current} tone={tone} height={250} fps={50} />
}

/* ══════════════════════════════════════════
   2. 漏斗 —— 逐级收窄 + 流光
   ══════════════════════════════════════════ */
function Funnel({ tone }: { tone: ToneName }) {
  const t = TONES[tone]
  const draw = useRef<DrawFn>((ctx, w, h, time) => {
    const padX = 24
    const padY = 16
    const maxW = w - padX * 2
    const n = D.funnel.length
    const rowH = (h - padY * 2) / n
    const maxV = D.funnel[0].v

    D.funnel.forEach((step, i) => {
      const ratio = step.v / maxV
      const bw = maxW * ratio
      const x = padX + (maxW - bw) / 2
      const y = padY + i * rowH + 3
      const bh = rowH - 8
      const color = t.series[i % t.series.length]

      // 呼吸
      const breathe = 1 + Math.sin(time * 1.6 + i * 0.7) * 0.012

      // 梯形：上宽下窄
      const nextRatio = i < n - 1 ? D.funnel[i + 1].v / maxV : ratio * 0.82
      const nextW = maxW * nextRatio
      const topL = x
      const topR = x + bw
      const botL = padX + (maxW - nextW) / 2 + 2
      const botR = padX + (maxW - nextW) / 2 + nextW - 2

      ctx.save()
      ctx.shadowColor = color
      ctx.shadowBlur = 14
      const g = ctx.createLinearGradient(0, y, 0, y + bh * breathe)
      g.addColorStop(0, `${color}dd`)
      g.addColorStop(1, `${color}66`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(topL, y)
      ctx.lineTo(topR, y)
      ctx.lineTo(botR, y + bh * breathe)
      ctx.lineTo(botL, y + bh * breathe)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // 沿漏斗流下的光点
      const flow = ((time * 0.6 + i * 0.18) % 1)
      const fy = y + flow * bh
      // 光点沿梯形收窄方向下落
      const fx = (topL + topR) / 2
      const gg = ctx.createRadialGradient(fx, fy, 0, fx, fy, 9)
      gg.addColorStop(0, "rgba(255,255,255,0.9)")
      gg.addColorStop(0.5, `${color}88`)
      gg.addColorStop(1, "transparent")
      ctx.fillStyle = gg
      ctx.beginPath()
      ctx.arc(fx, fy, 9, 0, Math.PI * 2)
      ctx.fill()

      // 文字
      ctx.fillStyle = "#fff"
      ctx.font = "600 10px ui-monospace, monospace"
      ctx.textAlign = "center"
      ctx.fillText(`${step.l} ${step.v.toLocaleString()}`, (topL + topR) / 2, y + bh / 2 + 3)

      // 转化率
      if (i > 0) {
        ctx.fillStyle = t.muted
        ctx.font = "8px ui-monospace, monospace"
        ctx.textAlign = "left"
        ctx.fillText(`${((step.v / D.funnel[i - 1].v) * 100).toFixed(1)}%`, padX + maxW + 2, y + 10)
      }
    })

    // 总转化率
    ctx.fillStyle = t.accent
    ctx.font = "600 11px ui-monospace, monospace"
    ctx.textAlign = "right"
    ctx.fillText(`总转化 ${((D.funnel[n - 1].v / maxV) * 100).toFixed(1)}%`, w - padX, 12)
  })
  return <Stage draw={draw.current} tone={tone} height={250} fps={50} />
}

/* ══════════════════════════════════════════
   3. 热力图 —— 网格 + 呼吸 + 扫描
   ══════════════════════════════════════════ */
function Heatmap({ tone }: { tone: ToneName }) {
  const t = TONES[tone]
  const rows = 6
  const cols = 16
  const data = useRef(
    Array.from({ length: rows * cols }, (_, i) => Math.abs(Math.sin(i * 0.37)) * Math.abs(Math.cos(i * 0.19)) * 0.9 + 0.1)
  )
  const draw = useRef<DrawFn>((ctx, w, h, time) => {
    const padX = 26
    const padY = 18
    const gap = 2
    const cw = (w - padX * 2 - gap * (cols - 1)) / cols
    const ch = (h - padY * 2 - gap * (rows - 1)) / rows

    // 扫描带位置
    const scanX = ((time * 0.25) % 1) * w

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c
        const v = data.current[idx]
        const x = padX + c * (cw + gap)
        const y = padY + r * (ch + gap)
        // 呼吸
        const breathe = 0.9 + Math.sin(time * 1.8 + idx * 0.3) * 0.1
        const alpha = Math.min(1, v * breathe)
        ctx.fillStyle = `${t.accent}${Math.round(alpha * 235).toString(16).padStart(2, "0")}`
        ctx.beginPath()
        ctx.roundRect(x, y, cw, ch, 1.5)
        ctx.fill()
      }
    }

    // 扫描光带
    const sg = ctx.createLinearGradient(scanX - 40, 0, scanX + 40, 0)
    sg.addColorStop(0, "transparent")
    sg.addColorStop(0.5, `${t.accent}33`)
    sg.addColorStop(1, "transparent")
    ctx.fillStyle = sg
    ctx.fillRect(scanX - 40, padY, 80, h - padY * 2)

    // 轴标签
    ctx.fillStyle = t.muted
    ctx.font = "8px ui-monospace, monospace"
    ctx.textAlign = "right"
    for (let r = 0; r < rows; r++) {
      ctx.fillText(`W${r + 1}`, padX - 4, padY + r * (ch + gap) + ch / 2 + 3)
    }
  })
  return <Stage draw={draw.current} tone={tone} height={220} fps={45} />
}

/* ══════════════════════════════════════════
   4. 桑基图 —— 流带 + 流动光点
   ══════════════════════════════════════════ */
function Sankey({ tone }: { tone: ToneName }) {
  const t = TONES[tone]
  const draw = useRef<DrawFn>((ctx, w, h, time) => {
    const padX = 16
    const padY = 16
    const plotW = w - padX * 2
    const plotH = h - padY * 2
    const nodeW = 10
    const nodeH = 14
    const byId = Object.fromEntries(D.sankey.nodes.map((n) => [n.id, n]))
    const pos = (n: { x: number; y: number }) => ({
      x: padX + n.x * plotW,
      y: padY + n.y * plotH,
    })

    // 画流带
    D.sankey.links.forEach((lk, i) => {
      const s = pos(byId[lk.s])
      const e = pos(byId[lk.t])
      const color = t.series[i % t.series.length]
      const thick = 3 + (lk.v / 1000) * 14

      ctx.save()
      ctx.strokeStyle = `${color}55`
      ctx.lineWidth = thick
      ctx.lineCap = "round"
      ctx.beginPath()
      const mx = (s.x + e.x) / 2
      ctx.moveTo(s.x + nodeW, s.y)
      ctx.bezierCurveTo(mx, s.y, mx, e.y, e.x, e.y)
      ctx.stroke()
      ctx.restore()

      // 沿流带移动的光点
      const prog = (time * 0.5 + i * 0.2) % 1
      const bx = (1 - prog) ** 3 * (s.x + nodeW) + 3 * (1 - prog) ** 2 * prog * mx + 3 * (1 - prog) * prog ** 2 * mx + prog ** 3 * e.x
      const by = (1 - prog) ** 3 * s.y + 3 * (1 - prog) ** 2 * prog * s.y + 3 * (1 - prog) * prog ** 2 * e.y + prog ** 3 * e.y
      const g = ctx.createRadialGradient(bx, by, 0, bx, by, 8)
      g.addColorStop(0, "#fff")
      g.addColorStop(0.4, color)
      g.addColorStop(1, "transparent")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(bx, by, 8, 0, Math.PI * 2)
      ctx.fill()
    })

    // 画节点
    D.sankey.nodes.forEach((n, i) => {
      const p = pos(n)
      const color = t.series[i % t.series.length]
      const breathe = 1 + Math.sin(time * 2 + i) * 0.06
      ctx.save()
      ctx.shadowColor = color
      ctx.shadowBlur = 10
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.roundRect(p.x, p.y - nodeH / 2, nodeW, nodeH * breathe, 2)
      ctx.fill()
      ctx.restore()

      ctx.fillStyle = t.text
      ctx.font = "9px ui-sans-serif, system-ui"
      ctx.textAlign = n.x > 0.6 ? "right" : "left"
      const tx = n.x > 0.6 ? p.x - 6 : p.x + nodeW + 6
      ctx.fillText(n.l, tx, p.y + 3)
      ctx.fillStyle = t.muted
      ctx.font = "8px ui-monospace, monospace"
      ctx.fillText(String(n.v), tx, p.y + 13)
    })
  })
  return <Stage draw={draw.current} tone={tone} height={250} fps={50} />
}

/* ══════════════════════════════════════════
   5. 烛台图 —— 涨跌蜡烛 + 发光
   ══════════════════════════════════════════ */
function Candles({ tone }: { tone: ToneName }) {
  const t = TONES[tone]
  const draw = useRef<DrawFn>((ctx, w, h, time) => {
    const padX = 26
    const padY = 20
    const plotW = w - padX * 2
    const plotH = h - padY * 2
    const n = D.candles.length
    const slot = plotW / n
    const cw = slot * 0.55
    const all = D.candles.flatMap((c) => [c.h, c.l])
    const lo = Math.min(...all)
    const hi = Math.max(...all)
    const span = hi - lo || 1
    const yOf = (v: number) => padY + plotH - ((v - lo) / span) * plotH

    // 网格
    ctx.strokeStyle = `${t.text}0a`
    ctx.lineWidth = 1
    for (let k = 0; k <= 4; k++) {
      const y = padY + (k / 4) * plotH
      ctx.beginPath()
      ctx.moveTo(padX, y)
      ctx.lineTo(w - padX, y)
      ctx.stroke()
    }

    D.candles.forEach((c, i) => {
      const x = padX + i * slot + (slot - cw) / 2
      const up = c.c >= c.o
      const color = up ? t.accent : t.accent2
      // 最新一根呼吸
      const isLatest = i === n - 1
      const breathe = isLatest ? 1 + Math.sin(time * 3) * 0.04 : 1

      // 影线
      ctx.strokeStyle = `${color}aa`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x + cw / 2, yOf(c.h))
      ctx.lineTo(x + cw / 2, yOf(c.l))
      ctx.stroke()

      // 实体
      const top = yOf(Math.max(c.o, c.c))
      const bot = yOf(Math.min(c.o, c.c))
      const bh = Math.max(1.5, bot - top)
      glowRect(ctx, x, top, cw, bh * breathe, color, up ? 0.9 : 0.75, 1)
    })

    // 最新价标签
    const last = D.candles[n - 1]
    const color = last.c >= last.o ? t.accent : t.accent2
    ctx.fillStyle = color
    ctx.font = "600 11px ui-monospace, monospace"
    ctx.textAlign = "right"
    ctx.fillText(last.c.toFixed(2), w - 4, yOf(last.c) - 4)

    // 价格轴
    ctx.fillStyle = t.muted
    ctx.font = "8px ui-monospace, monospace"
    ctx.textAlign = "left"
    for (let k = 0; k <= 4; k++) {
      const v = lo + (span * k) / 4
      ctx.fillText(v.toFixed(0), 2, padY + plotH - (k / 4) * plotH + 3)
    }
  })
  return <Stage draw={draw.current} tone={tone} height={250} fps={50} />
}

/* ══════════════════════════════════════════
   6. 树图 —— 嵌套矩形 + 呼吸
   ══════════════════════════════════════════ */
function Treemap({ tone }: { tone: ToneName }) {
  const t = TONES[tone]
  const draw = useRef<DrawFn>((ctx, w, h, time) => {
    const pad = 8
    const innerW = w - pad * 2
    const innerH = h - pad * 2

    // 简易 slice-and-dice 布局
    const total = D.treemap.reduce((s, d) => s + d.v, 0)
    let x = pad
    let y = pad
    let remainW = innerW
    let remainH = innerH
    let horizontal = innerW >= innerH

    D.treemap.forEach((d, i) => {
      const frac = d.v / total
      const color = t.series[i % t.series.length]
      const breathe = 1 + Math.sin(time * 1.5 + i * 0.6) * 0.01

      let bw: number
      let bh: number
      if (horizontal) {
        bw = remainW * frac
        bh = remainH
      } else {
        bw = remainW
        bh = remainH * frac
      }

      const pad2 = 2
      glowRect(ctx, x + pad2, y + pad2, Math.max(4, bw - pad2 * 2), Math.max(4, bh * breathe - pad2 * 2), color, 0.82, 3)

      // 文字
      if (bw > 40 && bh > 28) {
        ctx.fillStyle = "#fff"
        ctx.font = "600 10px ui-sans-serif, system-ui"
        ctx.textAlign = "left"
        ctx.fillText(d.l, x + 7, y + 16)
        ctx.fillStyle = "rgba(255,255,255,0.6)"
        ctx.font = "8px ui-monospace, monospace"
        ctx.fillText(`${d.v}%`, x + 7, y + 27)
      }

      if (horizontal) {
        x += bw
        remainW -= bw
      } else {
        y += bh
        remainH -= bh
      }
      if (remainW < 1 || remainH < 1) return
      horizontal = remainW >= remainH
    })
  })
  return <Stage draw={draw.current} tone={tone} height={220} fps={45} />
}

/* ══════════════════════════════════════════
   导出：6 个图表 × 3 套新配色
   ══════════════════════════════════════════ */
export function DarkWaterfall({ tone = "cyanviolet" }: { tone?: ToneName }) {
  return <Waterfall tone={tone} />
}
export function DarkFunnel({ tone = "gold" }: { tone?: ToneName }) {
  return <Funnel tone={tone} />
}
export function DarkHeatmap({ tone = "blood" }: { tone?: ToneName }) {
  return <Heatmap tone={tone} />
}
export function DarkSankey({ tone = "cyanviolet" }: { tone?: ToneName }) {
  return <Sankey tone={tone} />
}
export function DarkCandles({ tone = "gold" }: { tone?: ToneName }) {
  return <Candles tone={tone} />
}
export function DarkTreemap({ tone = "blood" }: { tone?: ToneName }) {
  return <Treemap tone={tone} />
}
