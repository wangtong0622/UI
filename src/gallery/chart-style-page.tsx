import { useRef, useEffect, useState } from "react"
import { PreviewCard } from "@/gallery/frame"

/* ─────────────────────────────────────────────
   共享底座：懒启动 + DPR 夹 2x + 帧率节流 + 鼠标位置
   ───────────────────────────────────────────── */
type DrawFn = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, mouse: { x: number; y: number }) => void

function Stage({ draw, height = "h-72", fps = 50 }: { draw: DrawFn; height?: string; fps?: number }) {
  const box = useRef<HTMLDivElement>(null)
  const cvs = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)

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
    let w = 0, h = 0
    const resize = () => {
      const r = c.getBoundingClientRect()
      w = r.width; h = r.height
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(c)

    // 鼠标位置（CSS 像素）
    const mouse = { x: -999, y: -999 }
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => { mouse.x = -999; mouse.y = -999 }
    c.addEventListener("pointermove", onMove)
    c.addEventListener("pointerleave", onLeave)

    let raf = 0
    let last = 0
    const start = performance.now()
    const gap = 1000 / fps
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < gap) return
      last = now
      ctx.clearRect(0, 0, w, h)
      draw(ctx, w, h, (now - start) / 1000, mouse)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      c.removeEventListener("pointermove", onMove)
      c.removeEventListener("pointerleave", onLeave)
    }
  }, [live, draw, fps])

  return (
    <div ref={box} className={`${height} w-full overflow-hidden rounded-lg bg-[#05070c]`}>
      <canvas ref={cvs} className="block h-full w-full touch-none" />
    </div>
  )
}

/* ─── 数据与工具 ─── */
function data(n = 12, seed = 1) {
  return Array.from({ length: n }, (_, i) => {
    const base =
      0.42 +
      Math.sin(i * 0.7 + seed) * 0.22 +
      Math.sin(i * 0.23 + seed * 2.3) * 0.14
    return Math.min(1, Math.max(0.08, base))
  })
}

function series(n = 40, seed = 1) {
  const out: number[] = []
  let v = 0.4
  for (let i = 0; i < n; i++) {
    v += Math.sin(i * 0.28 + seed) * 0.055 + Math.cos(i * 0.11 + seed * 1.7) * 0.03
    out.push(Math.min(0.95, Math.max(0.05, v + (Math.random() - 0.5) * 0.02)))
  }
  return out
}

/** 三次贝塞尔平滑路径 */
function smoothPath(ctx: CanvasRenderingContext2D, pts: Array<[number, number]>) {
  if (pts.length < 2) return
  ctx.moveTo(pts[0][0], pts[0][1])
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2[0], p2[1])
  }
}

const PALETTE = ["#22d3ee", "#818cf8", "#f472b6", "#fbbf24", "#34d399", "#f43f5e", "#a78bfa", "#38bdf8", "#fb923c", "#2dd4bf"]

/* ════════════════════════════════════
   柱状图 · 8 个
   ════════════════════════════════════ */

/** 1. 流光柱：柱内光带自上而下流动，速度随高度 */
function BarGlowFlow() {
  const d = useRef(data(12, 2))
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const padX = 34, padY = 26
    const plotW = w - padX * 2, plotH = h - padY * 2
    const n = d.current.length
    const bw = plotW / n * 0.56
    const gap = plotW / n

    d.current.forEach((v, i) => {
      const bh = v * plotH
      const x = padX + i * gap + (gap - bw) / 2
      const y = padY + plotH - bh
      const hover = mouse.x > x - 8 && mouse.x < x + bw + 8 && mouse.y > y && mouse.y < padY + plotH

      // 柱底
      const g = ctx.createLinearGradient(x, y, x, y + bh)
      g.addColorStop(0, hover ? "#67e8f9" : "#22d3ee")
      g.addColorStop(1, hover ? "rgba(34,211,238,0.12)" : "rgba(34,211,238,0.06)")
      ctx.fillStyle = g
      ctx.fillRect(x, y, bw, bh)

      // 流动光带（裁剪在柱内）
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, bw, bh)
      ctx.clip()
      const bandY = y + ((t * (0.35 + v * 0.6)) % 1.6 - 0.3) * bh
      const bd = ctx.createLinearGradient(0, bandY - bh * 0.18, 0, bandY + bh * 0.18)
      bd.addColorStop(0, "rgba(255,255,255,0)")
      bd.addColorStop(0.5, hover ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.42)")
      bd.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = bd
      ctx.fillRect(x, bandY - bh * 0.18, bw, bh * 0.36)
      ctx.restore()

      // 顶部高亮
      ctx.fillStyle = hover ? "#a5f3fc" : "#67e8f9"
      ctx.fillRect(x, y, bw, 1.6)

      // 数值
      if (hover) {
        ctx.fillStyle = "#e0f2fe"
        ctx.font = "600 11px ui-monospace, monospace"
        ctx.textAlign = "center"
        ctx.fillText(Math.round(v * 100).toString(), x + bw / 2, y - 7)
      }
    })

    // 基线
    ctx.strokeStyle = "rgba(90,130,180,0.18)"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padX - 6, padY + plotH)
    ctx.lineTo(w - padX + 6, padY + plotH)
    ctx.stroke()
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/** 2. 镜像柱：中轴对称，正负值上下分列 */
function BarMirror() {
  const d = useRef(data(14, 5).map((v) => v - 0.5))
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const midY = h / 2
    const padX = 26
    const plotW = w - padX * 2
    const n = d.current.length
    const gap = plotW / n
    const bw = gap * 0.54

    d.current.forEach((v, i) => {
      const x = padX + i * gap + (gap - bw) / 2
      const bh = Math.abs(v) * (h * 0.42)
      const up = v >= 0
      const hover = mouse.x > x - 6 && mouse.x < x + bw + 6

      const c1 = up ? "#34d399" : "#f43f5e"
      const c2 = up ? "rgba(52,211,153,0.1)" : "rgba(244,63,94,0.1)"
      const g = ctx.createLinearGradient(0, up ? midY - bh : midY, 0, up ? midY : midY + bh)
      g.addColorStop(0, hover ? c1 : `${c1}cc`)
      g.addColorStop(1, c2)
      ctx.fillStyle = g
      ctx.fillRect(x, up ? midY - bh : midY, bw, bh)

      // 端点光点
      if (hover) {
        ctx.fillStyle = c1
        ctx.shadowColor = c1
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(x + bw / 2, up ? midY - bh : midY + bh, 2.6, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      }
    })

    // 中轴（带呼吸）
    ctx.strokeStyle = `rgba(148,163,184,${0.22 + Math.sin(t * 1.6) * 0.08})`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padX - 10, midY)
    ctx.lineTo(w - padX + 10, midY)
    ctx.stroke()
  })
  return <Stage draw={draw.current} height="h-72" fps={40} />
}

