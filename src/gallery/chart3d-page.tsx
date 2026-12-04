import { Suspense, useRef, useEffect, useState, useMemo } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

/* 懒挂载 + 自动轨道 */
function Stage({
  children,
  height = "h-72",
  camera = [4, 3, 5] as [number, number, number],
  fov = 42,
  budget = 700_000,
}: {
  children: React.ReactNode
  height?: string
  camera?: [number, number, number]
  fov?: number
  budget?: number
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "250px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className={`${height} w-full overflow-hidden rounded-lg bg-[#060810]`}>
      {live && (
        <Canvas
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 1.5]}
          camera={{ position: camera, fov }}
          onCreated={({ gl }) => {
            const el = gl.domElement
            const w = el.clientWidth || 700, h = el.clientHeight || 300
            const maxDpr = Math.min(1.5, Math.sqrt(budget / Math.max(1, w * h)))
            gl.setPixelRatio(Math.max(0.8, Math.min(window.devicePixelRatio || 1, maxDpr)))
          }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 8, 4]} intensity={1.1} />
          <directionalLight position={[-4, -2, -3]} intensity={0.3} color="#4f8cff" />
          <Suspense><>{children}</></Suspense>
          <Orbit auto />
        </Canvas>
      )}
    </div>
  )
}

/** 自动缓慢环绕 */
function Orbit({ auto }: { auto?: boolean }) {
  const { camera } = useThree()
  const r = useRef(Math.hypot(camera.position.x, camera.position.z))
  useFrame((s) => {
    if (!auto) return
    const t = s.clock.elapsedTime * 0.14
    camera.position.x = Math.sin(t) * r.current
    camera.position.z = Math.cos(t) * r.current
    camera.lookAt(0, 0.3, 0)
  })
  return null
}

/* ─────────────────────────────────────────
   1. 3D 散点云（多维数据）
   ───────────────────────────────────────── */
function Scatter3D() {
  const pts = useMemo(() => {
    const N = 2600
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const c1 = new THREE.Color("#22d3ee")
    const c2 = new THREE.Color("#a78bfa")
    for (let i = 0; i < N; i++) {
      // 三个簇
      const g = i % 3
      const cx = g === 0 ? -1.6 : g === 1 ? 0 : 1.7
      const r = Math.random() * 0.95
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = cx + r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.8 + (g === 1 ? 0.5 : 0)
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
      const c = c1.clone().lerp(c2, (r + (g === 1 ? 0.5 : 0)) / 1.6)
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b
    }
    return { pos, col }
  }, [])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pts.pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[pts.col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors sizeAttenuation transparent opacity={0.92} />
    </points>
  )
}

/* ─────────────────────────────────────────
   2. 3D 柱阵（多维对比）
   ───────────────────────────────────────── */
function GridBars3D() {
  const group = useRef<THREE.Group>(null)
  const data = useMemo(() => {
    const arr: Array<{ x: number; z: number; h: number; c: string }> = []
    const colors = ["#22d3ee", "#818cf8", "#f472b6", "#fbbf24", "#34d399"]
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 4; j++) {
        const h = 0.3 + Math.abs(Math.sin(i * 1.3 + j * 0.9)) * 1.6
        arr.push({ x: (i - 2) * 0.62, z: (j - 1.5) * 0.62, h, c: colors[i % colors.length] })
      }
    }
    return arr
  }, [])

  useFrame((s) => {
    if (group.current) group.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.25) * 0.5
  })

  return (
    <group ref={group} position={[0, -0.7, 0]}>
      {data.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[0.34, b.h, 0.34]} />
          <meshStandardMaterial color={b.c} roughness={0.3} metalness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.2, 3.6]} />
        <meshStandardMaterial color="#0d1420" roughness={0.95} />
      </mesh>
      <gridHelper args={[4.2, 12, "#1e293b", "#132033"]} position={[0, 0.01, 0]} />
    </group>
  )
}

/* ─────────────────────────────────────────
   3. 3D 漏斗图
   ───────────────────────────────────────── */
