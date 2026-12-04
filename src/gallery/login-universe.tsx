import { useRef, useEffect, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

// ── 懒挂载：进视口才建 Canvas
function LazyStage({ children, height = "h-[420px]" }: { children: React.ReactNode; height?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "200px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={box} className={`${height} w-full overflow-hidden rounded-xl bg-black`}>
      {live && <Canvas gl={{ antialias: false, alpha: false }} dpr={[1, 1.25]} camera={{ position: [0, 0, 1] }}>
        {children}
      </Canvas>}
    </div>
  )
}

function Quad({ fragment, uniforms }: { fragment: string; uniforms?: Record<string, THREE.IUniform> }) {
  const { size, gl } = useThree()
  const built = useRef<THREE.ShaderMaterial | null>(null)
  if (!built.current) {
    built.current = new THREE.ShaderMaterial({
      fragmentShader: fragment,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      uniforms: { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, ...uniforms },
      depthTest: false,
      depthWrite: false,
    })
  }
  // 像素预算：压 DPR 不降效果
  useEffect(() => {
    const maxDpr = Math.min(1.5, Math.sqrt(700_000 / Math.max(1, size.width * size.height)))
    gl.setPixelRatio(Math.max(1, Math.min(window.devicePixelRatio || 1, maxDpr)))
    gl.setSize(size.width, size.height, false)
  }, [size, gl])
  useFrame((s) => {
    const m = built.current
    if (!m) return
    m.uniforms.uTime.value = s.clock.elapsedTime
    m.uniforms.uRes.value.set(size.width, size.height)
  })
  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <primitive object={built.current} attach="material" />
    </mesh>
  )
}

// ══════════════════════════════════════════════
// 背景 1：极光帷幕
// ══════════════════════════════════════════════
const auroraCurtain = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y);
}
float fbm(vec2 p){
  float v=0.0, a=0.5;
  for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.02; a*=0.5; }
  return v;
}

void main(){
  vec2 uv = vec2(vUv.x, vUv.y);
  vec2 q = vec2(uv.x * 2.2, uv.y * 4.0 - uTime * 0.12);

  // 竖向拉伸的 fbm => 光幕
  float n = fbm(q + vec2(fbm(q * 0.7 + uTime * 0.05), 0.0) * 1.4);
  n = pow(n, 2.2);

  // 绿 → 紫 → 粉
  vec3 g1 = vec3(0.15, 0.95, 0.62);
  vec3 g2 = vec3(0.45, 0.35, 0.95);
  vec3 g3 = vec3(0.95, 0.35, 0.72);
  vec3 col = mix(g1, g2, smoothstep(0.0, 0.6, uv.y));
  col = mix(col, g3, smoothstep(0.5, 1.0, uv.y + n * 0.2));

  float curtain = smoothstep(0.15, 0.85, n) * smoothstep(0.0, 0.35, uv.y);
  col *= curtain * 1.15;

  // 星空
  vec2 sp = vUv * uRes / 4.0;
  float star = step(0.9985, hash(floor(sp))) * 0.8;
  col += vec3(star) * (1.0 - uv.y * 0.5);

  col += vec3(0.01, 0.015, 0.03);
  col = tanh(col * 1.15);
  gl_FragColor = vec4(col, 1.0);
}
`

// ══════════════════════════════════════════════
// 背景 2：光柱走廊
// ══════════════════════════════════════════════
const lightCorridor = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

void main(){
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime * 0.35;

  // 透视：z 越远 uv 越收拢
  vec3 col = vec3(0.0);

  for(int i=0;i<6;i++){
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.12);
    // 走廊的深度 -> 缩放
    float scale = 1.0 / (0.15 + z * 1.6);
    vec2 p = uv * scale;

    // 环形光带
    float ring = smoothstep(0.02, 0.0, abs(length(p) - 0.45));
    // 竖直光柱
    float beam = smoothstep(0.06, 0.0, abs(p.x)) * smoothstep(0.9, 0.2, abs(p.y));

    float depthFade = smoothstep(1.0, 0.0, z);
    vec3 tint = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + fi * 0.8 + z * 2.0);
    col += tint * (ring * 0.9 + beam * 0.45) * depthFade;
  }

  // 中央通道
  col += vec3(0.35, 0.65, 1.0) * smoothstep(0.4, 0.0, length(uv * vec2(1.0, 0.35))) * 0.35;

  col += vec3(0.01, 0.012, 0.025);
  col = tanh(col * 1.2);
  gl_FragColor = vec4(col, 1.0);
}
`

// ══════════════════════════════════════════════
// 背景 3：液体金属
// ══════════════════════════════════════════════
const liquidMetal = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y);
}

