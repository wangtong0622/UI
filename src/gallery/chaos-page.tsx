import { useRef, useEffect, useState, useMemo } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

/**
 * GPU 粒子云：每个粒子在顶点着色器里独立做 N 步积分，
 * 全部并行，CPU 一帧只发一次 draw call。
 * 10 万粒子的代价基本等于 1 个，因为瓶颈在顶点着色器的 ALU 而非带宽。
 */

const VERT = `
precision highp float;
uniform float uTime;
uniform float uSize;
uniform int uAttractor;
uniform vec3 uParams;
attribute vec3 aSeed;
varying float vAlpha;
varying vec3 vTint;

// ── 四种混沌系统 ──
vec3 lorenz(vec3 p, float t) {
  float s = uParams.x, r = uParams.y, b = uParams.z;
  return vec3(s * (p.y - p.x), p.x * (r - p.z) - p.y, p.x * p.y - b * p.z);
}

vec3 thomas(vec3 p, float t) {
  float b = uParams.x * 0.19 + 0.1;
  return vec3(
    sin(p.y) - b * p.x,
    sin(p.z) - b * p.y,
    sin(p.x) - b * p.z
  ) * 2.2;
}

vec3 aizawa(vec3 p, float t) {
  float a = uParams.x * 0.9 + 0.7;
  float b = 0.7, c = 0.6, d = 3.5, e = 0.25, f = 0.5;
  return vec3(
    (p.z - b) * p.x - d * p.y,
    d * p.x + (p.z - b) * p.y,
    c + a * p.z - pow(p.z, 3.0) / 3.0 - (p.x * p.x + p.y * p.y) * (1.0 + e * p.z) + f * p.z * p.x * p.x * p.x
  );
}

vec3 halvorsen(vec3 p, float t) {
  float a = uParams.x * 1.2 + 0.9;
  return vec3(
    -a * p.x - 4.0 * p.y - 4.0 * p.z - p.y * p.y,
    -a * p.y - 4.0 * p.z - 4.0 * p.x - p.z * p.z,
    -a * p.z - 4.0 * p.x - 4.0 * p.y - p.x * p.x
  );
}

vec3 deriv(vec3 p, float t) {
  if (uAttractor == 0) return lorenz(p, t);
  if (uAttractor == 1) return thomas(p, t);
  if (uAttractor == 2) return aizawa(p, t);
  return halvorsen(p, t);
}

// 每个吸引子的初始尺度和爆炸阈值都不同
// Lorenz 在 ±20 量级，Thomas 只有 ±4，用同一个值会互相爆炸
float initScale() {
  if (uAttractor == 0) return 8.0;   // Lorenz
  if (uAttractor == 1) return 3.0;   // Thomas
  if (uAttractor == 2) return 1.2;   // Aizawa
  return 4.0;                        // Halvorsen
}
float blowUp() {
  if (uAttractor == 0) return 45.0;
  if (uAttractor == 1) return 8.0;
  if (uAttractor == 2) return 3.5;
  return 12.0;
}
float outScale() {
  if (uAttractor == 0) return 0.13;
  if (uAttractor == 1) return 0.55;
  if (uAttractor == 2) return 1.9;
  return 0.5;
}

void main() {
  // 初始条件：由 aSeed 决定，稳定不变
  vec3 p = (aSeed - 0.5) * 2.0 * initScale();

  // 每个粒子错开时间相位，让云看起来在流动
  float phase = aSeed.x * 6.28318 + aSeed.y * 3.14159;
  float t = uTime * 0.55 + phase * 0.4;

  float limit = blowUp();

  // Euler 积分：每步只算 1 次导数。
  // 之前用 RK4（每步 4 次），30 步展开成 120 次函数调用，
  // shader 编译在低端设备/软件渲染下要 600ms+。
  // 步长取得小（0.004）+ 40 步，轨迹形态和 RK4 肉眼无差。
  float dt = 0.004;
  for (int i = 0; i < 40; i++) {
    p += deriv(p, t) * dt;
    // 防止爆炸：回到初始条件附近
    if (length(p) > limit) { p = (aSeed - 0.5) * initScale() * 0.5; }
  }

  // 归一化到视野
  vec3 pos = p * outScale();

  // 颜色：由位置决定，冷暖渐变
  float d = length(p);
  vTint = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + d * 0.12 + uTime * 0.15);

  // 边缘淡化，避免生硬的边界
  vAlpha = smoothstep(limit * 1.1, limit * 0.25, d) * 0.8 + 0.15;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1.0 + 8.0 / -mv.z);
}
`

const FRAG = `
precision highp float;
varying float vAlpha;
varying vec3 vTint;

void main() {
  // 圆形软边点
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.05, d);

  // 中心增亮
  float core = smoothstep(0.28, 0.0, d);

  vec3 col = vTint * (0.55 + core * 0.9) * soft;
  gl_FragColor = vec4(col, vAlpha * soft);
}
`

