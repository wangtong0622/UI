import { PreviewCard } from "@/gallery/frame"
import { lazy, Suspense, useState, type ComponentType } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"


const Grainient = lazy(() => import("@/components/backgrounds/Grainient"))
const DarkVeil = lazy(() => import("@/components/backgrounds/DarkVeil"))
const Iridescence = lazy(() => import("@/components/backgrounds/Iridescence"))
const Dither = lazy(() => import("@/components/backgrounds/Dither"))
const Aurora = lazy(() => import("@/components/Aurora"))
const Waves = lazy(() => import("@/components/Waves"))
const LightRays = lazy(() => import("@/components/LightRays"))
const BitsParticles = lazy(() => import("@/components/Particles"))
const Antigravity = lazy(() => import("@/components/backgrounds/Antigravity"))
const Galaxy = lazy(() => import("@/components/backgrounds/Galaxy"))
const Plasma = lazy(() => import("@/components/backgrounds/Plasma"))
const Threads = lazy(() => import("@/components/backgrounds/Threads"))
const FloatingLines = lazy(() => import("@/components/backgrounds/FloatingLines"))
const LightPillar = lazy(() => import("@/components/backgrounds/LightPillar"))
const PixelSnow = lazy(() => import("@/components/backgrounds/PixelSnow"))
const Prism = lazy(() => import("@/components/backgrounds/Prism"))
const Radar = lazy(() => import("@/components/backgrounds/Radar"))
const RippleGrid = lazy(() => import("@/components/backgrounds/RippleGrid"))

const scenes = ["颗粒", "纱幕", "虹彩", "抖动", "极光", "波浪", "光线", "星尘", "反重力", "星系", "等离子", "丝线", "浮线", "光柱", "像素雪", "棱镜", "雷达", "波纹格"] as const
type Scene = (typeof scenes)[number]

const views: Record<Scene, ComponentType<{ className?: string }>> = {
  颗粒: Grainient,
  纱幕: DarkVeil,
  虹彩: Iridescence,
  抖动: Dither,
  极光: Aurora,
  波浪: Waves,
  光线: LightRays,
  星尘: BitsParticles,
  反重力: Antigravity,
  星系: Galaxy,
  等离子: Plasma,
  丝线: Threads,
  浮线: FloatingLines,
  光柱: LightPillar,
  像素雪: PixelSnow,
  棱镜: Prism,
  雷达: Radar,
  波纹格: RippleGrid,
}

export function LoginStageSection() {
  // 18 种背景各占一张卡，不再用页签轮换
  return (
    <>
      {scenes.map((scene) => {
        const View = views[scene]
        const wide = scene === "等离子" || scene === "雷达"
        const align =
          scene === "星系" || scene === "棱镜"
            ? "justify-end"
            : scene === "丝线" || scene === "浮线"
              ? "justify-start"
              : "justify-center"
        return (
          <PreviewCard
            key={scene}
            title={`登录页 · ${scene}`}
            source="整页背景"
            previewClassName="h-[420px] p-0"
            fullWidth
          >
            <div className="relative h-full w-full overflow-hidden rounded-xl border bg-black">
              <div className="pointer-events-none absolute inset-0">
                <Suspense fallback={null}>
                  <View className="h-full w-full" />
                </Suspense>
              </div>
              <div className={`relative z-10 flex h-full items-center p-6 ${align}`}>
                {["反重力", "星系", "等离子", "丝线", "浮线", "光柱", "像素雪", "棱镜", "雷达", "波纹格"].includes(scene) ? (
                  <FreshLogin scene={scene} wide={wide} />
                ) : (
                  <LoginCard />
                )}
              </div>
            </div>
          </PreviewCard>
        )
      })}
    </>
  )
}

function FreshLogin({ scene, wide }: { scene: Scene; wide?: boolean }) {
  const [ok, setOk] = useState(false)
  const [mail, setMail] = useState("")
  const align = scene === "星系" || scene === "棱镜" ? "justify-end" : scene === "丝线" || scene === "浮线" ? "justify-start" : "justify-center"
  return (
    <div className={`flex h-full w-full ${align}`}>
      <form
        className={`${wide ? "grid w-full max-w-3xl grid-cols-[1.1fr_0.9fr] overflow-hidden" : "w-full max-w-sm"} rounded-2xl border bg-card/95 shadow-xl backdrop-blur`}
        onSubmit={(event) => { event.preventDefault(); setOk(true) }}
      >
        {wide && <div className="hidden bg-foreground p-8 text-background sm:block"><p className="text-3xl font-medium">{scene}</p><p className="mt-3 text-sm text-background/70">整页背景，卡片构图跟着变。</p></div>}
        <div className="p-6">
          {scene === "像素雪" && <p className="font-mono text-xs text-muted-foreground">root@gallery</p>}
          {scene === "光柱" && <div className="mb-3 h-1 w-16 bg-foreground" />}
          <h3 className={`font-medium ${scene === "反重力" ? "text-4xl" : "text-2xl"}`}>{ok ? "已进入" : scene === "波纹格" ? "值班收据" : "登录"}</h3>
          {!ok && (
            <div className="mt-4 grid gap-2">
              <Input value={mail} placeholder="邮箱" aria-label="邮箱" onChange={(event) => setMail(event.target.value)} />
              <Input type="password" placeholder="密码" aria-label="密码" />
              <Button type="submit" disabled={!mail.includes("@")}>进入 {scene}</Button>
            </div>
          )}
          {ok && <p className="mt-3 text-sm text-muted-foreground">{mail} 已通过这张{scene}卡片。</p>}
        </div>
      </form>
    </div>
  )
}

function LoginCard() {
  const [show, setShow] = useState(false)
  const [mail, setMail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [phase, setPhase] = useState<"form" | "wait" | "in">("form")

  if (phase === "in") {
    return (
      <div className="w-full max-w-sm rounded-2xl border bg-card/95 p-6 text-center shadow-xl backdrop-blur">
        <p className="text-2xl font-medium">林夏，你回来了</p>
        <p className="mt-2 text-sm text-muted-foreground">今天有 4 条严重告警。</p>
        <Button className="mt-4" variant="outline" onClick={() => setPhase("form")}>退出</Button>
      </div>
    )
  }

  return (
    <form
      className="w-full max-w-sm rounded-2xl border bg-card/95 p-6 shadow-xl backdrop-blur"
      onSubmit={(event) => {
        event.preventDefault()
        if (!mail.includes("@")) {
          setError("邮箱里要有 @")
          return
        }
        if (password.length < 8) {
          setError("密码至少 8 位")
          return
        }
        setError("")
        setPhase("wait")
        window.setTimeout(() => setPhase("in"), 700)
      }}
    >
      <p className="text-xs text-muted-foreground">组件陈列</p>
      <h3 className="mt-1 text-2xl font-medium">登录</h3>
      <div className="mt-5 grid gap-3">
        <Input
          type="email"
          required
          placeholder="邮箱"
          aria-label="邮箱"
          value={mail}
          onChange={(event) => setMail(event.target.value)}
        />
        <div className="relative">
          <Input
            type={show ? "text" : "password"}
            required
            placeholder="密码"
            aria-label="密码"
            value={password}
            className="pr-14"
            onChange={(event) => setPassword(event.target.value)}
          />
          <button type="button" className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground" onClick={() => setShow((value) => !value)}>
            {show ? "隐藏" : "显示"}
          </button>
        </div>
        {error && <p className="text-xs text-destructive">{error}</p>}
        <Button type="submit" disabled={phase === "wait"}>{phase === "wait" ? "正在核对" : "进入"}</Button>
      </div>
    </form>
  )
}
