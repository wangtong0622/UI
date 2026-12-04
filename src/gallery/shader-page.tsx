import { useRef, useEffect, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

/**
 * 全屏 shader 舞台。
 * 关键约束：DPR 夹到 1.5 以内 + 像素预算，否则 4K 屏上一帧几百万像素直接卡死。
 * 但视觉不打折——着色器本身写满，靠降采样而不是降效果来保性能。
 */
function ShaderStage({
  fragment,
  uniforms,
  height = "h-72",
  budget = 900_000,
}: {
  fragment: string
  uniforms?: Record<string, THREE.IUniform>
  height?: string
  budget?: number
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "200px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className={`${height} w-full overflow-hidden rounded-lg bg-black`}>
      {live && (
        <Canvas
          gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 1] }}
        >
          <ShaderQuad fragment={fragment} uniforms={uniforms} budget={budget} />
        </Canvas>
      )}
    </div>
  )
}

function ShaderQuad({
  fragment,
  uniforms,
  budget,
}: {
  fragment: string
  uniforms?: Record<string, THREE.IUniform>
  budget: number
}) {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size, gl } = useThree()

  // 像素预算：画布太大就把 DPR 压下去，效果不变、像素变少
  useEffect(() => {
    const maxDpr = Math.min(2, Math.sqrt(budget / Math.max(1, size.width * size.height)))
    gl.setPixelRatio(Math.max(1, Math.min(window.devicePixelRatio || 1, maxDpr, 1.5)))
    gl.setSize(size.width, size.height, false)
  }, [size, gl, budget])

  const built = useRef<THREE.ShaderMaterial | null>(null)
  if (!built.current) {
    built.current = new THREE.ShaderMaterial({
      fragmentShader: fragment,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        ...uniforms,
      },
      depthTest: false,
      depthWrite: false,
    })
  }

  useFrame((state) => {
    const m = built.current
    if (!m) return
    m.uniforms.uTime.value = state.clock.elapsedTime
    m.uniforms.uRes.value.set(size.width, size.height)
    const p = state.pointer
    m.uniforms.uMouse.value.set((p.x + 1) / 2, (p.y + 1) / 2)
  })

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <primitive object={built.current} attach="material" ref={mat} />
    </mesh>
  )
}

// ─────────────────────────────────────────────
// 1. 体积光束（Beer-Lambert + HG 相位函数）
// ─────────────────────────────────────────────
const volumetricBeams = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;

#define PI 3.14159265359

