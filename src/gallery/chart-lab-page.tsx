import { useRef, useEffect, useState } from "react"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

/* ─────────────────────────────────────────────
   通用画布：懒启动 + DPR 夹 2x + 帧率节流
   ───────────────────────────────────────────── */
function Stage({
  draw,
  height = "h-72",
  fps = 50,
}: {
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void
  height?: string
  fps?: number
}) {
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
    <div ref={box} className={`${height} w-full overflow-hidden rounded-lg bg-[#05070c]`}>
      <canvas ref={cvs} className="block h-full w-full" />
    </div>
  )
}

/** 生成一段带趋势 + 噪声的时序 */
function makeSeries(n: number, seed = 1) {
  const out: number[] = []
  let v = 0.45
  for (let i = 0; i < n; i++) {
    v += Math.sin(i * 0.31 + seed) * 0.05 + Math.cos(i * 0.13 + seed * 2) * 0.03 + (Math.random() - 0.5) * 0.04
    v = Math.min(1, Math.max(0.05, v))
    out.push(v)
  }
  return out
}

/* ══════════════════════════════════════════
   1. 数据瀑布流 —— 数值密度映射成下落粒子
   ══════════════════════════════════════════ */
function DataWaterfall() {
  const parts = useRef<Array<{ x: number; y: number; v: number; hue: number }>>([])
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    // 拖尾：半透明覆盖而不是 clear
    ctx.fillStyle = "rgba(5,7,12,0.14)"
    ctx.fillRect(0, 0, w, h)

    // 每秒生成新的一批粒子，密度随时间变化
    const target = 140
    const colShift = (t * 0.6) % 1
    while (parts.current.length < target) {
      parts.current.push({
        x: Math.random() * w,
        y: -10,
        v: 0.6 + Math.random() * 1.9,
        hue: 190 + Math.random() * 150,
      })
    }

    ctx.globalCompositeOperation = "lighter"
    for (const p of parts.current) {
      // 颜色随纵向位置变化，形成"瀑布分层"
      const hue = (p.hue + colShift * 90) % 360
      ctx.fillStyle = `hsla(${hue}, 92%, 66%, ${0.35 + p.v * 0.15})`
      ctx.fillRect(p.x, p.y, 1.4, 6 + p.v * 5)
      p.y += p.v * 3.2
      if (p.y > h + 12) {
        p.y = -10 - Math.random() * 40
        p.x = Math.random() * w
        p.v = 0.6 + Math.random() * 1.9
        p.hue = 190 + Math.random() * 150
      }
    }
    ctx.globalCompositeOperation = "source-over"

    // 底部汇聚光带
    const g = ctx.createLinearGradient(0, h - 60, 0, h)
    g.addColorStop(0, "rgba(34,211,238,0)")
    g.addColorStop(1, "rgba(34,211,238,0.16)")
    ctx.fillStyle = g
    ctx.fillRect(0, h - 60, w, 60)
  })
  return <Stage draw={draw.current} height="h-72" fps={55} />
}

/* ══════════════════════════════════════════
   2. 频谱地形 —— 频率 × 时间 → 高度，等距投影
   ══════════════════════════════════════════ */
