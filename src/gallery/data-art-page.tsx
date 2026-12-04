import { useRef, useEffect, useState } from "react"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

/** 统一的画布舞台：等进视口才启动动画，减少后台 CPU 占用 */
function CanvasStage({
  draw,
  height = "h-80",
  fps = 60,
}: {
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void
  height?: string
  fps?: number
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const cvs = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = wrap.current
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

    // 2x 上限，避免 Retina 屏 4 倍像素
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
    <div ref={wrap} className={`${height} w-full overflow-hidden rounded-lg bg-[#05070c]`}>
      <canvas ref={cvs} className="block h-full w-full" />
    </div>
  )
}

// ══════════════════════════════════════════
// 1. 力导向星云：节点互相吸引 + 斥力，实时演化
// ══════════════════════════════════════════
type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: number }

function useForceGraph(count = 110) {
  const nodes = useRef<Node[]>([])
  const links = useRef<Array<[number, number]>>([])
  const inited = useRef(false)

  if (!inited.current) {
    inited.current = true
    const arr: Node[] = []
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        vx: 0, vy: 0,
        r: 1 + Math.random() * 2.4,
        hue: 190 + Math.random() * 120,
      })
    }
    // 每个节点连到最近的几个，形成簇
    const ls: Array<[number, number]> = []
    for (let i = 0; i < count; i++) {
      const dists = arr
        .map((n, j) => [j, Math.hypot(n.x - arr[i].x, n.y - arr[i].y)] as [number, number])
        .filter(([j]) => j !== i)
        .sort((a, b) => a[1] - b[1])
      for (let k = 0; k < 2; k++) {
        if (dists[k] && !ls.some(([a, b]) => (a === i && b === dists[k][0]) || (a === dists[k][0] && b === i))) {
          ls.push([i, dists[k][0]])
        }
      }
    }
    nodes.current = arr
    links.current = ls
  }
  return { nodes, links }
}

function ForceGraph() {
  const { nodes, links } = useForceGraph(110)
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const cx = w / 2, cy = h / 2
    const scale = Math.min(w, h) * 0.42
    const ns = nodes.current

    // 物理步进
    for (let i = 0; i < ns.length; i++) {
      const a = ns[i]
      let fx = 0, fy = 0
      // 斥力
      for (let j = 0; j < ns.length; j++) {
        if (i === j) continue
        const b = ns[j]
        const dx = a.x - b.x, dy = a.y - b.y
        const d2 = dx * dx + dy * dy + 0.01
        const f = 0.0006 / d2
        fx += dx * f; fy += dy * f
      }
      // 向心力（防止散开）
      fx -= a.x * 0.0035
      fy -= a.y * 0.0035
      // 慢速呼吸扰动
      fx += Math.sin(t * 0.6 + i) * 0.00012
      fy += Math.cos(t * 0.5 + i * 1.3) * 0.00012

      a.vx = (a.vx + fx) * 0.92
      a.vy = (a.vy + fy) * 0.92
      a.x += a.vx
      a.y += a.vy
    }

    // 连线
    ctx.lineWidth = 0.6
    for (const [i, j] of links.current) {
      const a = ns[i], b = ns[j]
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      const alpha = Math.max(0, 0.28 - d * 0.12)
      ctx.strokeStyle = `hsla(200, 90%, 70%, ${alpha})`
      ctx.beginPath()
      ctx.moveTo(cx + a.x * scale, cy + a.y * scale)
      ctx.lineTo(cx + b.x * scale, cy + b.y * scale)
      ctx.stroke()
    }

    // 节点（带辉光）
    ctx.globalCompositeOperation = "lighter"
    for (const n of ns) {
      const px = cx + n.x * scale
      const py = cy + n.y * scale
      const g = ctx.createRadialGradient(px, py, 0, px, py, n.r * 6)
      g.addColorStop(0, `hsla(${n.hue}, 95%, 72%, 0.95)`)
      g.addColorStop(0.35, `hsla(${n.hue}, 95%, 60%, 0.35)`)
      g.addColorStop(1, "hsla(200, 90%, 60%, 0)")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(px, py, n.r * 6, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = "source-over"
  })
  return <CanvasStage draw={draw.current} height="h-80" fps={50} />
}