// HG 相位函数：前向散射，让光呈"体积感"
float hg(float c, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(1.0 + g2 - 2.0 * g * c, 1.5));
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  vec3 col = vec3(0.0);
  float beams = 9.0;

  for (float i = 0.0; i < beams; i++) {
    float a = i / beams * PI * 2.0 + uTime * 0.18;
    vec2 dir = vec2(cos(a), sin(a));

    // 光源点随时间轻微游走
    vec2 src = m * 0.35 + vec2(cos(i * 2.3) * 0.08, sin(i * 1.7) * 0.06);

    // 射线到光源的垂直距离 = 光束半径
    vec2 rel = uv - src;
    float along = dot(rel, dir);
    float perp = abs(dot(rel, vec2(-dir.y, dir.x)));
    float width = 0.035 + 0.02 * sin(i * 3.1 + uTime * 0.5);
    float shaft = exp(-perp * perp / (width * width));

    // Beer-Lambert 衰减：沿光束越远越暗
    float dist = max(0.0, along);
    float trans = exp(-dist * 0.9);

    // 相位：前向散射最强
    float cosTheta = normalize(rel + 1e-5).x * dir.x + normalize(rel + 1e-5).y * dir.y;
    float phase = hg(cosTheta, 0.6);

    // 条纹（模拟光束内的灰尘密度变化）
    float stripe = 0.7 + 0.3 * sin(along * 26.0 + i * 1.3 + uTime * 1.4);

    float intensity = shaft * trans * phase * stripe * 0.55;
    vec3 tint = mix(vec3(1.0, 0.85, 0.55), vec3(0.55, 0.8, 1.0), i / beams);
    col += tint * intensity;
  }

  // 体积雾底
  float fog = 0.02 * (1.0 - length(uv));
  col += vec3(0.06, 0.07, 0.11) * fog;

  // 胶片颗粒
  float grain = hash(vUv * uRes + uTime) * 0.035 - 0.0175;
  col += grain;

  // tanh 色调映射
  col = tanh(col * 1.3);
  gl_FragColor = vec4(col, 1.0);
}
`

// ─────────────────────────────────────────────
// 2. 星舰曲速（XorDev 风）
// ─────────────────────────────────────────────
const starshipWarp = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

// XorDev 的 exp(sin()) 累积技巧：廉价但视觉极强
float field(vec3 p) {
  float acc = 0.0;
  float s = 0.05;
  for (int i = 0; i < 42; i++) {
    p = p * 1.35 + vec3(1.7, 9.2, 8.9) + uTime * 0.14;
    p = abs(p);
    float d = length(p) - 0.9;
    acc += exp(-abs(d) * 12.0) * s;
    s *= 0.92;
  }
  return acc;
}

void main() {
  vec2 uv = (vUv - 0.5) * 2.0;
  uv.x *= uRes.x / uRes.y;

  // 向中心拉伸 => 曲速隧道
  vec3 p = vec3(uv, 1.0);
  p.xy /= length(uv) * 0.6 + 0.35;

  float v = field(p);

  // 七彩光带
  vec3 tint = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + v * 3.0 + uTime * 0.3);
  vec3 col = tint * v * 0.55;

  // 中心亮核
  col += vec3(0.9, 0.95, 1.0) * exp(-length(uv) * 4.0) * 0.5;

  col = tanh(col);
  gl_FragColor = vec4(col, 1.0);
}
`

// ─────────────────────────────────────────────
// 3. 1-bit 抖动（Bayer 8×8）
// ─────────────────────────────────────────────
const dither1Bit = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

float bayer8(vec2 p) {
  int x = int(mod(p.x, 8.0));
  int y = int(mod(p.y, 8.0));
  float m[64];
  // 标准 8x8 Bayer 矩阵
  m[0]=0.0;  m[1]=32.0; m[2]=8.0;  m[3]=40.0; m[4]=2.0;  m[5]=34.0; m[6]=10.0; m[7]=42.0;
  m[8]=48.0; m[9]=16.0; m[10]=56.0;m[11]=24.0;m[12]=50.0;m[13]=18.0;m[14]=58.0;m[15]=26.0;
  m[16]=12.0;m[17]=44.0;m[18]=4.0; m[19]=36.0;m[20]=14.0;m[21]=46.0;m[22]=6.0; m[23]=38.0;
  m[24]=60.0;m[25]=28.0;m[26]=52.0;m[27]=20.0;m[28]=62.0;m[29]=30.0;m[30]=54.0;m[31]=22.0;
  m[32]=3.0; m[33]=35.0;m[34]=11.0;m[35]=43.0;m[36]=1.0; m[37]=33.0;m[38]=9.0; m[39]=41.0;
  m[40]=51.0;m[41]=19.0;m[42]=59.0;m[43]=27.0;m[44]=49.0;m[45]=17.0;m[46]=57.0;m[47]=25.0;
  m[48]=15.0;m[49]=47.0;m[50]=7.0; m[51]=39.0;m[52]=13.0;m[53]=45.0;m[54]=5.0; m[55]=37.0;
  m[56]=63.0;m[57]=31.0;m[58]=55.0;m[59]=23.0;m[60]=61.0;m[61]=29.0;m[62]=53.0;m[63]=21.0;
  int idx = y * 8 + x;
  float v = 0.0;
  for (int i = 0; i < 64; i++) { if (i == idx) v = m[i]; }
  return v / 64.0;
}