function SpectrumTerrain() {
  const rows = useRef<number[][]>([])
  const lastStep = useRef(0)
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const cols = 52
    const depth = 40
    if (rows.current.length === 0) {
      for (let i = 0; i < depth; i++) {
        rows.current.push(Array.from({ length: cols }, () => Math.random() * 0.3))
      }
    }

    // 每帧推进一行（用时间量化控制推进速度）
    const step = Math.floor(t * 22)
    if (step > lastStep.current) {
      lastStep.current = step
      const next = Array.from({ length: cols }, (_, i) => {
        const f = i / cols
        return (
          Math.abs(Math.sin(t * 2.2 + f * 9)) * 0.45 +
          Math.abs(Math.sin(t * 1.1 - f * 5)) * 0.3 +
          Math.random() * 0.12
        )
      })
      rows.current.shift()
      rows.current.push(next)
    }

    const cw = w / (cols + depth * 0.42)
    const ch = cw * 0.55
    const ox = w * 0.5 - (cols * cw) / 2
    const oy = h * 0.7

    // 从远到近绘制（保证遮挡）
    for (let d = depth - 1; d >= 0; d--) {
      const row = rows.current[d]
      if (!row) continue
      const dz = (depth - 1 - d) / depth
      for (let i = 0; i < cols; i++) {
        const v = row[i]
        const height = v * h * 0.42
        const x = ox + (i - d * 0.42) * cw
        const y = oy + (i + d) * ch * 0.5 - height

        const depthFade = 1 - dz * 0.72
        const hue = 195 + v * 110
        const lum = 24 + v * 42

        // 顶面
        ctx.fillStyle = `hsla(${hue}, 88%, ${lum}%, ${depthFade})`
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + cw * 0.5, y + ch * 0.5)
        ctx.lineTo(x, y + ch)
        ctx.lineTo(x - cw * 0.5, y + ch * 0.5)
        ctx.closePath()
        ctx.fill()

        // 侧面（立体感）
        ctx.fillStyle = `hsla(${hue}, 80%, ${lum * 0.42}%, ${depthFade * 0.9})`
        ctx.beginPath()
        ctx.moveTo(x - cw * 0.5, y + ch * 0.5)
        ctx.lineTo(x, y + ch)
        ctx.lineTo(x, y + ch + height * 0.65)
        ctx.lineTo(x - cw * 0.5, y + ch * 0.5 + height * 0.65)
        ctx.closePath()
        ctx.fill()
      }
    }
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/* ══════════════════════════════════════════
   3. 关系星云 —— 3D 力导向，canvas 2D 模拟透视
   ══════════════════════════════════════════ */
type Node3 = { x: number; y: number; z: number; vx: number; vy: number; vz: number; hue: number; r: number }