void main(){
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime * 0.25;

  // 域扭曲两层
  float n1 = noise(uv * 2.5 + t);
  float n2 = noise(uv * 4.0 + n1 * 1.8 - t * 0.6);
  vec2 q = uv + vec2(n1, n2) * 0.28;

  // 金属反射：法线扰动 + 环境梯度
  float r = length(q);
  float ang = atan(q.y, q.x);
  float ridges = sin(ang * 4.0 + r * 9.0 - t * 2.0) * 0.5 + 0.5;

  vec3 base = vec3(0.55, 0.58, 0.62);
  vec3 spec = vec3(1.0, 0.98, 0.95);
  vec3 shadow = vec3(0.08, 0.09, 0.12);

  float lit = smoothstep(0.35, 0.75, ridges + n2 * 0.35);
  vec3 col = mix(shadow, base, lit);
  col = mix(col, spec, pow(lit, 4.0) * 0.85);

  // 边缘高光
  col += spec * smoothstep(0.55, 0.0, abs(r - 0.62)) * 0.35;

  col = tanh(col * 1.1);
  gl_FragColor = vec4(col, 1.0);
}
`

// ══════════════════════════════════════════════
// 背景 4：玻璃折射
// ══════════════════════════════════════════════
const glassRefraction = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y);
}

void main(){
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime * 0.18;

  // 玻璃砖网格 + 每块独立折射
  vec2 cell = floor(uv * 6.0);
  vec2 cellUv = fract(uv * 6.0) - 0.5;

  // 每块砖的伪随机折射方向
  vec2 refr = vec2(
    noise(cell * 3.1 + t) - 0.5,
    noise(cell * 5.7 - t) - 0.5
  ) * 0.35;

  // 背景：暖冷渐变（被折射的内容）
  vec2 bg = uv + refr * (1.0 - length(cellUv) * 1.6);
  vec3 col = mix(vec3(0.12, 0.28, 0.55), vec3(0.85, 0.45, 0.62), smoothstep(-0.8, 0.8, bg.x + bg.y * 0.6));

  // 玻璃厚度感：边缘更亮
  float edge = smoothstep(0.5, 0.34, max(abs(cellUv.x), abs(cellUv.y)));
  col += vec3(0.9, 0.95, 1.0) * edge * 0.22;

  // 砖缝
  float seam = smoothstep(0.49, 0.5, max(abs(cellUv.x), abs(cellUv.y)));
  col *= 1.0 - seam * 0.55;

  col = tanh(col * 1.05);
  gl_FragColor = vec4(col, 1.0);
}
`

// ══════════════════════════════════════════════
// 登录窗口：玻璃拟态 / 分屏 / 极简三种形态
// ══════════════════════════════════════════════

function GlassLoginCard() {
  const [sent, setSent] = useState(false)
  return (
    <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-white/8 p-7 backdrop-blur-2xl">
      <p className="text-xs uppercase tracking-[0.2em] text-white/50">欢迎回来</p>
      <h3 className="mt-2 text-2xl font-medium text-white">登录</h3>
      <form className="mt-6 grid gap-4" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
        <div className="grid gap-1.5">
          <label htmlFor="gl-mail" className="text-xs text-white/60">邮箱</label>
          <Input id="gl-mail" type="email" placeholder="you@studio.com"
            className="border-white/15 bg-white/5 text-white placeholder:text-white/30" />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="gl-pass" className="text-xs text-white/60">密码</label>
          <Input id="gl-pass" type="password" placeholder="至少 8 位"
            className="border-white/15 bg-white/5 text-white placeholder:text-white/30" />
        </div>
        <label className="flex items-center gap-2 text-xs text-white/60">
          <Checkbox defaultChecked /> 在这台设备上记住我
        </label>
        <Button type="submit" className="w-full bg-white text-black hover:bg-white/90">
          {sent ? "已进入" : "继续"}
        </Button>
        <div className="flex items-center gap-3 text-[11px] text-white/30">
          <span className="h-px flex-1 bg-white/15" />或<span className="h-px flex-1 bg-white/15" />
        </div>
        <Button type="button" variant="outline" className="w-full border-white/15 bg-transparent text-white hover:bg-white/10">
          使用通行密钥
        </Button>
      </form>
    </div>
  )
}

function SplitLoginCard() {
  return (
    <div className="grid w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 text-white sm:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col justify-between gap-8 bg-white/5 p-8 backdrop-blur-xl">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">组件陈列</p>
          <h3 className="mt-3 max-w-xs text-3xl font-medium leading-tight">
            先看清每个控件，<br />再决定要不要留。
          </h3>
        </div>
        <p className="text-xs text-white/35">402 个组件 · 28 个页面 · 每一张都能复制源码</p>
      </div>
      <div className="bg-black/40 p-8 backdrop-blur-2xl">
        <h3 className="text-lg font-medium">登录</h3>
        <p className="mt-1 text-xs text-white/50">用工作邮箱继续</p>
        <form className="mt-5 grid gap-3" onSubmit={(e) => e.preventDefault()}>
          <Input type="email" placeholder="you@studio.com"
            className="border-white/15 bg-white/5 text-white placeholder:text-white/30" />
          <Input type="password" placeholder="密码"
            className="border-white/15 bg-white/5 text-white placeholder:text-white/30" />
          <Button className="w-full bg-white text-black hover:bg-white/90">继续</Button>
          <Button type="button" variant="outline" className="w-full border-white/15 bg-transparent text-white hover:bg-white/10">
            使用通行密钥
          </Button>
        </form>
      </div>
    </div>
  )
}