function Funnel3D() {
  const group = useRef<THREE.Group>(null)
  const stages = [
    { top: 1.6, bot: 1.35, h: 0.42, c: "#22d3ee", y: 0.7 },
    { top: 1.35, bot: 1.05, h: 0.42, c: "#818cf8", y: 0.26 },
    { top: 1.05, bot: 0.72, h: 0.42, c: "#a78bfa", y: -0.18 },
    { top: 0.72, bot: 0.38, h: 0.42, c: "#f472b6", y: -0.62 },
  ]
  useFrame((s) => {
    if (group.current) group.current.rotation.y = s.clock.elapsedTime * 0.3
  })
  return (
    <group ref={group}>
      {stages.map((s, i) => (
        <mesh key={i} position={[0, s.y, 0]}>
          <cylinderGeometry args={[s.top, s.bot, s.h, 6, 1, false]} />
          <meshStandardMaterial
            color={s.c}
            roughness={0.25}
            metalness={0.6}
            side={THREE.DoubleSide}
            transparent
            opacity={0.88}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ─────────────────────────────────────────
   4. 3D 环形图（甜甜圈）
   ───────────────────────────────────────── */
function Donut3D() {
  const group = useRef<THREE.Group>(null)
  const segs = [
    { start: 0, len: 0.34, c: "#22d3ee" },
    { start: 0.36, len: 0.26, c: "#818cf8" },
    { start: 0.64, len: 0.18, c: "#f472b6" },
    { start: 0.84, len: 0.12, c: "#fbbf24" },
  ]
  useFrame((s) => {
    if (group.current) {
      group.current.rotation.x = -0.9 + Math.sin(s.clock.elapsedTime * 0.3) * 0.12
      group.current.rotation.z = s.clock.elapsedTime * 0.22
    }
  })
  return (
    <group ref={group}>
      {segs.map((s, i) => {
        const theta = s.len * Math.PI * 2
        const gap = 0.05
        return (
          <mesh key={i} rotation={[0, 0, s.start * Math.PI * 2]}>
            <torusGeometry args={[1.15, 0.28, 20, 48, Math.max(0.1, theta - gap)]} />
            <meshStandardMaterial color={s.c} roughness={0.28} metalness={0.55} />
          </mesh>
        )
      })}
    </group>
  )
}

/* ─────────────────────────────────────────
   5. 3D 网络图（节点 + 连线）
   ───────────────────────────────────────── */
function Network3D() {
  const { nodes, positions, colors } = useMemo(() => {
    const N = 42
    const ns: THREE.Vector3[] = []
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const palette = ["#22d3ee", "#818cf8", "#f472b6", "#34d399"]
    for (let i = 0; i < N; i++) {
      // 球面分布
      const ph = Math.acos(2 * Math.random() - 1)
      const th = Math.random() * Math.PI * 2
      const r = 1.5 + Math.random() * 0.5
      const v = new THREE.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.8, r * Math.sin(ph) * Math.sin(th))
      ns.push(v)
      pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z
      const c = new THREE.Color(palette[i % palette.length])
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b
    }
    return { nodes: ns, positions: pos, colors: col }
  }, [])

  // 连线：每个节点连到最近的 2 个
  const lines = useMemo(() => {
    const arr: number[] = []
    nodes.forEach((a, i) => {
      const near = nodes
        .map((b, j) => [j, a.distanceTo(b)] as [number, number])
        .filter(([j]) => j !== i)
        .sort((x, y) => x[1] - y[1])
        .slice(0, 2)
      for (const [j] of near) {
        const b = nodes[j]
        arr.push(a.x, a.y, a.z, b.x, b.y, b.z)
      }
    })
    return new Float32Array(arr)
  }, [nodes])

  const group = useRef<THREE.Group>(null)
  useFrame((s) => {
    if (group.current) {
      group.current.rotation.y = s.clock.elapsedTime * 0.18
      group.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.2) * 0.15
    }
  })

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.22} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.11} vertexColors sizeAttenuation />
      </points>
    </group>
  )
}

/* ─────────────────────────────────────────
   6. 3D 堆叠柱（时间序列）
   ───────────────────────────────────────── */
function StackedBars3D() {
  const group = useRef<THREE.Group>(null)
  const bars = useMemo(() => {
    const arr: Array<{ x: number; h: number; y: number; c: string }> = []
    const colors = ["#22d3ee", "#818cf8", "#f472b6"]
    for (let i = 0; i < 9; i++) {
      let y = 0
      for (let k = 0; k < 3; k++) {
        const h = 0.2 + Math.abs(Math.sin(i * 0.8 + k * 1.7)) * 0.7
        arr.push({ x: (i - 4) * 0.5, h, y: y + h / 2, c: colors[k] })
        y += h
      }
    }
    return arr
  }, [])
  useFrame((s) => {
    if (group.current) group.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.22) * 0.6
  })
  return (
    <group ref={group} position={[0, -0.9, 0]}>
      {bars.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, 0]}>
          <boxGeometry args={[0.3, b.h, 0.3]} />
          <meshStandardMaterial color={b.c} roughness={0.32} metalness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 1.4]} />
        <meshStandardMaterial color="#0d1420" roughness={0.95} />
      </mesh>
    </group>
  )
}

/* ─────────────────────────────────────────
   7. 3D 热力图（高度即数值）
   ───────────────────────────────────────── */