function RelationshipNebula() {
  const nodes = useRef<Node3[]>([])
  const edges = useRef<Array<[number, number]>>([])

  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    if (nodes.current.length === 0) {
      const N = 70
      for (let i = 0; i < N; i++) {
        const ph = Math.acos(2 * Math.random() - 1)
        const th = Math.random() * Math.PI * 2
        const r = 0.6 + Math.random() * 0.5
        nodes.current.push({
          x: Math.sin(ph) * Math.cos(th) * r,
          y: Math.cos(ph) * r,
          z: Math.sin(ph) * Math.sin(th) * r,
          vx: 0, vy: 0, vz: 0,
          hue: 190 + Math.random() * 140,
          r: 1.5 + Math.random() * 2.2,
        })
      }
      // 每个节点连最近 2 个
      for (let i = 0; i < N; i++) {
        const a = nodes.current[i]
        const near = nodes.current
          .map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2] as [number, number])
          .filter(([j]) => j !== i)
          .sort((p, q) => p[1] - q[1])
          .slice(0, 2)
        for (const [j] of near) {
          if (!edges.current.some(([p, q]) => (p === i && q === j) || (p === j && q === i))) {
            edges.current.push([i, j])
          }
        }
      }
    }

    // 缓慢旋转
    const ry = t * 0.24
    const rx = Math.sin(t * 0.3) * 0.35
    const cosY = Math.cos(ry), sinY = Math.sin(ry)
    const cosX = Math.cos(rx), sinX = Math.sin(rx)

    const project = (n: Node3) => {
      // Y 轴旋转
      let x = n.x * cosY - n.z * sinY
      let z = n.x * sinY + n.z * cosY
      // X 轴旋转
      const y2 = n.y * cosX - z * sinX
      z = n.y * sinX + z * cosX
      const scale = Math.min(w, h) * 0.32
      const persp = 1 / (1.9 - z * 0.75)
      return {
        sx: w / 2 + x * scale * persp,
        sy: h / 2 + y2 * scale * persp,
        sz: z,
        persp,
      }
    }

    const pts = nodes.current.map(project)

    // 连线（按深度排序，远的先画）
    const sorted = edges.current
      .map(([i, j]) => ({ i, j, z: (pts[i].sz + pts[j].sz) / 2 }))
      .sort((a, b) => a.z - b.z)

    for (const { i, j } of sorted) {
      const a = pts[i], b = pts[j]
      const depth = (a.sz + b.sz) / 2
      const alpha = Math.max(0.04, 0.28 - Math.abs(depth) * 0.2)
      ctx.strokeStyle = `hsla(200, 90%, 68%, ${alpha})`
      ctx.lineWidth = 0.7
      ctx.beginPath()
      ctx.moveTo(a.sx, a.sy)
      ctx.lineTo(b.sx, b.sy)
      ctx.stroke()
    }

    // 节点（按深度排序，近的后画）
    const order = pts.map((p, i) => ({ i, z: p.sz })).sort((a, b) => a.z - b.z)
    ctx.globalCompositeOperation = "lighter"
    for (const { i } of order) {
      const p = pts[i]
      const n = nodes.current[i]
      const size = n.r * p.persp * 2.6
      const g = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, size * 2.4)
      g.addColorStop(0, `hsla(${n.hue}, 95%, 74%, ${0.55 + p.persp * 0.35})`)
      g.addColorStop(0.4, `hsla(${n.hue}, 95%, 62%, ${0.18 + p.persp * 0.15})`)
      g.addColorStop(1, `hsla(${n.hue}, 95%, 60%, 0)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(p.sx, p.sy, size * 2.4, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = "source-over"
  })
  return <Stage draw={draw.current} height="h-72" fps={50} />
}

/* ══════════════════════════════════════════
   4. 时间螺旋 —— 螺旋线展开时间序列
   ══════════════════════════════════════════ */
function TimeSpiral() {
  const data = useRef(makeSeries(180, 3))
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const cx = w / 2, cy = h / 2
    const maxR = Math.min(w, h) * 0.4
    const n = data.current.length
    const turns = 3.2

    // 每 1.6 秒推进一个数据点
    const idx = Math.floor(t * 7) % n

    ctx.lineCap = "round"
    for (let i = 0; i < n; i++) {
      const v = data.current[i]
      // 螺旋参数：角度随索引增大，半径也随之增大
      const prog = i / n
      const ang = prog * Math.PI * 2 * turns - Math.PI / 2 + t * 0.18
      const r = maxR * (0.12 + prog * 0.88) * (0.82 + v * 0.18)

      const x = cx + Math.cos(ang) * r
      const y = cy + Math.sin(ang) * r

      // 当前指针高亮
      const isNow = i === idx
      const dist = Math.min(Math.abs(i - idx), n - Math.abs(i - idx))
      const glow = Math.max(0, 1 - dist / 26)

      if (i > 0) {
        const pv = data.current[i - 1]
        const pa = ((i - 1) / n) * Math.PI * 2 * turns - Math.PI / 2 + t * 0.18
        const pr = maxR * (0.12 + ((i - 1) / n) * 0.88) * (0.82 + pv * 0.18)
        const px = cx + Math.cos(pa) * pr
        const py = cy + Math.sin(pa) * pr

        const hue = 190 + v * 130
        ctx.strokeStyle = `hsla(${hue}, 90%, ${isNow ? 82 : 58 + glow * 18}%, ${0.18 + glow * 0.62})`
        ctx.lineWidth = 0.8 + glow * 2.8
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(x, y)
        ctx.stroke()
      }

      // 数据点
      if (glow > 0.15) {
        ctx.fillStyle = `hsla(${190 + v * 130}, 95%, 72%, ${glow * 0.8})`
        ctx.beginPath()
        ctx.arc(x, y, 0.8 + glow * 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // 中心读数
    const cur = data.current[idx] ?? 0
    ctx.fillStyle = "#dff3ff"
    ctx.font = "600 22px ui-monospace, monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText((cur * 100).toFixed(1), cx, cy)

    // 放射刻度
    ctx.strokeStyle = "rgba(90,130,180,0.12)"
    ctx.lineWidth = 1
    for (let k = 1; k <= 4; k++) {
      ctx.beginPath()
      ctx.arc(cx, cy, maxR * (k / 4), 0, Math.PI * 2)
      ctx.stroke()
    }
  })
  return <Stage draw={draw.current} height="h-72" fps={45} />
}

/* ══════════════════════════════════════════
   5. 密度声纹 —— 环形频谱 + 波形叠加
   ══════════════════════════════════════════ */
function DensityVoiceprint() {
  const bars = useRef<number[]>([])
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const cx = w / 2
    const cy = h * 0.58
    const n = 96
    if (bars.current.length !== n) bars.current = new Array(n).fill(0)

    for (let i = 0; i < n; i++) {
      const target =
        Math.abs(Math.sin(i * 0.21 + t * 2.4)) * 0.5 +
        Math.abs(Math.sin(i * 0.07 - t * 1.1)) * 0.32 +
        Math.abs(Math.sin(i * 0.63 + t * 4.2)) * 0.18
      bars.current[i] += (target - bars.current[i]) * 0.2
    }

    const R = Math.min(w, h) * 0.2
    const maxLen = Math.min(w, h) * 0.26

    // 中心波形（横向）
    ctx.strokeStyle = "rgba(120,220,255,0.5)"
    ctx.lineWidth = 1.4
    ctx.beginPath()
    for (let x = 0; x <= w; x += 3) {
      const v =
        Math.sin((x / w) * 22 + t * 3.2) * 0.35 +
        Math.sin((x / w) * 47 - t * 1.8) * 0.2
      const y = cy + v * maxLen * 0.42
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()

    // 环形频谱（下半环）
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI - Math.PI
      const v = bars.current[i]
      const len = 6 + v * maxLen

      const x1 = cx + Math.cos(ang) * R
      const y1 = cy + Math.sin(ang) * R * 0.55
      const x2 = cx + Math.cos(ang) * (R + len)
      const y2 = cy + Math.sin(ang) * (R + len) * 0.55

      const hue = 185 + v * 145
      ctx.strokeStyle = `hsl(${hue}, 92%, ${52 + v * 22}%)`
      ctx.lineWidth = 3
      ctx.lineCap = "round"
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }

    // 内弧
    ctx.strokeStyle = "rgba(120,200,255,0.45)"
    ctx.lineWidth = 1.4
    ctx.beginPath()
    ctx.arc(cx, cy, R - 3, Math.PI, Math.PI * 2)
    ctx.stroke()

    // 中心光
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6)
    g.addColorStop(0, "rgba(140,220,255,0.28)")
    g.addColorStop(1, "rgba(80,140,220,0)")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, R * 1.6, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={55} />
}

/* ══════════════════════════════════════════
   6. 流向场 —— 粒子沿向量场流动，颜色表示强度
   ══════════════════════════════════════════ */
function FlowVectorField() {
  const parts = useRef<Array<{ x: number; y: number; life: number; hue: number }>>([])
  const trails = useRef<Array<Array<[number, number]>>>([])
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    ctx.fillStyle = "rgba(5,7,12,0.09)"
    ctx.fillRect(0, 0, w, h)

    const N = 700
    if (parts.current.length === 0) {
      for (let i = 0; i < N; i++) {
        parts.current.push({ x: Math.random() * w, y: Math.random() * h, life: 120 + Math.random() * 200, hue: 180 + Math.random() * 140 })
      }
      trails.current = parts.current.map(() => [])
    }

    // 向量场：两个旋转中心 + 噪声
    const field = (x: number, y: number) => {
      const cx1 = w * 0.32, cy1 = h * 0.42
      const cx2 = w * 0.7, cy2 = h * 0.62
      const d1x = x - cx1, d1y = y - cy1
      const d2x = x - cx2, d2y = y - cy2
      const r1 = Math.hypot(d1x, d1y) + 30
      const r2 = Math.hypot(d2x, d2y) + 30
      // 绕中心旋转 + 向外推
      const vx = (-d1y / r1) * 1.4 + (d1x / r1) * 0.3 + (-d2y / r2) * 0.9 + (d2x / r2) * 0.2
      const vy = (d1x / r1) * 1.4 + (d1y / r1) * 0.3 + (d2x / r2) * 0.9 + (d2y / r2) * 0.2
      return [vx + Math.sin(y * 0.02 + t) * 0.3, vy + Math.cos(x * 0.02 - t) * 0.3]
    }

    ctx.globalCompositeOperation = "lighter"
    ctx.lineCap = "round"
    for (let i = 0; i < N; i++) {
      const p = parts.current[i]
      const [vx, vy] = field(p.x, p.y)
      const nx = p.x + vx * 1.5
      const ny = p.y + vy * 1.5

      const trail = trails.current[i]
      trail.push([nx, ny])
      if (trail.length > 14) trail.shift()

      if (trail.length > 2) {
        for (let k = 1; k < trail.length; k++) {
          const a = k / trail.length
          ctx.strokeStyle = `hsla(${p.hue}, 92%, 66%, ${a * 0.45})`
          ctx.lineWidth = a * 1.5
          ctx.beginPath()
          ctx.moveTo(trail[k - 1][0], trail[k - 1][1])
          ctx.lineTo(trail[k][0], trail[k][1])
          ctx.stroke()
        }
      }

      p.x = nx; p.y = ny; p.life--
      if (p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20 || p.life < 0) {
        p.x = Math.random() * w; p.y = Math.random() * h
        p.life = 120 + Math.random() * 200
        p.hue = 180 + Math.random() * 140
        trails.current[i] = []
      }
    }
    ctx.globalCompositeOperation = "source-over"
  })
  return <Stage draw={draw.current} height="h-72" fps={55} />
}

/* ══════════════════════════════════════════
   7. 蜂群分布 —— 分类散点，避让排列
   ══════════════════════════════════════════ */
function Beeswarm() {
  const pts = useRef<Array<{ cat: number; v: number; r: number; hue: number }>>([])
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    if (pts.current.length === 0) {
      const cats = 6
      for (let c = 0; c < cats; c++) {
        const cnt = 40 + Math.floor(Math.random() * 40)
        for (let i = 0; i < cnt; i++) {
          // 每个分类一个正态分布中心
          const center = 0.18 + c * 0.13
          const v = Math.min(0.98, Math.max(0.02, center + (Math.random() - 0.5) * 0.3))
          pts.current.push({ cat: c, v, r: 1.6 + Math.random() * 2.4, hue: 195 + c * 26 })
        }
      }
    }

    const padX = 40
    const plotW = w - padX * 2
    const rowH = h / 7

    // 按分类分行，行内按值排列并垂直避让
    const bins: Array<Array<{ x: number; y: number; r: number; hue: number }>> = Array.from({ length: 6 }, () => [])
    for (const p of pts.current) {
      const x = padX + ((p.v - 0.02) / 0.96) * plotW
      const arr = bins[p.cat]
      if (!arr) continue
      // 避让：在同列已有里找空位
      let y = rowH * (p.cat + 0.5)
      let dir = 1
      let step = 0
      while (arr.some((q) => Math.abs(q.x - x) < p.r + q.r && Math.abs(q.y - y) < p.r + q.r) && step < 40) {
        step++
        y = rowH * (p.cat + 0.5) + dir * step * p.r * 1.7
        dir = -dir
      }
      arr.push({ x, y, r: p.r, hue: p.hue })
    }

    // 行参考线
    ctx.strokeStyle = "rgba(90,130,180,0.1)"
    ctx.lineWidth = 1
    for (let c = 0; c < 6; c++) {
      ctx.beginPath()
      ctx.moveTo(padX, rowH * (c + 0.5))
      ctx.lineTo(w - padX, rowH * (c + 0.5))
      ctx.stroke()
    }

    // 点（带呼吸）
    ctx.globalCompositeOperation = "lighter"
    for (const arr of bins) {
      for (const p of arr) {
        const pulse = 0.75 + Math.sin(t * 2 + p.x * 0.05) * 0.25
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3)
        g.addColorStop(0, `hsla(${p.hue}, 95%, 72%, ${0.65 * pulse})`)
        g.addColorStop(0.5, `hsla(${p.hue}, 95%, 60%, ${0.18 * pulse})`)
        g.addColorStop(1, `hsla(${p.hue}, 95%, 60%, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalCompositeOperation = "source-over"
  })
  return <Stage draw={draw.current} height="h-72" fps={40} />
}

