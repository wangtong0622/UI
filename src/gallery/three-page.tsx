import { useRef, useState, useEffect, Suspense, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Float } from "@react-three/drei"
import * as THREE from "three"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

// ── 懒挂载：只有滚进视口才创建 Canvas，避免 8 个 WebGL 上下文同时存在
function LazyCanvas({ children, camera, height = "h-64" }: { children: React.ReactNode; camera?: { position: [number, number, number]; fov?: number }; height?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "300px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={box} className={`${height} w-full overflow-hidden rounded-lg border bg-gradient-to-br from-slate-900 to-slate-800`}>
      {visible && (
        <Canvas
          camera={camera ?? { position: [3, 3, 3], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 1]}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 6, 4]} intensity={1.4} />
          <Suspense fallback={null}>{children}</Suspense>
          <OrbitControls enablePan={false} maxDistance={8} minDistance={2.5} />
        </Canvas>
      )}
    </div>
  )
}

// ── 1. 旋转立方体
function SpinningCube() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!ref.current) return
    const t = s.clock.elapsedTime
    ref.current.rotation.x = t * 0.4
    ref.current.rotation.y = t * 0.6
  })
  return (
    <Float speed={1.4} floatIntensity={0.4}>
      <mesh ref={ref}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="#6366f1" roughness={0.25} metalness={0.55} />
      </mesh>
      <ContactShadows position={[0, -1.4, 0]} opacity={0.4} blur={2.4} />
    </Float>
  )
}

// ── 2. 3D 环形结
function TorusKnot() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.y = s.clock.elapsedTime * 0.5
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.4) * 0.3
  })
  return (
    <Float speed={2} floatIntensity={0.5}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[0.9, 0.28, 128, 24]} />
        <meshStandardMaterial color="#0ea5e9" roughness={0.15} metalness={0.85} />
      </mesh>
    </Float>
  )
}

// ── 3. 文字面板（canvas 纹理，零外部字体依赖）
function TextPanel() {
  const geom = useMemo(() => {
    // 把文字画到 canvas 上，再贴成纹理 —— 不依赖任何字体文件
    const c = document.createElement("canvas")
    c.width = 1024
    c.height = 320
    const ctx = c.getContext("2d")
    if (!ctx) return null
    ctx.fillStyle = "#0b1020"
    ctx.fillRect(0, 0, c.width, c.height)
    // 描边发光
    ctx.font = "600 120px system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.shadowColor = "rgba(99,102,241,0.9)"
    ctx.shadowBlur = 40
    ctx.fillStyle = "#eef2ff"
    ctx.fillText("组件陈列", 512, 150)
    ctx.shadowBlur = 0
    ctx.font = "400 34px system-ui, -apple-system, sans-serif"
    ctx.fillStyle = "rgba(148,163,184,0.85)"
    ctx.fillText("402 COMPONENTS", 512, 244)

    const tex = new THREE.CanvasTexture(c)
    // three 0.187 的 CanvasTexture 类型没带 colorSpace，运行时支持
    ;(tex as unknown as { colorSpace: string }).colorSpace = "srgb"
    tex.anisotropy = 4
    return { tex }
  }, [])

  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.5) * 0.35
    }
  })

  if (!geom) return null
  return (
    <Float speed={1.2} floatIntensity={0.3}>
      <mesh ref={ref}>
        <planeGeometry args={[3.2, 1]} />
        <meshBasicMaterial map={geom.tex} transparent />
      </mesh>
      <ContactShadows position={[0, -0.62, 0]} opacity={0.3} blur={2} />
    </Float>
  )
}

// ── 4. 粒子星球
function ParticleSphere() {
  const ref = useRef<THREE.Points>(null)
  const { positions, colors } = useMemo(() => {
    const n = 1600
    const pos = new Float32Array(n * 3)
    const col = new Float32Array(n * 3)
    const palette = ["#6366f1", "#0ea5e9", "#22d3ee", "#a78bfa"]
    for (let i = 0; i < n; i++) {
      const r = 1.6 + Math.random() * 0.25
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      const c = new THREE.Color(palette[i % palette.length])
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [])

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.15
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.9} sizeAttenuation />
    </points>
  )
}