void main() {
  vec2 uv = vUv;
  // 网格化到 3px 一格
  vec2 grid = floor(uv * uRes / 3.0);

  // 场：三层旋转 fbm
  float v = 0.0;
  vec2 p = uv * 4.0 - 2.0;
  float t = uTime * 0.25;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    p = mat2(cos(t + fi), -sin(t + fi), sin(t + fi), cos(t + fi)) * p;
    v += sin(p.x * 2.0 + fi) * cos(p.y * 2.0 - fi) / (1.0 + fi);
  }
  v = smoothstep(-1.2, 1.2, v) * 0.85 + 0.08;

  float th = bayer8(grid);
  float bit = step(th, v);

  // 双色：墨 + 纸（暖调）
  vec3 ink = vec3(0.09, 0.08, 0.11);
  vec3 paper = vec3(0.94, 0.91, 0.84);
  gl_FragColor = vec4(mix(ink, paper, bit), 1.0);
}
`

// ─────────────────────────────────────────────
// 4. SDF 梦想景（Julia 折叠）
// ─────────────────────────────────────────────
const sdfDreamscape = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.2;
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 1.2;

  vec2 z = uv;
  vec2 c = m * 0.75 + vec2(-0.72, 0.27);

  float glow = 0.0;
  for (int i = 0; i < 32; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    float d = length(z);
    glow += 0.014 / (0.02 + abs(d - 1.05));
    if (d > 4.0) break;
  }

  // 递归折叠带来的虹彩
  vec3 col = 0.5 + 0.5 * cos(vec3(0.0, 2.2, 4.4) + glow * 0.6 + uTime * 0.15);
  col *= glow * 0.32;

  // 深空底
  col += vec3(0.03, 0.02, 0.06);

  col = tanh(col * 1.1);
  gl_FragColor = vec4(col, 1.0);
}
`

// ─────────────────────────────────────────────
// 5. 等离子网格（PLASMASIGNAL）
// ─────────────────────────────────────────────
const plasmaGrid = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 6.0;
  float t = uTime * 0.5;

  // 等离子场
  float p = sin(uv.x + t) + sin(uv.y * 0.9 - t * 1.2)
          + sin((uv.x + uv.y) * 0.7 + t * 0.8)
          + sin(length(uv) * 1.4 - t);
  p = p * 0.25 + 0.5;

  // 网格线
  vec2 g = abs(fract(uv * 2.0) - 0.5);
  float line = smoothstep(0.47, 0.5, max(g.x, g.y));

  vec3 cool = vec3(0.05, 0.35, 0.65);
  vec3 hot = vec3(0.95, 0.35, 0.65);
  vec3 col = mix(cool, hot, p) * (0.28 + line * 1.5);

  // 网格交点发光
  vec2 n = abs(fract(uv * 2.0 + 0.5) - 0.5);
  float node = smoothstep(0.06, 0.0, min(n.x, n.y));
  col += vec3(0.6, 0.9, 1.0) * node * 0.7;

  col = tanh(col);
  gl_FragColor = vec4(col, 1.0);
}
`

// ─────────────────────────────────────────────
// 6. 流体涡旋（三色颜料折叠）
// ─────────────────────────────────────────────
const fluidSwirl = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  float t = uTime * 0.22;
  vec3 col = vec3(0.0);

  // 三层颜料，每层不同旋向
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 p = uv - m * (0.2 + fi * 0.1);
    float r = length(p);
    float a = atan(p.y, p.x) + r * (2.4 + fi * 0.9) + t * (1.0 + fi * 0.5);

    // 域扭曲：沿角度方向折叠
    vec2 q = vec2(cos(a), sin(a)) * r;
    float n = sin(q.x * 7.0 + t * 2.0) * cos(q.y * 7.0 - t * 1.6)
            + sin(r * 9.0 - t * 3.0) * 0.6;

    vec3 tint = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + fi * 2.1 + n);
    col += tint * smoothstep(0.15, 0.95, n) * (0.55 - fi * 0.1);
  }

  col += vec3(0.02, 0.03, 0.05);
  col = tanh(col * 1.2);
  gl_FragColor = vec4(col, 1.0);
}
`