/* ══════════════════════════════════════════
   8. 弦图 —— 类别之间的流量关系
   ══════════════════════════════════════════ */
function ChordDiagram() {
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.33
    const n = 8
    const colors = ["#22d3ee", "#818cf8", "#f472b6", "#fbbf24", "#34d399", "#f43f5e", "#a78bfa", "#38bdf8"]

    // 固定的流量矩阵（对称）
    const flow = [
      [0, 0.8, 0.4, 0.2, 0.6, 0.3, 0.1, 0.5],
      [0.8, 0, 0.5, 0.7, 0.2, 0.4, 0.6, 0.1],
      [0.4, 0.5, 0, 0.9, 0.3, 0.2, 0.5, 0.4],
      [0.2, 0.7, 0.9, 0, 0.4, 0.6, 0.2, 0.3],
      [0.6, 0.2, 0.3, 0.4, 0, 0.8, 0.4, 0.2],
      [0.3, 0.4, 0.2, 0.6, 0.8, 0, 0.3, 0.7],
      [0.1, 0.6, 0.5, 0.2, 0.4, 0.3, 0, 0.5],
      [0.5, 0.1, 0.4, 0.3, 0.2, 0.7, 0.5, 0],
    ]

    const angOf = (i: number) => (i / n) * Math.PI * 2 - Math.PI / 2 + Math.sin(t * 0.2) * 0.06

    // 弦（贝塞尔曲线，从弧到弧）
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const f = flow[i]?.[j] ?? 0
        if (f < 0.35) continue
        const a1 = angOf(i), a2 = angOf(j)
        const x1 = cx + Math.cos(a1) * R, y1 = cy + Math.sin(a1) * R
        const x2 = cx + Math.cos(a2) * R, y2 = cy + Math.sin(a2) * R
        // 控制点朝圆心收缩，形成丝带
        const mx = cx + (Math.cos(a1) + Math.cos(a2)) * R * 0.16
        const my = cy + (Math.sin(a1) + Math.sin(a2)) * R * 0.16

        const grad = ctx.createLinearGradient(x1, y1, x2, y2)
        grad.addColorStop(0, `${colors[i]}${Math.round(f * 140).toString(16).padStart(2, "0")}`)
        grad.addColorStop(1, `${colors[j]}${Math.round(f * 140).toString(16).padStart(2, "0")}`)

        ctx.strokeStyle = grad
        ctx.lineWidth = 1 + f * 5
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.quadraticCurveTo(mx, my, x2, y2)
        ctx.stroke()
      }
    }

    // 外弧段（每个类别一段）
    for (let i = 0; i < n; i++) {
      const a0 = angOf(i) - 0.13
      const a1 = angOf(i) + 0.13
      ctx.strokeStyle = colors[i]
      ctx.lineWidth = 7
      ctx.lineCap = "butt"
      ctx.beginPath()
      ctx.arc(cx, cy, R, a0, a1)
      ctx.stroke()
    }

    // 中心辉光
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.3)
    g.addColorStop(0, "rgba(80,180,255,0.1)")
    g.addColorStop(1, "rgba(80,180,255,0)")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2)
    ctx.fill()
  })
  return <Stage draw={draw.current} height="h-72" fps={40} />
}