function Heatmap3D() {
  const geom = useMemo(() => {
    const N = 30
    const g = new THREE.PlaneGeometry(3, 3, N, N)
    const pos = g.attributes.position
    const colors = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i)
      const h =
        Math.sin(x * 2.6) * Math.cos(y * 2.2) * 0.22 +
        Math.sin(x * 6.1 + y * 4.3) * 0.1
      pos.setZ(i, h)
      // 颜色随高度
      const t = (h + 0.35) / 0.7
      const c = new THREE.Color().setHSL(0.58 - t * 0.35, 0.85, 0.35 + t * 0.3)
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3))
    g.computeVertexNormals()
    return g
  }, [])
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (ref.current) ref.current.rotation.z = s.clock.elapsedTime * 0.1
  })
  return (
    <mesh ref={ref} geometry={geom} rotation={[-Math.PI / 2.5, 0, 0]}>
      <meshStandardMaterial vertexColors roughness={0.35} metalness={0.5} side={THREE.DoubleSide} />
    </mesh>
  )
}

/* ─────────────────────────────────────────
   8. 3D 雷达图（多轴多边形）
   ───────────────────────────────────────── */
function Radar3D() {
  const group = useRef<THREE.Group>(null)
  const axes = 6
  const values = [0.9, 0.65, 0.8, 0.5, 0.75, 0.6]

  const shape = useMemo(() => {
    const s = new THREE.Shape()
    for (let i = 0; i <= axes; i++) {
      const a = (i / axes) * Math.PI * 2 - Math.PI / 2
      const v = values[i % axes]
      const x = Math.cos(a) * v * 1.4
      const y = Math.sin(a) * v * 1.4
      if (i === 0) s.moveTo(x, y)
      else s.lineTo(x, y)
    }
    s.closePath()
    return s
  }, [])

  const ringShape = (r: number) => {
    const s = new THREE.Shape()
    for (let i = 0; i <= axes; i++) {
      const a = (i / axes) * Math.PI * 2 - Math.PI / 2
      const x = Math.cos(a) * r
      const y = Math.sin(a) * r
      if (i === 0) s.moveTo(x, y)
      else s.lineTo(x, y)
    }
    s.closePath()
    return s
  }

  useFrame((s) => {
    if (group.current) group.current.rotation.z = s.clock.elapsedTime * 0.25
  })

  return (
    <group ref={group}>
      {[0.5, 1.0, 1.4].map((r, i) => (
        <mesh key={i} position={[0, 0, -i * 0.02]}>
          <shapeGeometry args={[ringShape(r)]} />
          <meshBasicMaterial color="#1e3a5f" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.02]}>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial color="#22d3ee" transparent opacity={0.55} side={THREE.DoubleSide} roughness={0.2} metalness={0.8} />
      </mesh>
      {Array.from({ length: axes }).map((_, i) => {
        const a = (i / axes) * Math.PI * 2 - Math.PI / 2
        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array([0, 0, 0, Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#334155" />
          </line>
        )
      })}
    </group>
  )
}

export function Chart3DPage() {
  return (
    <GalleryPage
      id="chart-3d"
      kicker="3D"
      title="3D 图表"
      note="8 种真 3D 数据图形：散点云、柱阵、漏斗、环形、网络、堆叠柱、热力曲面、雷达多边形。全部 Three.js 几何体构建，自动环绕，可交互。"
    >
      <PreviewCard title="3D 散点云" source="2600 点 · 三簇分布" previewClassName="h-72 p-0" fullWidth>
        <Stage><Scatter3D /></Stage>
      </PreviewCard>

      <PreviewCard title="3D 柱阵" source="5×4 矩阵 · 高度即数值" previewClassName="h-72 p-0" fullWidth>
        <Stage camera={[4.5, 4, 4.5]}><GridBars3D /></Stage>
      </PreviewCard>

      <PreviewCard title="3D 漏斗" source="4 层 6 棱台" previewClassName="h-72 p-0" fullWidth>
        <Stage camera={[3.2, 1.8, 3.6]}><Funnel3D /></Stage>
      </PreviewCard>

      <PreviewCard title="3D 环形图" source="4 段 torus + 间隙" previewClassName="h-72 p-0" fullWidth>
        <Stage camera={[0, 2.6, 3.6]}><Donut3D /></Stage>
      </PreviewCard>

      <PreviewCard title="3D 网络图" source="42 节点 + 最近邻连线" previewClassName="h-72 p-0" fullWidth>
        <Stage camera={[3.4, 2.6, 3.4]}><Network3D /></Stage>
      </PreviewCard>

      <PreviewCard title="3D 堆叠柱" source="9 组 × 3 层" previewClassName="h-72 p-0" fullWidth>
        <Stage camera={[3.6, 2.8, 4.2]}><StackedBars3D /></Stage>
      </PreviewCard>

      <PreviewCard title="3D 热力曲面" source="30×30 顶点 + 高度着色" previewClassName="h-72 p-0" fullWidth>
        <Stage camera={[2.6, 2.8, 2.6]}><Heatmap3D /></Stage>
      </PreviewCard>

      <PreviewCard title="3D 雷达图" source="6 轴多边形 + 三层网格" previewClassName="h-72 p-0" fullWidth>
        <Stage camera={[0, 0, 4.2]}><Radar3D /></Stage>
      </PreviewCard>
    </GalleryPage>
  )
}