// ══════════════════════════════════════════
// 2. 流场粒子：curl noise 生成有机流线
// ══════════════════════════════════════════
function FlowField() {
  const parts = useRef<Array<{ x: number; y: number; life: number; hue: number }>>([])
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    // 拖尾：用半透明黑覆盖而不是 clear
    ctx.fillStyle = "rgba(5, 7, 12, 0.08)"
    ctx.fillRect(0, 0, w, h)

    if (parts.current.length === 0) {
      for (let i = 0; i < 900; i++) {
        parts.current.push({
          x: Math.random() * w,
          y: Math.random() * h,
          life: Math.random() * 300,
          hue: 170 + Math.random() * 140,
        })
      }
    }

    // 流场：多个正弦叠加模拟 curl noise
    const field = (x: number, y: number) => {
      const a =
        Math.sin(x * 0.004 + t * 0.3) * Math.cos(y * 0.005 - t * 0.2) +
        Math.sin((x + y) * 0.003 + t * 0.15) * 0.6
      return a * Math.PI * 2
    }

    ctx.globalCompositeOperation = "lighter"
    for (const p of parts.current) {
      const ang = field(p.x, p.y)
      const speed = 1.6
      const nx = p.x + Math.cos(ang) * speed
      const ny = p.y + Math.sin(ang) * speed

      ctx.strokeStyle = `hsla(${p.hue}, 92%, 65%, 0.55)`
      ctx.lineWidth = 1.1
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(nx, ny)
      ctx.stroke()

      p.x = nx; p.y = ny
      p.life -= 1

      // 出界或寿命尽，重置
      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h || p.life < 0) {
        p.x = Math.random() * w
        p.y = Math.random() * h
        p.life = 200 + Math.random() * 200
        p.hue = 170 + Math.random() * 140
      }
    }
    ctx.globalCompositeOperation = "source-over"
  })
  return <CanvasStage draw={draw.current} height="h-80" fps={60} />
}

// ══════════════════════════════════════════
// 3. 数据地形：等距投影的 3D 高度图
// ══════════════════════════════════════════
function DataTerrain() {
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const cols = 44, rows = 26
    const cw = w / (cols + rows * 0.5)
    const ch = cw * 0.5
    const originX = w / 2
    const originY = h * 0.62

    // 生成高度：双层正弦 + 噪声
    const heightAt = (i: number, j: number) => {
      const x = i / cols, y = j / rows
      const v =
        Math.sin(x * 7 + t * 0.5) * Math.cos(y * 6 - t * 0.3) * 0.5 +
        Math.sin((x + y) * 11 + t * 0.9) * 0.22 +
        Math.sin(x * 19 - t * 1.4) * 0.1
      return v * 34 + 14
    }

    // 从远到近画，保证遮挡正确
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const hh = heightAt(i, j)
        // 等距投影
        const sx = originX + (i - j * 0.5) * cw - cols * cw * 0.25
        const sy = originY + (i + j) * ch * 0.5 - hh

        const depth = j / rows
        const hue = 195 + depth * 90
        const lum = 28 + hh * 0.9

        // 顶面
        ctx.fillStyle = `hsl(${hue}, 78%, ${lum}%)`
        ctx.beginPath()
        ctx.moveTo(sx, sy)
        ctx.lineTo(sx + cw * 0.5, sy + ch * 0.5)
        ctx.lineTo(sx, sy + ch)
        ctx.lineTo(sx - cw * 0.5, sy + ch * 0.5)
        ctx.closePath()
        ctx.fill()

        // 侧面（立体感）
        ctx.fillStyle = `hsl(${hue}, 70%, ${lum * 0.45}%)`
        ctx.beginPath()
        ctx.moveTo(sx - cw * 0.5, sy + ch * 0.5)
        ctx.lineTo(sx, sy + ch)
        ctx.lineTo(sx, sy + ch + hh * 0.55)
        ctx.lineTo(sx - cw * 0.5, sy + ch * 0.5 + hh * 0.55)
        ctx.closePath()
        ctx.fill()

        // 网格描边
        ctx.strokeStyle = `hsla(${hue}, 90%, 75%, 0.16)`
        ctx.lineWidth = 0.5
        ctx.stroke()
      }
    }
  })
  return <CanvasStage draw={draw.current} height="h-80" fps={45} />
}