// ─────────────────────────────────────────────
// 7. 放射性圆环（Radial Bloom）
// ─────────────────────────────────────────────
const radialBloom = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float r = length(uv);
  float a = atan(uv.y, uv.x);

  vec3 col = vec3(0.0);

  // 7 个极坐标门控的圆环
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float speed = fi * fi * 0.08 + 0.1;
    float ringR = 0.08 + fi * 0.075;

    // 极角门控：每个环只在一段角度上可见
    float gate = smoothstep(0.6, 1.0, sin(a * 3.0 + uTime * speed + fi));
    float band = smoothstep(0.012, 0.0, abs(r - ringR));
    band += smoothstep(0.035, 0.0, abs(r - ringR)) * 0.18;

    vec3 tint = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + fi * 0.9 + r * 3.0);
    col += tint * band * gate * 1.4;
  }

  // 中心核
  col += vec3(1.0, 0.95, 0.85) * smoothstep(0.09, 0.0, r) * 0.9;

  col += vec3(0.01, 0.01, 0.02);
  col = tanh(col);
  gl_FragColor = vec4(col, 1.0);
}
`

// ─────────────────────────────────────────────
// 8. 实时音频风波形（动态频谱）
// ─────────────────────────────────────────────
const spectralWave = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

float wave(float x, float t, float n) {
  float v = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i) + 1.0;
    v += sin(x * fi * 3.0 + t * (1.0 + fi * 0.4) + n) / fi;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec3 col = vec3(0.02, 0.025, 0.04);

  // 8 条堆叠波形，越往上越亮
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float yBase = 0.5 + (fi - 3.5) * 0.045;
    float t = uTime * 0.6 + fi * 0.7;

    float y = yBase + wave(uv.x, t, fi * 1.3) * 0.045;

    // 距离波形的垂直距离 -> 线宽
    float d = abs(uv.y - y);
    float line = smoothstep(0.006, 0.0, d);
    // 沿 x 渐隐（示波器感）
    float fade = smoothstep(0.0, 0.15, uv.x) * smoothstep(1.0, 0.85, uv.x);

    vec3 tint = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + fi * 0.7 + uTime * 0.2);
    col += tint * line * fade * (0.45 + fi * 0.06);
  }

  // 示波器网格
  float grid = step(0.985, fract(uv.x * 40.0)) + step(0.99, fract(uv.y * 20.0));
  col += vec3(0.06, 0.09, 0.12) * grid * 0.5;

  col = tanh(col * 1.2);
  gl_FragColor = vec4(col, 1.0);
}
`

export function ShaderPage() {
  return (
    <GalleryPage
      id="shader"
      kicker="3D"
      title="Shader 实验"
      note="8 个 GLSL 片段着色器：体积光束、星舰曲速、1-bit 抖动、SDF 梦想景、等离子网格、流体涡旋、放射性圆环、频谱波形。全部逐像素计算，鼠标可交互。性能靠像素预算降采样，不降效果。"
    >
      <PreviewCard title="体积光束" source="Beer-Lambert + HG 相位" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={volumetricBeams} height="h-72" />
      </PreviewCard>

      <PreviewCard title="星舰曲速" source="exp(sin()) 42 步累积" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={starshipWarp} height="h-72" />
      </PreviewCard>

      <PreviewCard title="1-bit 抖动" source="Bayer 8×8 有序抖动" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={dither1Bit} height="h-72" budget={700_000} />
      </PreviewCard>

      <PreviewCard title="SDF 梦想景" source="Julia 折叠 32 步递归" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={sdfDreamscape} height="h-72" />
      </PreviewCard>

      <PreviewCard title="等离子网格" source="四波叠加 + 交点发光" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={plasmaGrid} height="h-72" />
      </PreviewCard>

      <PreviewCard title="流体涡旋" source="三层颜料域扭曲" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={fluidSwirl} height="h-72" />
      </PreviewCard>

      <PreviewCard title="放射性圆环" source="7 环极角门控" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={radialBloom} height="h-72" />
      </PreviewCard>

      <PreviewCard title="频谱波形" source="8 条堆叠谐波" previewClassName="h-72 p-0" fullWidth>
        <ShaderStage fragment={spectralWave} height="h-72" />
      </PreviewCard>
    </GalleryPage>
  )
}