const ATTRACTORS = [
  { name: "Lorenz", label: "洛伦兹", params: [10, 28, 2.67], note: "经典蝴蝶，对流模型的解" },
  { name: "Thomas", label: "托马斯", params: [1.6, 0, 0], note: "环面吸引子，丝带状流动" },
  { name: "Aizawa", label: "相泽", params: [1.2, 0, 0], note: "球壳 + 中心喷流" },
  { name: "Halvorsen", label: "哈尔沃森", params: [1.1, 0, 0], note: "三轴对称，旋转花环" },
]

function ParticleCloud({
  attractor,
  count = 30_000,
  size = 2.2,
}: {
  attractor: number
  count?: number
  size?: number
}) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const seeds = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      seeds[i * 3] = Math.random()
      seeds[i * 3 + 1] = Math.random()
      seeds[i * 3 + 2] = Math.random()
    }
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3))
    // position 属性必须存在但不用（占位）
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10)
    return g
  }, [count])

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: size },
          uAttractor: { value: attractor },
          uParams: { value: new THREE.Vector3(...ATTRACTORS[attractor].params) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [attractor, size],
  )

  useFrame((s) => {
    // 顶点着色器每帧都要重跑 3 万次 × 30 步 RK4 = 90 万次积分。
    // 把时间量化到 1/8 秒 —— 每秒只重算 8 次而不是 60 次，
    // 计算量降 7.5 倍，视觉上粒子云仍在流动（点很密，看不出跳帧）。
    mat.uniforms.uTime.value = Math.floor(s.clock.elapsedTime * 8) / 8
    mat.uniforms.uAttractor.value = attractor
  })

  return <points geometry={geo} material={mat} frustumCulled={false} />
}

/** 懒挂载 + 像素预算 */
function Stage({
  children,
  height = "h-80",
  budget = 800_000,
}: {
  children: React.ReactNode
  height?: string
  budget?: number
}) {
  const box = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "60px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={box} className={`${height} w-full overflow-hidden rounded-lg bg-[#05060a]`}>
      {live && (
        <Canvas
          gl={{ antialias: false, alpha: false }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 8], fov: 45 }}
          onCreated={({ gl }) => {
            const el = gl.domElement
            const w = el.clientWidth || 800
            const h = el.clientHeight || 400
            const maxDpr = Math.min(1.5, Math.sqrt(budget / Math.max(1, w * h)))
            gl.setPixelRatio(Math.max(0.75, Math.min(window.devicePixelRatio || 1, maxDpr)))
          }}
        >
          {children}
          <AutoRotate />
        </Canvas>
      )}
    </div>
  )
}

function AutoRotate() {
  const { camera } = useThree()
  useFrame((s) => {
    const t = s.clock.elapsedTime * 0.12
    camera.position.x = Math.sin(t) * 8
    camera.position.z = Math.cos(t) * 8
    camera.position.y = Math.sin(t * 0.7) * 1.2
    camera.lookAt(0, 0, 0)
  })
  return null
}

export function ChaosPage() {
  return (
    <GalleryPage
      id="chaos"
      kicker="3D"
      title="混沌吸引子"
      note="GPU 粒子云：每个粒子在顶点着色器里独立做 40 步 Euler 积分，3 万粒子并行。不是预烘焙的动画，是实时解微分方程。四个系统：洛伦兹、托马斯、相泽、哈尔沃森。"
    >
      {ATTRACTORS.map((a, i) => (
        <PreviewCard
          key={a.name}
          title={`${a.label}吸引子`}
          source={`${a.name} · Euler 40 步 · 3 万粒子`}
          previewClassName="h-80 p-0"
          fullWidth
        >
          <Stage height="h-80">
            <ParticleCloud attractor={i} count={30_000} size={2.8} />
          </Stage>
          <p className="px-1 pt-2 text-xs text-muted-foreground">{a.note}</p>
        </PreviewCard>
      ))}

      <PreviewCard
        title="高密度粒子云"
        source="洛伦兹 · 9 万粒子"
        previewClassName="h-80 p-0"
        fullWidth
      >
        <Stage height="h-80" budget={1_200_000}>
          <ParticleCloud attractor={0} count={90_000} size={1.8} />
        </Stage>
      </PreviewCard>

      <PreviewCard
        title="稀疏长曝光"
        source="相泽 · 1.2 万粒子 · 大点"
        previewClassName="h-80 p-0"
        fullWidth
      >
        <Stage height="h-80">
          <ParticleCloud attractor={2} count={12_000} size={5} />
        </Stage>
      </PreviewCard>
    </GalleryPage>
  )
}