export function ChartLabPage() {
  return (
    <GalleryPage
      id="chart-lab"
      kicker="数据"
      title="图表实验室"
      note="8 个实验性数据可视化：数据瀑布流、频谱地形、关系星云、时间螺旋、密度声纹、流向场、蜂群分布、弦图。全部 canvas 2D 实时计算，零图表库依赖。"
    >
      <PreviewCard title="数据瀑布流" source="密度映射下落粒子 + 深度着色" previewClassName="h-72 p-0" fullWidth>
        <DataWaterfall />
      </PreviewCard>

      <PreviewCard title="频谱地形" source="频率 × 时间 → 高度，等距投影" previewClassName="h-72 p-0" fullWidth>
        <SpectrumTerrain />
      </PreviewCard>

      <PreviewCard title="关系星云" source="3D 力导向 + 透视投影" previewClassName="h-72 p-0" fullWidth>
        <RelationshipNebula />
      </PreviewCard>

      <PreviewCard title="时间螺旋" source="极坐标螺旋展开时序" previewClassName="h-72 p-0" fullWidth>
        <TimeSpiral />
      </PreviewCard>

      <PreviewCard title="密度声纹" source="环形频谱 + 中心波形" previewClassName="h-72 p-0" fullWidth>
        <DensityVoiceprint />
      </PreviewCard>

      <PreviewCard title="流向场" source="双旋涡向量场 + 拖尾" previewClassName="h-72 p-0" fullWidth>
        <FlowVectorField />
      </PreviewCard>

      <PreviewCard title="蜂群分布" source="分类散点垂直避让" previewClassName="h-72 p-0" fullWidth>
        <Beeswarm />
      </PreviewCard>

      <PreviewCard title="弦图" source="8 类别流量丝带" previewClassName="h-72 p-0" fullWidth>
        <ChordDiagram />
      </PreviewCard>
    </GalleryPage>
  )
}