// ══════════════════════════════════════════
// 4. 环形频谱：极坐标柱状图，实时跳动
// ══════════════════════════════════════════
function RadialSpectrum() {
  const bars = useRef<number[]>([])
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const cx = w / 2, cy = h / 2
    const R = Math.min(w, h) * 0.32
    const n = 72

    if (bars.current.length !== n) bars.current = new Array(n).fill(0)

    // 用叠加正弦模拟频谱跳动
    for (let i = 0; i < n; i++) {
      const target =
        Math.abs(Math.sin(i * 0.35 + t * 2.1)) * 0.5 +
        Math.abs(Math.sin(i * 0.11 - t * 1.3)) * 0.35 +
        Math.abs(Math.sin(i * 0.9 + t * 3.7)) * 0.15
      bars.current[i] += (target - bars.current[i]) * 0.22
    }

    // 外圈刻度
    ctx.strokeStyle = "rgba(90, 130, 180, 0.18)"
    ctx.lineWidth = 1
    for (const rr of [R * 1.45, R * 1.75]) {
      ctx.beginPath()
      ctx.arc(cx, cy, rr, 0, Math.PI * 2)
      ctx.stroke()
    }

    // 频谱柱
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 - Math.PI / 2
      const v = bars.current[i]
      const len = 8 + v * R * 0.85

      const x1 = cx + Math.cos(ang) * R
      const y1 = cy + Math.sin(ang) * R
      const x2 = cx + Math.cos(ang) * (R + len)
      const y2 = cy + Math.sin(ang) * (R + len)

      const hue = 180 + v * 140
      ctx.strokeStyle = `hsl(${hue}, 92%, ${55 + v * 20}%)`
      ctx.lineWidth = 3.4
      ctx.lineCap = "round"
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }

    // 内圈
    ctx.strokeStyle = "rgba(120, 200, 255, 0.5)"
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.arc(cx, cy, R - 4, 0, Math.PI * 2)
    ctx.stroke()

    // 中心核
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.5)
    g.addColorStop(0, "rgba(140, 220, 255, 0.55)")
    g.addColorStop(1, "rgba(80, 140, 220, 0)")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.5, 0, Math.PI * 2)
    ctx.fill()

    // 中心数字（模拟实时值）
    const avg = bars.current.reduce((a, b) => a + b, 0) / n
    ctx.fillStyle = "#dff3ff"
    ctx.font = "600 26px ui-monospace, monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(String(Math.round(avg * 999)), cx, cy)
    ctx.font = "10px ui-monospace, monospace"
    ctx.fillStyle = "rgba(160, 200, 240, 0.6)"
    ctx.fillText("RPS", cx, cy + 20)
  })
  return <CanvasStage draw={draw.current} height="h-80" fps={60} />
}

// ══════════════════════════════════════════
// 5. 数据瀑布：滚动的时间序列带状图
// ══════════════════════════════════════════
function DataWaterfall() {
  const layers = useRef<number[][]>([])
  const draw = useRef((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const n = 60, pts = 80
    if (layers.current.length === 0) {
      for (let k = 0; k < n; k++) {
        layers.current.push(new Array(pts).fill(0).map(() => Math.random()))
      }
    }

    // 每帧推进一层
    if (Math.floor(t * 12) > Math.floor((t - 1 / 60) * 12)) {
      layers.current.shift()
      layers.current.push(
        new Array(pts).fill(0).map((_, idx) =>
          0.5 + Math.sin(idx * 0.3 + t * 2) * 0.25 + Math.sin(idx * 0.11 - t * 1.4) * 0.2 + Math.random() * 0.1
        )
      )
    }

    const rowH = h / (n * 0.62)
    for (let k = 0; k < n; k++) {
      const depth = k / n
      const yBase = h * 0.72 - k * rowH * 0.62
      const pts_ = layers.current[k]
      if (!pts_) continue

      ctx.beginPath()
      for (let i = 0; i < pts; i++) {
        const x = (i / (pts - 1)) * w
        const y = yBase - pts_[i] * rowH * 0.5
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.lineTo(w, yBase + rowH)
      ctx.lineTo(0, yBase + rowH)
      ctx.closePath()

      const hue = 185 + depth * 120
      ctx.fillStyle = `hsla(${hue}, 88%, ${32 + depth * 26}%, ${0.55 + depth * 0.4})`
      ctx.fill()
      ctx.strokeStyle = `hsla(${hue}, 95%, 78%, ${0.35 + depth * 0.4})`
      ctx.lineWidth = 0.9
      ctx.stroke()
    }
  })
  return <CanvasStage draw={draw.current} height="h-80" fps={45} />
}

export function DataArtPage() {
  return (
    <GalleryPage
      id="data-art"
      kicker="可视化"
      title="数据艺术"
      note="不是柱状折线饼图。力导向星云、流场粒子、等距数据地形、环形频谱、数据瀑布——全部 canvas 2D 实时计算，无外部依赖，性能可控。"
    >
      <PreviewCard
        title="力导向星云"
        source="110 节点 · 斥力 + 向心力实时演化"
        previewClassName="h-80 p-0"
        fullWidth
      >
        <ForceGraph />
      </PreviewCard>

      <PreviewCard
        title="流场粒子"
        source="900 粒子 · 正弦叠加流场 + 拖尾"
        previewClassName="h-80 p-0"
        fullWidth
      >
        <FlowField />
      </PreviewCard>

      <PreviewCard
        title="数据地形"
        source="44×26 等距投影 · 双层正弦高度场"
        previewClassName="h-80 p-0"
        fullWidth
      >
        <DataTerrain />
      </PreviewCard>

      <PreviewCard
        title="环形频谱"
        source="72 柱极坐标 · 阻尼跟随"
        previewClassName="h-80 p-0"
        fullWidth
      >
        <RadialSpectrum />
      </PreviewCard>

      <PreviewCard
        title="数据瀑布"
        source="60 层 × 80 点 · 滚动时间序列"
        previewClassName="h-80 p-0"
        fullWidth
      >
        <DataWaterfall />
      </PreviewCard>
    </GalleryPage>
  )
}