// ── 5. 3D 数据柱状图
function BarChart3D() {
  const bars = [
    { x: -1.2, h: 1.1, c: "#6366f1" },
    { x: -0.6, h: 0.7, c: "#0ea5e9" },
    { x: 0, h: 1.6, c: "#22d3ee" },
    { x: 0.6, h: 0.5, c: "#a78bfa" },
    { x: 1.2, h: 1.3, c: "#f472b6" },
  ]
  const group = useRef<THREE.Group>(null)
  useFrame((s) => {
    if (group.current) group.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.3) * 0.4
  })
  return (
    <group ref={group} position={[0, -0.8, 0]}>
      {bars.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, 0]}>
          <boxGeometry args={[0.42, b.h, 0.42]} />
          <meshStandardMaterial color={b.c} roughness={0.3} metalness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.6, 1.4]} />
        <meshStandardMaterial color="#1e293b" roughness={0.9} />
      </mesh>
    </group>
  )
}

// ── 6. 3D 曲面
function SurfacePlot() {
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(3, 3, 48, 48)
    const pos = g.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      pos.setZ(i, Math.sin(x * 1.6) * Math.cos(y * 1.6) * 0.45)
    }
    g.computeVertexNormals()
    return g
  }, [])
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (ref.current) ref.current.rotation.z = s.clock.elapsedTime * 0.12
  })
  return (
    <mesh ref={ref} geometry={geom} rotation={[-Math.PI / 2.6, 0, 0]}>
      <meshStandardMaterial color="#22d3ee" roughness={0.2} metalness={0.7} side={THREE.DoubleSide} wireframe={false} />
    </mesh>
  )
}

// ── 7. 3D 地球
function Globe() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.2
  })
  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[1.4, 48, 48]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.42, 32, 32]} />
        <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.78, 32, 32]} />
        <meshBasicMaterial color="#93c5fd" wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  )
}

// ── 8. 产品展示台
function ProductDisplay() {
  return (
    <group>
      <Float speed={1.6} floatIntensity={0.6} rotationIntensity={0.4}>
        <mesh position={[0, 0.35, 0]}>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#f472b6" roughness={0.12} metalness={0.9} />
        </mesh>
      </Float>
      <mesh position={[0, -1.1, 0]}>
        <cylinderGeometry args={[1.3, 1.5, 0.16, 64]} />
        <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.6} />
      </mesh>
      <ContactShadows position={[0, -1.02, 0]} opacity={0.5} blur={2.6} />
      <Environment preset="city" />
    </group>
  )
}

export function ThreePage() {
  return (
    <GalleryPage
      id="three"
      kicker="3D"
      title="3D 组件"
      note="Three.js + React Three Fiber。8 个场景，每个卡片独立 Canvas，滚进视口才初始化，鼠标可拖拽旋转。"
    >
      <PreviewCard title="旋转立方体" source="R3F · meshStandardMaterial" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64"><SpinningCube /></LazyCanvas>
      </PreviewCard>

      <PreviewCard title="环形结" source="R3F · torusKnotGeometry" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64"><TorusKnot /></LazyCanvas>
      </PreviewCard>

      <PreviewCard title="3D 文字" source="drei Text" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64" camera={{ position: [0, 0, 3.2], fov: 45 }}><TextPanel /></LazyCanvas>
      </PreviewCard>

      <PreviewCard title="粒子星球" source="Points · 1600 粒子" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64"><ParticleSphere /></LazyCanvas>
      </PreviewCard>

      <PreviewCard title="3D 数据柱状图" source="boxGeometry × 5" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64" camera={{ position: [2.6, 2.2, 3.4], fov: 42 }}><BarChart3D /></LazyCanvas>
      </PreviewCard>

      <PreviewCard title="3D 曲面" source="PlaneGeometry 变形" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64"><SurfacePlot /></LazyCanvas>
      </PreviewCard>

      <PreviewCard title="3D 地球" source="球体 + 线框" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64"><Globe /></LazyCanvas>
      </PreviewCard>

      <PreviewCard title="产品展示台" source="Env 环境光 + 接触阴影" previewClassName="h-64 p-0" fullWidth>
        <LazyCanvas height="h-64"><ProductDisplay /></LazyCanvas>
      </PreviewCard>
    </GalleryPage>
  )
}