/** 3. 3D 等距柱：等距投影的立体柱，带顶面和侧面 */
function BarIsometric() {
  const d = useRef(data(9, 3))
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const n = d.current.length
    const cw = Math.min(w / (n + 4), h / 3.2)
    const ch = cw * 0.5
    const originX = w / 2 - (n * cw) / 2
    const originY = h * 0.74
    const rot = Math.sin(t * 0.25) * 0.12

    d.current.forEach((v, i) => {
      const bh = v * h * 0.4
      const bx = originX + i * cw + Math.cos(rot) * i * 2
      const by = originY + Math.sin(rot) * i * 3

      const hover = Math.abs(mouse.x - (bx + cw / 2)) < cw * 0.6

      const hue = 195 + v * 105
      // 左面
      ctx.fillStyle = `hsl(${hue}, 80%, ${hover ? 46 : 34}%)`
      ctx.beginPath()
      ctx.moveTo(bx, by)
      ctx.lineTo(bx + cw * 0.42, by - ch)
      ctx.lineTo(bx + cw * 0.42, by - ch - bh)
      ctx.lineTo(bx, by - bh)
      ctx.closePath()
      ctx.fill()

      // 右面
      ctx.fillStyle = `hsl(${hue}, 78%, ${hover ? 34 : 24}%)`
      ctx.beginPath()
      ctx.moveTo(bx, by)
      ctx.lineTo(bx + cw * 0.42, by - ch)
      ctx.lineTo(bx + cw * 0.84, by)
      ctx.lineTo(bx + cw * 0.42, by + ch)
      ctx.closePath()
      ctx.fill()

      // 顶面
      ctx.fillStyle = `hsl(${hue}, 88%, ${hover ? 68 : 56}%)`
      ctx.beginPath()
      ctx.moveTo(bx, by - bh)
      ctx.lineTo(bx + cw * 0.42, by - ch - bh)
      ctx.lineTo(bx + cw * 0.84, by - bh)
      ctx.lineTo(bx + cw * 0.42, by + ch - bh)
      ctx.closePath()
      ctx.fill()

      // 侧面高光
      ctx.strokeStyle = `hsla(${hue}, 95%, 80%, ${hover ? 0.5 : 0.2})`
      ctx.lineWidth = 0.8
      ctx.stroke()
    })
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 4. 粒子柱：柱体由粒子堆成，密度即数值 */
function BarParticles() {
  const d = useRef(data(10, 7))
  const parts = useRef<Array<{ x: number; y: number; vy: number; hue: number }>>([])
  const draw = useRef<DrawFn>((ctx, w, h, _t) => {
    if (parts.current.length === 0) {
      const padX = 30, plotW = w - padX * 2
      const n = d.current.length
      const gap = plotW / n
      d.current.forEach((v, i) => {
        const cnt = Math.round(v * 90)
        for (let k = 0; k < cnt; k++) {
          parts.current.push({
            x: padX + i * gap + gap * 0.5 + (Math.random() - 0.5) * gap * 0.44,
            y: h - 24 - Math.random() * v * h * 0.5,
            vy: 0.2 + Math.random() * 0.6,
            hue: 190 + v * 110,
          })
        }
      })
    }

    ctx.globalCompositeOperation = "lighter"
    for (const p of parts.current) {
      ctx.fillStyle = `hsla(${p.hue}, 92%, 68%, 0.72)`
      ctx.beginPath()
      ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
      ctx.fill()

      // 缓慢上浮再重置，形成"柱子呼吸"
      p.y -= p.vy * 0.35
      if (p.y < h * 0.2) {
        p.y = h - 24
      }
    }
    ctx.globalCompositeOperation = "source-over"

    // 基线
    ctx.strokeStyle = "rgba(90,130,180,0.2)"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(24, h - 22)
    ctx.lineTo(w - 24, h - 22)
    ctx.stroke()
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/** 5. 弹簧柱：入场弹簧动画 + 循环轻微起伏 */
function BarSpring() {
  const d = useRef(data(11, 4))
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const padX = 30, plotW = w - padX * 2, plotH = h - 50
    const n = d.current.length
    const gap = plotW / n
    const bw = gap * 0.6

    d.current.forEach((v, i) => {
      // 弹簧入场：easeOutElastic
      const delay = i * 0.06
      const p = Math.min(1, Math.max(0, (t - delay) / 0.9))
      const elastic = p === 0 ? 0 : Math.pow(2, -9 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1
      const breathe = 1 + Math.sin(t * 1.2 + i * 0.4) * 0.02
      const bh = v * plotH * elastic * breathe

      const x = padX + i * gap + (gap - bw) / 2
      const y = h - 30 - bh
      const hover = mouse.x > x - 6 && mouse.x < x + bw + 6

      const g = ctx.createLinearGradient(0, y, 0, h - 30)
      g.addColorStop(0, hover ? "#c4b5fd" : "#a78bfa")
      g.addColorStop(1, "rgba(124,58,237,0.12)")
      ctx.fillStyle = g

      // 圆角柱
      const r = Math.min(bw / 2, 6)
      ctx.beginPath()
      ctx.moveTo(x, h - 30)
      ctx.lineTo(x, y + r)
      ctx.quadraticCurveTo(x, y, x + r, y)
      ctx.lineTo(x + bw - r, y)
      ctx.quadraticCurveTo(x + bw, y, x + bw, y + r)
      ctx.lineTo(x + bw, h - 30)
      ctx.closePath()
      ctx.fill()

      if (hover) {
        ctx.fillStyle = "#ede9fe"
        ctx.font = "600 11px ui-monospace, monospace"
        ctx.textAlign = "center"
        ctx.fillText(Math.round(v * 100).toString(), x + bw / 2, y - 8)
      }
    })
  })
  return <Stage draw={draw.current} height="h-72" fps={55} />
}

/** 6. 极坐标柱：环形排列的柱状图 */
function BarRadial() {
  const d = useRef(data(36, 6))
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.24
    const n = d.current.length

    // 参考环
    ctx.strokeStyle = "rgba(90,130,180,0.1)"
    ctx.lineWidth = 1
    for (const k of [1.35, 1.7, 2.05]) {
      ctx.beginPath()
      ctx.arc(cx, cy, R * k, 0, Math.PI * 2)
      ctx.stroke()
    }

    const mx = mouse.x - cx, my = mouse.y - cy
    const mouseAng = Math.atan2(my, mx)

    d.current.forEach((v, i) => {
      const ang = (i / n) * Math.PI * 2 - Math.PI / 2
      const len = R * (0.28 + v * 1.5)
      const drift = Math.sin(t * 1.4 + i * 0.35) * 0.04

      const hover = Math.abs(((ang - mouseAng + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.12

      const x1 = cx + Math.cos(ang) * R
      const y1 = cy + Math.sin(ang) * R
      const x2 = cx + Math.cos(ang) * (R + len * (1 + drift))
      const y2 = cy + Math.sin(ang) * (R + len * (1 + drift))

      const hue = 190 + v * 120
      ctx.strokeStyle = `hsl(${hue}, 90%, ${hover ? 78 : 58}%)`
      ctx.lineWidth = hover ? 5 : 3
      ctx.lineCap = "round"
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    })

    // 中心核
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.85)
    g.addColorStop(0, "rgba(56,189,248,0.28)")
    g.addColorStop(1, "rgba(56,189,248,0)")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.85, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/** 7. 瀑布柱：堆叠 + 累计连接线 */
function BarWaterfall() {
  const base = useRef(data(9, 8))
  const draw = useRef<DrawFn>((ctx, w, h, _t, mouse) => {
    const padX = 34, plotW = w - padX * 2, plotH = h - 56
    const n = base.current.length
    const gap = plotW / n
    const bw = gap * 0.56

    let cum = 0
    const cumPts: Array<[number, number]> = []

    base.current.forEach((v, i) => {
      const delta = (v - 0.5) * 0.3
      const startY = h - 32 - cum * plotH
      cum += delta
      const endY = h - 32 - cum * plotH
      const x = padX + i * gap + (gap - bw) / 2
      const hover = mouse.x > x - 6 && mouse.x < x + bw + 6

      const up = delta >= 0
      const c = up ? "#34d399" : "#f43f5e"
      const top = Math.min(startY, endY)
      const bh = Math.max(2, Math.abs(endY - startY))

      const g = ctx.createLinearGradient(0, top, 0, top + bh)
      g.addColorStop(0, hover ? c : `${c}dd`)
      g.addColorStop(1, `${c}22`)
      ctx.fillStyle = g
      ctx.fillRect(x, top, bw, bh)

      // 累计连接线
      cumPts.push([x + bw / 2, endY])
      ctx.strokeStyle = "rgba(148,163,184,0.25)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x + bw, startY)
      ctx.lineTo(x + bw + (gap - bw), startY)
      ctx.stroke()
    })

    // 累计曲线
    ctx.strokeStyle = "rgba(251,191,36,0.75)"
    ctx.lineWidth = 1.6
    ctx.beginPath()
    cumPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
    ctx.stroke()

    // 连接点
    for (const [x, y] of cumPts) {
      ctx.fillStyle = "#fbbf24"
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  return <Stage draw={draw.current} height="h-72" fps={40} />
}

/** 8. 玻璃柱：多层渐变 + 高光条 + 底部反射 */
function BarGlass() {
  const d = useRef(data(12, 9))
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const padX = 30, plotW = w - padX * 2, plotH = h - 56
    const n = d.current.length
    const gap = plotW / n
    const bw = gap * 0.58

    d.current.forEach((v, i) => {
      const bh = v * plotH * (1 + Math.sin(t * 1.5 + i * 0.6) * 0.015)
      const x = padX + i * gap + (gap - bw) / 2
      const y = h - 30 - bh
      const hover = mouse.x > x - 6 && mouse.x < x + bw + 6

      // 主体：半透明渐变
      const g = ctx.createLinearGradient(x, y, x + bw, y + bh)
      g.addColorStop(0, hover ? "rgba(125,211,252,0.85)" : "rgba(125,211,252,0.55)")
      g.addColorStop(0.5, hover ? "rgba(56,189,248,0.45)" : "rgba(56,189,248,0.25)")
      g.addColorStop(1, "rgba(14,165,233,0.1)")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.roundRect(x, y, bw, bh, [4, 4, 0, 0])
      ctx.fill()

      // 顶部高光条
      const hg = ctx.createLinearGradient(x, y, x + bw, y)
      hg.addColorStop(0, "rgba(255,255,255,0)")
      hg.addColorStop(0.5, "rgba(255,255,255,0.75)")
      hg.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = hg
      ctx.fillRect(x, y, bw, 1.8)

      // 左侧竖向高光
      ctx.fillStyle = "rgba(255,255,255,0.16)"
      ctx.fillRect(x + 2, y + 3, 1.6, bh - 4)

      // 底部反射
      const rg = ctx.createLinearGradient(0, h - 30, 0, h - 30 + 14)
      rg.addColorStop(0, "rgba(56,189,248,0.2)")
      rg.addColorStop(1, "rgba(56,189,248,0)")
      ctx.fillStyle = rg
      ctx.fillRect(x, h - 30, bw, 14)

      // 描边
      ctx.strokeStyle = hover ? "rgba(186,230,253,0.9)" : "rgba(186,230,253,0.35)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.roundRect(x, y, bw, bh, [4, 4, 0, 0])
      ctx.stroke()
    })
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/* ════════════════════════════════════
   曲线图 · 8 个
   ════════════════════════════════════ */

/** 1. 流光折线：线条上有光点沿线流动 */
function LineFlowLight() {
  const s = useRef(series(36, 2))
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    const padX = 24, padY = 28
    const plotW = w - padX * 2, plotH = h - padY * 2
    const pts: Array<[number, number]> = s.current.map((v, i) => [
      padX + (i / (s.current.length - 1)) * plotW,
      padY + plotH - v * plotH,
    ])

    // 底部渐变填充
    const fg = ctx.createLinearGradient(0, padY, 0, padY + plotH)
    fg.addColorStop(0, "rgba(34,211,238,0.24)")
    fg.addColorStop(1, "rgba(34,211,238,0)")
    ctx.fillStyle = fg
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.lineTo(padX + plotW, padY + plotH)
    ctx.lineTo(padX, padY + plotH)
    ctx.closePath()
    ctx.fill()

    // 主线（多层描边模拟辉光）
    for (const [w2, a] of [[7, 0.1], [4, 0.2], [1.8, 1]] as Array<[number, number]>) {
      ctx.strokeStyle = `rgba(103,232,249,${a})`
      ctx.lineWidth = w2
      ctx.lineJoin = "round"
      ctx.beginPath()
      smoothPath(ctx, pts)
      ctx.stroke()
    }

    // 沿线流动的光点（沿路径参数插值）
    for (let k = 0; k < 3; k++) {
      const prog = ((t * 0.28 + k / 3) % 1) * (pts.length - 1)
      const i0 = Math.floor(prog)
      const i1 = Math.min(pts.length - 1, i0 + 1)
      const f = prog - i0
      const x = pts[i0][0] + (pts[i1][0] - pts[i0][0]) * f
      const y = pts[i0][1] + (pts[i1][1] - pts[i0][1]) * f

      const g = ctx.createRadialGradient(x, y, 0, x, y, 14)
      g.addColorStop(0, "rgba(255,255,255,0.95)")
      g.addColorStop(0.35, "rgba(103,232,249,0.55)")
      g.addColorStop(1, "rgba(34,211,238,0)")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, 14, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  return <Stage draw={draw.current} height="h-72" fps={55} />
}

/** 2. 多层面积：三条叠加半透明面积 */
function LineStackedArea() {
  const sets = useRef([series(34, 1), series(34, 4), series(34, 7)])
  const colors = ["#22d3ee", "#818cf8", "#f472b6"]
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    const padX = 24, padY = 26
    const plotW = w - padX * 2, plotH = h - padY * 2

    sets.current.forEach((data2, si) => {
      const pts: Array<[number, number]> = data2.map((v, i) => {
        const wave = Math.sin(t * 1.1 + i * 0.3 + si) * 4
        return [padX + (i / (data2.length - 1)) * plotW, padY + plotH - v * plotH + wave]
      })

      const g = ctx.createLinearGradient(0, padY, 0, padY + plotH)
      g.addColorStop(0, `${colors[si]}55`)
      g.addColorStop(1, `${colors[si]}00`)
      ctx.fillStyle = g
      ctx.beginPath()
      smoothPath(ctx, pts)
      ctx.lineTo(padX + plotW, padY + plotH)
      ctx.lineTo(padX, padY + plotH)
      ctx.closePath()
      ctx.fill()

      ctx.strokeStyle = colors[si]
      ctx.lineWidth = 1.6
      ctx.beginPath()
      smoothPath(ctx, pts)
      ctx.stroke()
    })
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 3. 粒子轨迹曲线：曲线由粒子组成 */
function LineParticles() {
  const s = useRef(series(40, 5))
  const parts = useRef<Array<{ prog: number; speed: number; size: number }>>([])
  const draw = useRef<DrawFn>((ctx, w, h, _t) => {
    const padX = 26, padY = 28
    const plotW = w - padX * 2, plotH = h - padY * 2
    const n = s.current.length
    const pts: Array<[number, number]> = s.current.map((v, i) => [
      padX + (i / (n - 1)) * plotW,
      padY + plotH - v * plotH,
    ])

    if (parts.current.length === 0) {
      for (let k = 0; k < 260; k++) {
        parts.current.push({
          prog: Math.random(),
          speed: 0.02 + Math.random() * 0.05,
          size: 0.8 + Math.random() * 1.8,
        })
      }
    }

    // 淡淡的参考线
    ctx.strokeStyle = "rgba(90,130,180,0.12)"
    ctx.lineWidth = 1
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.stroke()

    // 粒子沿曲线推进
    ctx.globalCompositeOperation = "lighter"
    for (const p of parts.current) {
      p.prog += p.speed * 0.012
      if (p.prog > 1) p.prog -= 1

      const idx = p.prog * (n - 1)
      const i0 = Math.floor(idx)
      const i1 = Math.min(n - 1, i0 + 1)
      const f = idx - i0
      const x = pts[i0][0] + (pts[i1][0] - pts[i0][0]) * f
      const y = pts[i0][1] + (pts[i1][1] - pts[i0][1]) * f

      const hue = 190 + s.current[i0] * 120
      ctx.fillStyle = `hsla(${hue}, 95%, 72%, 0.75)`
      ctx.beginPath()
      ctx.arc(x, y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = "source-over"
  })
  return <Stage draw={draw.current} height="h-72" fps={55} />
}

/** 4. 3D 透视曲线：多条曲线在深度上排列 */
function LinePerspective() {
  const sets = useRef(Array.from({ length: 6 }, (_, k) => series(30, k * 2 + 1)))
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    const rows = sets.current.length
    const baseY = h * 0.82

    sets.current.forEach((data2, k) => {
      const depth = k / (rows - 1)
      const scaleX = 0.42 + depth * 0.58
      const yOffset = -depth * h * 0.52
      const xOffset = (1 - scaleX) * w * 0.5

      const pts: Array<[number, number]> = data2.map((v, i) => {
        const wave = Math.sin(t * 1.4 + i * 0.35 + k) * 5 * depth
        return [
          xOffset + (i / (data2.length - 1)) * w * scaleX,
          baseY + yOffset - v * h * 0.3 * scaleX + wave,
        ]
      })

      const alpha = 0.25 + depth * 0.75
      const hue = 195 + depth * 120

      if (depth > 0.5) {
        const g = ctx.createLinearGradient(0, baseY + yOffset - h * 0.3, 0, baseY + yOffset)
        g.addColorStop(0, `hsla(${hue}, 90%, 60%, ${alpha * 0.35})`)
        g.addColorStop(1, `hsla(${hue}, 90%, 60%, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        smoothPath(ctx, pts)
        ctx.lineTo(xOffset + w * scaleX, baseY + yOffset)
        ctx.lineTo(xOffset, baseY + yOffset)
        ctx.closePath()
        ctx.fill()
      }

      ctx.strokeStyle = `hsla(${hue}, 92%, ${58 + depth * 18}%, ${alpha})`
      ctx.lineWidth = 0.8 + depth * 1.6
      ctx.beginPath()
      smoothPath(ctx, pts)
      ctx.stroke()
    })
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 5. 实时滚动：数据从右侧流入，历史左移 */
function LineRealtime() {
  const buf = useRef<number[]>(series(70, 3))
  const lastPush = useRef(0)
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    if (t - lastPush.current > 0.14) {
      lastPush.current = t
      const prev = buf.current[buf.current.length - 1] ?? 0.5
      const next = Math.min(0.95, Math.max(0.05, prev + (Math.random() - 0.48) * 0.1))
      buf.current = [...buf.current.slice(1), next]
    }

    const padX = 20, padY = 24
    const plotW = w - padX * 2, plotH = h - padY * 2
    const n = buf.current.length
    const pts: Array<[number, number]> = buf.current.map((v, i) => [
      padX + (i / (n - 1)) * plotW,
      padY + plotH - v * plotH,
    ])

    // 网格
    ctx.strokeStyle = "rgba(90,130,180,0.08)"
    ctx.lineWidth = 1
    for (let k = 0; k <= 4; k++) {
      const y = padY + (k / 4) * plotH
      ctx.beginPath()
      ctx.moveTo(padX, y)
      ctx.lineTo(w - padX, y)
      ctx.stroke()
    }

    const g = ctx.createLinearGradient(0, padY, 0, padY + plotH)
    g.addColorStop(0, "rgba(52,211,153,0.3)")
    g.addColorStop(1, "rgba(52,211,153,0)")
    ctx.fillStyle = g
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.lineTo(w - padX, padY + plotH)
    ctx.lineTo(padX, padY + plotH)
    ctx.closePath()
    ctx.fill()

    ctx.strokeStyle = "#34d399"
    ctx.lineWidth = 1.8
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.stroke()

    // 最右端脉冲点
    const last = pts[pts.length - 1]
    const pulse = 1 + Math.sin(t * 6) * 0.4
    const rg = ctx.createRadialGradient(last[0], last[1], 0, last[0], last[1], 16 * pulse)
    rg.addColorStop(0, "rgba(255,255,255,0.9)")
    rg.addColorStop(0.4, "rgba(52,211,153,0.6)")
    rg.addColorStop(1, "rgba(52,211,153,0)")
    ctx.fillStyle = rg
    ctx.beginPath()
    ctx.arc(last[0], last[1], 16 * pulse, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/** 6. 极坐标曲线：螺旋展开的时序 */
function LinePolar() {
  const s = useRef(series(120, 6))
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2
    const maxR = Math.min(w, h) * 0.4
    const n = s.current.length
    const turns = 2.6

    const pts: Array<[number, number]> = s.current.map((v, i) => {
      const prog = i / n
      const ang = prog * Math.PI * 2 * turns - Math.PI / 2 + t * 0.2
      const r = maxR * (0.1 + prog * 0.9) * (0.86 + v * 0.14)
      return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]
    })

    // 螺旋线分段着色（越靠外越亮）
    ctx.lineWidth = 1.5
    for (let i = 1; i < n; i++) {
      const prog = i / n
      ctx.strokeStyle = `hsla(${195 + prog * 120}, 92%, ${48 + prog * 26}%, ${0.25 + prog * 0.7})`
      ctx.beginPath()
      ctx.moveTo(pts[i - 1][0], pts[i - 1][1])
      ctx.lineTo(pts[i][0], pts[i][1])
      ctx.stroke()
    }

    // 端点光点
    const end = pts[pts.length - 1]
    const g = ctx.createRadialGradient(end[0], end[1], 0, end[0], end[1], 18)
    g.addColorStop(0, "rgba(255,255,255,0.9)")
    g.addColorStop(0.4, "rgba(103,232,249,0.5)")
    g.addColorStop(1, "rgba(103,232,249,0)")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(end[0], end[1], 18, 0, Math.PI * 2)
    ctx.fill()

    // 中心核
    ctx.fillStyle = "rgba(56,189,248,0.35)"
    ctx.beginPath()
    ctx.arc(cx, cy, 5, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 7. 对称面积：上下镜像的面积图 */
function LineMirrorArea() {
  const s = useRef(series(34, 4))
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    const midY = h / 2
    const padX = 24
    const plotW = w - padX * 2
    const n = s.current.length

    const pts: Array<[number, number]> = s.current.map((v, i) => {
      const wave = Math.sin(t * 1.3 + i * 0.28) * 4
      return [padX + (i / (n - 1)) * plotW, midY - (v - 0.5) * h * 0.62 + wave]
    })

    // 上半填充
    const g1 = ctx.createLinearGradient(0, midY - h * 0.32, 0, midY)
    g1.addColorStop(0, "rgba(129,140,248,0.42)")
    g1.addColorStop(1, "rgba(129,140,248,0)")
    ctx.fillStyle = g1
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.lineTo(padX + plotW, midY)
    ctx.lineTo(padX, midY)
    ctx.closePath()
    ctx.fill()

    // 下半（镜像）
    const g2 = ctx.createLinearGradient(0, midY, 0, midY + h * 0.32)
    g2.addColorStop(0, "rgba(244,114,182,0)")
    g2.addColorStop(1, "rgba(244,114,182,0.42)")
    ctx.fillStyle = g2
    ctx.beginPath()
    smoothPath(ctx, pts.map(([x, y]) => [x, midY * 2 - y] as [number, number]))
    ctx.lineTo(padX + plotW, midY)
    ctx.lineTo(padX, midY)
    ctx.closePath()
    ctx.fill()

    // 主线
    ctx.strokeStyle = "#a5b4fc"
    ctx.lineWidth = 1.8
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.stroke()

    // 中轴
    ctx.strokeStyle = "rgba(148,163,184,0.2)"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padX - 8, midY)
    ctx.lineTo(w - padX + 8, midY)
    ctx.stroke()
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 8. 辉光曲线：多重描边 + 模糊光晕 */
function LineGlow() {
  const s = useRef(series(30, 8))
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const padX = 26, padY = 30
    const plotW = w - padX * 2, plotH = h - padY * 2
    const n = s.current.length
    const pts: Array<[number, number]> = s.current.map((v, i) => {
      const bump = Math.sin(t * 1.6 + i * 0.4) * 3
      return [padX + (i / (n - 1)) * plotW, padY + plotH - v * plotH + bump]
    })

    // 找鼠标最近的索引
    let nearIdx = -1
    if (mouse.x > padX - 20) {
      nearIdx = Math.round(((mouse.x - padX) / plotW) * (n - 1))
      nearIdx = Math.max(0, Math.min(n - 1, nearIdx))
    }

    // 外层辉光
    ctx.shadowColor = "#f472b6"
    ctx.shadowBlur = 18
    ctx.strokeStyle = "rgba(244,114,182,0.35)"
    ctx.lineWidth = 5
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.stroke()
    ctx.shadowBlur = 0

    // 内层亮线
    ctx.strokeStyle = "#fbcfe8"
    ctx.lineWidth = 1.8
    ctx.beginPath()
    smoothPath(ctx, pts)
    ctx.stroke()

    // 数据点
    pts.forEach(([x, y], i) => {
      const near = i === nearIdx
      ctx.fillStyle = near ? "#ffffff" : "rgba(251,207,232,0.65)"
      ctx.beginPath()
      ctx.arc(x, y, near ? 4 : 1.8, 0, Math.PI * 2)
      ctx.fill()
      if (near) {
        // 竖直指示线
        ctx.strokeStyle = "rgba(251,207,232,0.4)"
        ctx.lineWidth = 1
        ctx.setLineDash([3, 3])
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x, padY + plotH)
        ctx.stroke()
        ctx.setLineDash([])
        // 数值
        ctx.fillStyle = "#fdf2f8"
        ctx.font = "600 11px ui-monospace, monospace"
        ctx.textAlign = "center"
        ctx.fillText(`${Math.round(s.current[i] * 100)}`, x, y - 10)
      }
    })
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/* ════════════════════════════════════
   饼图 · 8 个
   ════════════════════════════════════ */
const PIE = [0.34, 0.24, 0.18, 0.14, 0.1]

/** 1. 环形同心：多层同心环，每层一个数据集 */
function PieConcentric() {
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const cx = w / 2, cy = h / 2
    const rings = 4
    const baseR = Math.min(w, h) * 0.15

    for (let k = 0; k < rings; k++) {
      const R = baseR + k * 13
      const offset = (k * 0.15 + t * 0.06) % 1
      let acc = offset
      PIE.forEach((v, i) => {
        const start = acc * Math.PI * 2 - Math.PI / 2
        acc += v
        const end = acc * Math.PI * 2 - Math.PI / 2

        const mx = mouse.x - cx, my = mouse.y - cy
        const mouseAng = (Math.atan2(my, mx) + Math.PI * 2) % (Math.PI * 2)
        const gap = 0.02
        const inArc =
          mouseAng > ((start + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2)) + gap &&
          mouseAng < ((end + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2)) - gap &&
          Math.hypot(mx, my) > R - 6 &&
          Math.hypot(mx, my) < R + 6

        ctx.strokeStyle = PALETTE[i % PALETTE.length]
        ctx.lineWidth = inArc ? 11 : 8
        ctx.globalAlpha = inArc ? 1 : 0.55 + k * 0.1
        ctx.beginPath()
        ctx.arc(cx, cy, R, start + gap, end - gap)
        ctx.stroke()
      })
    }
    ctx.globalAlpha = 1

    // 中心数字
    ctx.fillStyle = "#e0f2fe"
    ctx.font = "600 20px ui-monospace, monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("100", cx, cy)
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 2. 分离扇区：悬浮扇区向外偏移 */
function PieExploded() {
  const draw = useRef<DrawFn>((ctx, w, h, _t, mouse) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.3
    const flat = 0.72 // 纵向压扁，做出 3D 倾斜感

    let acc = -Math.PI / 2
    PIE.forEach((v, i) => {
      const start = acc
      acc += v * Math.PI * 2
      const end = acc
      const mid = (start + end) / 2

      const mx = mouse.x - cx, my = (mouse.y - cy) / flat
      const dist = Math.hypot(mx, my)
      const mouseAng = Math.atan2(my, mx)
      const inSlice =
        dist < R * 1.04 &&
        mouseAng > start &&
        mouseAng < end

      const off = inSlice ? 14 : 0
      const ox = Math.cos(mid) * off
      const oy = Math.sin(mid) * off * flat

      const g = ctx.createRadialGradient(cx + ox, cy + oy, R * 0.15, cx + ox, cy + oy, R)
      g.addColorStop(0, `${PALETTE[i]}ff`)
      g.addColorStop(1, `${PALETTE[i]}99`)
      ctx.fillStyle = g

      ctx.beginPath()
      ctx.moveTo(cx + ox, cy + oy)
      ctx.ellipse(cx + ox, cy + oy, R, R * flat, 0, start, end)
      ctx.closePath()
      ctx.fill()

      ctx.strokeStyle = "rgba(5,7,12,0.6)"
      ctx.lineWidth = 1.5
      ctx.stroke()

      // 百分比标签
      if (inSlice) {
        const lr = R * 0.68
        const lx = cx + ox + Math.cos(mid) * lr
        const ly = cy + oy + Math.sin(mid) * lr * flat
        ctx.fillStyle = "rgba(5,7,12,0.85)"
        ctx.font = "600 12px ui-monospace, monospace"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(`${Math.round(v * 100)}%`, lx, ly)
      }
    })

    // 底部投影
    const sg = ctx.createRadialGradient(cx, cy + R * flat * 1.15, 0, cx, cy + R * flat * 1.15, R)
    sg.addColorStop(0, "rgba(56,189,248,0.12)")
    sg.addColorStop(1, "rgba(56,189,248,0)")
    ctx.fillStyle = sg
    ctx.beginPath()
    ctx.ellipse(cx, cy + R * flat * 1.15, R * 0.9, R * flat * 0.3, 0, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 3. 玫瑰图：扇区半径随数值变化 */
function PieRose() {
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.34
    const petals = 24

    const mx = mouse.x - cx, my = mouse.y - cy
    const mouseAng = (Math.atan2(my, mx) + Math.PI * 2) % (Math.PI * 2)

    for (let i = 0; i < petals; i++) {
      const ang = (i / petals) * Math.PI * 2 - Math.PI / 2
      const v = 0.35 + Math.abs(Math.sin(i * 0.7 + t * 0.8)) * 0.65
      const len = R * v

      const hover = Math.abs(((ang - (mouseAng - Math.PI / 2) + Math.PI * 6) % (Math.PI * 2)) - Math.PI) < 0.14

      // 花瓣形状（两端收窄的扇形）
      const halfW = 0.09
      ctx.fillStyle = `hsla(${195 + v * 120}, 88%, ${hover ? 72 : 56}%, ${hover ? 1 : 0.62})`
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, len, ang - halfW, ang + halfW)
      ctx.closePath()
      ctx.fill()

      if (hover) {
        ctx.strokeStyle = "rgba(255,255,255,0.6)"
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }

    // 中心圆
    ctx.fillStyle = "#05070c"
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.12, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = "rgba(103,232,249,0.45)"
    ctx.lineWidth = 1.5
    ctx.stroke()
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 4. 螺旋饼：沿阿基米德螺旋展开 */
function PieSpiral() {
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2
    const maxR = Math.min(w, h) * 0.4
    const turns = 2.2

    let accAngle = 0
    PIE.forEach((v, i) => {
      const sweep = v * Math.PI * 2 * turns
      const steps = 48
      const color = PALETTE[i % PALETTE.length]

      ctx.beginPath()
      for (let k = 0; k <= steps; k++) {
        const prog = k / steps
        const ang = accAngle + sweep * prog - Math.PI / 2 + t * 0.12
        const r = (maxR * (accAngle + sweep * prog)) / (Math.PI * 2 * turns) * 0.92
        const x = cx + Math.cos(ang) * r
        const y = cy + Math.sin(ang) * r
        if (k === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      // 回程沿内圈
      for (let k = steps; k >= 0; k--) {
        const prog = k / steps
        const ang = accAngle + sweep * prog - Math.PI / 2 + t * 0.12
        const rOuter = (maxR * (accAngle + sweep * prog)) / (Math.PI * 2 * turns)
        const rInner = Math.max(0, rOuter - maxR * 0.13)
        const x = cx + Math.cos(ang) * rInner
        const y = cy + Math.sin(ang) * rInner
        ctx.lineTo(x, y)
      }
      ctx.closePath()

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR)
      g.addColorStop(0, `${color}44`)
      g.addColorStop(1, `${color}dd`)
      ctx.fillStyle = g
      ctx.fill()
      ctx.strokeStyle = "rgba(5,7,12,0.5)"
      ctx.lineWidth = 1
      ctx.stroke()

      accAngle += sweep
    })

    // 中心点
    ctx.fillStyle = "#e0f2fe"
    ctx.beginPath()
    ctx.arc(cx, cy, 3, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={40} />
}

/** 5. 粒子饼：扇区用粒子填充 */
function PieParticles() {
  const parts = useRef<Array<{ ang: number; r: number; hue: string; size: number }>>([])
  const draw = useRef<DrawFn>((ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2
    const maxR = Math.min(w, h) * 0.32

    if (parts.current.length === 0) {
      let acc = -Math.PI / 2
      PIE.forEach((v, i) => {
        const start = acc
        const end = acc + v * Math.PI * 2
        acc = end
        const cnt = Math.round(v * 1400)
        for (let k = 0; k < cnt; k++) {
          parts.current.push({
            ang: start + Math.random() * (end - start),
            r: Math.sqrt(Math.random()) * maxR,
            hue: PALETTE[i % PALETTE.length],
            size: 0.7 + Math.random() * 1.3,
          })
        }
      })
    }

    ctx.globalCompositeOperation = "lighter"
    for (const p of parts.current) {
      // 轻微旋转呼吸
      const ang = p.ang + Math.sin(t * 0.6 + p.r * 0.02) * 0.006
      const r = p.r + Math.sin(t * 1.2 + p.ang * 4) * 1.5
      const x = cx + Math.cos(ang) * r
      const y = cy + Math.sin(ang) * r
      const alpha = 0.35 + (r / maxR) * 0.45
      ctx.fillStyle = `${p.hue}${Math.round(alpha * 255).toString(16).padStart(2, "0")}`
      ctx.beginPath()
      ctx.arc(x, y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = "source-over"

    // 中心核
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30)
    g.addColorStop(0, "rgba(255,255,255,0.35)")
    g.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, 30, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/** 6. 3D 倾斜环：椭圆投影 + 双层厚度 */
function PieTilted() {
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.3
    const tilt = 0.55 + Math.sin(t * 0.4) * 0.06
    const thick = 16

    const mx = mouse.x - cx, my = (mouse.y - cy) / tilt
    const mouseAng = Math.atan2(my, mx)
    const mouseDist = Math.hypot(mx, my)

    // 底层（厚度）
    let acc = -Math.PI / 2
    PIE.forEach((v, i) => {
      const start = acc
      acc += v * Math.PI * 2
      const end = acc
      const hover = mouseAng > start && mouseAng < end && mouseDist < R * 1.05
      ctx.fillStyle = `${PALETTE[i]}55`
      ctx.beginPath()
      ctx.ellipse(cx, cy + thick, R, R * tilt, 0, start, end)
      ctx.lineTo(cx, cy + thick)
      ctx.closePath()
      ctx.fill()
      if (hover) {
        // 抬升
        ctx.fillStyle = PALETTE[i]
        ctx.beginPath()
        ctx.ellipse(cx, cy - 4, R, R * tilt, 0, start, end)
        ctx.lineTo(cx, cy - 4)
        ctx.closePath()
        ctx.fill()
      }
    })

    // 顶层
    acc = -Math.PI / 2
    PIE.forEach((v, i) => {
      const start = acc
      acc += v * Math.PI * 2
      const end = acc
      const hover = mouseAng > start && mouseAng < end && mouseDist < R * 1.05

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
      g.addColorStop(0, `${PALETTE[i]}ee`)
      g.addColorStop(1, `${PALETTE[i]}aa`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.ellipse(cx, cy, R, R * tilt, 0, start, end)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = hover ? "rgba(255,255,255,0.8)" : "rgba(5,7,12,0.45)"
      ctx.lineWidth = hover ? 2 : 1
      ctx.stroke()
    })

    // 中性外环
    ctx.strokeStyle = "rgba(148,163,184,0.25)"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.ellipse(cx, cy, R, R * tilt, 0, 0, Math.PI * 2)
    ctx.stroke()
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 7. 玻璃扇区：每片带高光和折射感 */
function PieGlass() {
  const draw = useRef<DrawFn>((ctx, w, h, _t, mouse) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.32
    const mx = mouse.x - cx, my = mouse.y - cy
    const mouseAng = Math.atan2(my, mx)
    const mouseDist = Math.hypot(mx, my)

    let acc = -Math.PI / 2
    PIE.forEach((v, i) => {
      const start = acc
      acc += v * Math.PI * 2
      const end = acc
      const hover = mouseAng > start && mouseAng < end && mouseDist < R
      const r = hover ? R * 1.05 : R

      // 主体
      const g = ctx.createLinearGradient(cx, cy, cx + Math.cos((start + end) / 2) * r, cy + Math.sin((start + end) / 2) * r)
      g.addColorStop(0, `${PALETTE[i]}dd`)
      g.addColorStop(0.7, `${PALETTE[i]}77`)
      g.addColorStop(1, `${PALETTE[i]}33`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.fill()

      // 内层高光弧
      ctx.strokeStyle = "rgba(255,255,255,0.45)"
      ctx.lineWidth = 1.4
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.82, start + 0.06, end - 0.06)
      ctx.stroke()

      // 边缘描边
      ctx.strokeStyle = hover ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.22)"
      ctx.lineWidth = hover ? 1.8 : 1
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.stroke()

      // 放射高光
      const mid = (start + end) / 2
      const hg = ctx.createLinearGradient(cx, cy, cx + Math.cos(mid) * r, cy + Math.sin(mid) * r)
      hg.addColorStop(0, "rgba(255,255,255,0)")
      hg.addColorStop(0.75, "rgba(255,255,255,0.14)")
      hg.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = hg
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, mid - 0.04, mid + 0.04)
      ctx.closePath()
      ctx.fill()
    })

    // 中心玻璃孔
    ctx.fillStyle = "rgba(5,7,12,0.85)"
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.3, 0, Math.PI * 2)
    ctx.fill()
    const cg = ctx.createRadialGradient(cx, cy - R * 0.1, 0, cx, cy, R * 0.3)
    cg.addColorStop(0, "rgba(255,255,255,0.12)")
    cg.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = cg
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.3, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = "rgba(148,163,184,0.35)"
    ctx.lineWidth = 1
    ctx.stroke()
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/** 8. 逐段展开：入场时扇区依次画出 */
function PieReveal() {
  const draw = useRef<DrawFn>((ctx, w, h, t, mouse) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.31
    const total = 2.4 // 总展开时长

    const mx = mouse.x - cx, my = mouse.y - cy
    const mouseAng = Math.atan2(my, mx)
    const mouseDist = Math.hypot(mx, my)

    let acc = -Math.PI / 2
    PIE.forEach((v, i) => {
      const sliceSpan = v * Math.PI * 2
      const startT = (i / PIE.length) * total * 0.6
      const p = Math.min(1, Math.max(0, (t - startT) / (total * 0.5)))
      // easeOutBack
      const e = 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2)

      const start = acc
      const end = acc + sliceSpan * e
      acc += sliceSpan

      const hover = e > 0.95 && mouseAng > start && mouseAng < end && mouseDist < R
      const r = hover ? R * 1.06 : R

      ctx.fillStyle = PALETTE[i % PALETTE.length]
      ctx.globalAlpha = hover ? 1 : 0.88
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.fill()
      ctx.globalAlpha = 1

      ctx.strokeStyle = "rgba(5,7,12,0.55)"
      ctx.lineWidth = 1.4
      ctx.stroke()

      // 标签
      if (e > 0.9) {
        const mid = (start + end) / 2
        const lx = cx + Math.cos(mid) * R * 0.66
        const ly = cy + Math.sin(mid) * R * 0.66
        ctx.fillStyle = "rgba(5,7,12,0.9)"
        ctx.font = "600 11px ui-monospace, monospace"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(`${Math.round(v * 100)}%`, lx, ly)
      }
    })

    // 中心数字
    ctx.fillStyle = "#e0f2fe"
    ctx.font = "600 18px ui-monospace, monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("合计", cx, cy - 7)
    ctx.font = "600 13px ui-monospace, monospace"
    ctx.fillStyle = "rgba(148,163,184,0.7)"
    ctx.fillText("100%", cx, cy + 12)
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/* ════════════════════════════════════
   页面
   ════════════════════════════════════ */
export function ChartStyleSection() {
  return (
    <>
<PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 流光柱" source="柱内光带流动，速度随高度" previewClassName="h-72 p-0" fullWidth>
        <BarGlowFlow />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 镜像柱" source="中轴对称，正负上下分列" previewClassName="h-72 p-0" fullWidth>
        <BarMirror />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 3D 等距柱" source="等距投影 + 三面着色" previewClassName="h-72 p-0" fullWidth>
        <BarIsometric />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 粒子柱" source="柱体由粒子堆成，密度即数值" previewClassName="h-72 p-0" fullWidth>
        <BarParticles />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 弹簧柱" source="easeOutBack 入场 + 循环呼吸" previewClassName="h-72 p-0" fullWidth>
        <BarSpring />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 极坐标柱" source="环形排列 + 跟随鼠标高亮" previewClassName="h-72 p-0" fullWidth>
        <BarRadial />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 瀑布柱" source="堆叠 + 累计连接曲线" previewClassName="h-72 p-0" fullWidth>
        <BarWaterfall />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="柱状 · 玻璃柱" source="多层渐变 + 高光 + 底部反射" previewClassName="h-72 p-0" fullWidth>
        <BarGlass />
      </PreviewCard>

      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 流光折线" source="光点沿路径流动，三重辉光描边" previewClassName="h-72 p-0" fullWidth>
        <LineFlowLight />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 多层面积" source="三条叠加半透明面积，带波浪" previewClassName="h-72 p-0" fullWidth>
        <LineStackedArea />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 粒子轨迹" source="曲线由 260 个粒子沿路径推进" previewClassName="h-72 p-0" fullWidth>
        <LineParticles />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 3D 透视" source="六条曲线在深度上排列" previewClassName="h-72 p-0" fullWidth>
        <LinePerspective />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 实时滚动" source="数据从右流入，最右端脉冲" previewClassName="h-72 p-0" fullWidth>
        <LineRealtime />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 极坐标螺旋" source="螺旋展开 + 分段着色" previewClassName="h-72 p-0" fullWidth>
        <LinePolar />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 对称面积" source="上下镜像的双色面积" previewClassName="h-72 p-0" fullWidth>
        <LineMirrorArea />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="曲线 · 辉光曲线" source="模糊光晕 + 跟随鼠标的十字指示" previewClassName="h-72 p-0" fullWidth>
        <LineGlow />
      </PreviewCard>

      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 同心环" source="四层同心环，逐层旋转" previewClassName="h-72 p-0" fullWidth>
        <PieConcentric />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 分离扇区" source="悬浮扇区向外弹出 + 3D 倾斜" previewClassName="h-72 p-0" fullWidth>
        <PieExploded />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 玫瑰图" source="扇区半径随数值，24 瓣" previewClassName="h-72 p-0" fullWidth>
        <PieRose />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 螺旋饼" source="沿阿基米德螺旋展开" previewClassName="h-72 p-0" fullWidth>
        <PieSpiral />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 粒子饼" source="扇区由 1400 个粒子填充" previewClassName="h-72 p-0" fullWidth>
        <PieParticles />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 3D 倾斜环" source="椭圆投影 + 双层厚度，悬浮抬升" previewClassName="h-72 p-0" fullWidth>
        <PieTilted />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 玻璃扇区" source="渐变 + 内层高光弧 + 玻璃中心孔" previewClassName="h-72 p-0" fullWidth>
        <PieGlass />
      </PreviewCard>
      <PreviewCard group="发光 / 粒子 / 3D" title="饼图 · 逐段展开" source="easeOutBack 依次画出扇区" previewClassName="h-72 p-0" fullWidth>
        <PieReveal />
      </PreviewCard>
    </>
  )
}