function MinimalLoginCard() {
  return (
    <div className="w-full max-w-xs text-white">
      <div className="flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-sm font-medium">
        组
      </div>
      <h3 className="mt-5 text-xl font-medium">登录到组件陈列</h3>
      <p className="mt-1 text-xs text-white/45">继续即表示同意服务条款</p>
      <form className="mt-6 grid gap-2.5" onSubmit={(e) => e.preventDefault()}>
        <Input type="email" placeholder="邮箱"
          className="border-white/15 bg-transparent text-white placeholder:text-white/30" />
        <Input type="password" placeholder="密码"
          className="border-white/15 bg-transparent text-white placeholder:text-white/30" />
        <Button className="w-full bg-white text-black hover:bg-white/90">继续</Button>
      </form>
      <p className="mt-4 text-center text-[11px] text-white/30">
        没有账号？<span className="text-white/60 underline">注册</span>
      </p>
    </div>
  )
}

export function LoginUniversePage() {
  return (
    <GalleryPage
      id="login-universe"
      kicker="登录"
      title="登录三方向"
      note="背景 / 页面 / 窗口三个维度。背景是 4 个全屏着色器，页面是整页构图，窗口是 3 种登录卡形态。全部鼠标可交互。"
    >
      {/* ── 方向一：登录背景 ── */}
      <PreviewCard title="背景 · 极光帷幕" source="竖向 fbm + 星空" previewClassName="h-[420px] p-0" fullWidth>
        <LazyStage>
          <Quad fragment={auroraCurtain} />
        </LazyStage>
      </PreviewCard>

      <PreviewCard title="背景 · 光柱走廊" source="6 层透视环带" previewClassName="h-[420px] p-0" fullWidth>
        <LazyStage>
          <Quad fragment={lightCorridor} />
        </LazyStage>
      </PreviewCard>

      <PreviewCard title="背景 · 液体金属" source="域扭曲 + 环境梯度" previewClassName="h-[420px] p-0" fullWidth>
        <LazyStage>
          <Quad fragment={liquidMetal} />
        </LazyStage>
      </PreviewCard>

      <PreviewCard title="背景 · 玻璃折射" source="6×6 砖块独立折射" previewClassName="h-[420px] p-0" fullWidth>
        <LazyStage>
          <Quad fragment={glassRefraction} />
        </LazyStage>
      </PreviewCard>

      {/* ── 方向二：登录页面（整页构图） ── */}
      <PreviewCard title="页面 · 极光整页" source="背景 + 玻璃卡组合" previewClassName="h-[560px] p-0" fullWidth>
        <div className="relative h-[560px] w-full overflow-hidden rounded-xl">
          <div className="absolute inset-0">
            <LazyStage height="h-[560px]">
              <Quad fragment={auroraCurtain} />
            </LazyStage>
          </div>
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <GlassLoginCard />
          </div>
        </div>
      </PreviewCard>

      <PreviewCard title="页面 · 光柱分屏" source="左品牌 + 右表单" previewClassName="h-[560px] p-0" fullWidth>
        <div className="relative h-[560px] w-full overflow-hidden rounded-xl">
          <div className="absolute inset-0">
            <LazyStage height="h-[560px]">
              <Quad fragment={lightCorridor} />
            </LazyStage>
          </div>
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <SplitLoginCard />
          </div>
        </div>
      </PreviewCard>

      <PreviewCard title="页面 · 液体极简" source="左下角对齐，留白为主" previewClassName="h-[560px] p-0" fullWidth>
        <div className="relative h-[560px] w-full overflow-hidden rounded-xl">
          <div className="absolute inset-0">
            <LazyStage height="h-[560px]">
              <Quad fragment={liquidMetal} />
            </LazyStage>
          </div>
          <div className="absolute inset-0 flex items-end p-10">
            <MinimalLoginCard />
          </div>
        </div>
      </PreviewCard>

      <PreviewCard title="页面 · 玻璃砖居中" source="网格折射 + 居中卡" previewClassName="h-[560px] p-0" fullWidth>
        <div className="relative h-[560px] w-full overflow-hidden rounded-xl">
          <div className="absolute inset-0">
            <LazyStage height="h-[560px]">
              <Quad fragment={glassRefraction} />
            </LazyStage>
          </div>
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <GlassLoginCard />
          </div>
        </div>
      </PreviewCard>

      {/* ── 方向三：登录窗口（纯卡片形态） ── */}
      <PreviewCard title="窗口 · 玻璃拟态" source="backdrop-blur-2xl" align="start">
        <div className="flex justify-center rounded-xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-8">
          <GlassLoginCard />
        </div>
      </PreviewCard>

      <PreviewCard title="窗口 · 分屏" source="左右 1:1" align="start">
        <div className="flex justify-center rounded-xl bg-gradient-to-br from-slate-900 to-black p-6">
          <SplitLoginCard />
        </div>
      </PreviewCard>

      <PreviewCard title="窗口 · 极简" source="无边框，纯排版" align="start">
        <div className="flex justify-center rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-950 p-10">
          <MinimalLoginCard />
        </div>
      </PreviewCard>
    </GalleryPage>
  )
}
