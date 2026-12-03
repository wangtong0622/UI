import { lazy, Suspense, useState, type ComponentType } from "react"
import { Button } from "@/components/ui/button"
import { Panel, Section } from "@/gallery/frame"

const Grainient = lazy(() => import("@/components/backgrounds/Grainient"))
const DarkVeil = lazy(() => import("@/components/backgrounds/DarkVeil"))
const Iridescence = lazy(() => import("@/components/backgrounds/Iridescence"))
const Dither = lazy(() => import("@/components/backgrounds/Dither"))
const Aurora = lazy(() => import("@/components/Aurora"))
const Waves = lazy(() => import("@/components/Waves"))
const DotGrid = lazy(() => import("@/components/DotGrid"))
const Orb = lazy(() => import("@/components/Orb"))
const LightRays = lazy(() => import("@/components/LightRays"))
const BitsParticles = lazy(() => import("@/components/Particles"))
const SoftAurora = lazy(() => import("@/components/backgrounds/SoftAurora"))
const MagnetLines = lazy(() => import("@/components/backgrounds/MagnetLines"))
const GridScan = lazy(() => import("@/components/backgrounds/GridScan"))
const FaultyTerminal = lazy(() => import("@/components/backgrounds/FaultyTerminal"))
const LiquidChrome = lazy(() => import("@/components/backgrounds/LiquidChrome"))
const ShapeGrid = lazy(() => import("@/components/backgrounds/ShapeGrid"))
const GradientBlinds = lazy(() => import("@/components/backgrounds/GradientBlinds"))
const Beams = lazy(() => import("@/components/backgrounds/Beams"))
const LetterGlitch = lazy(() => import("@/components/backgrounds/LetterGlitch"))
const SideRays = lazy(() => import("@/components/backgrounds/SideRays"))

const modes = ["颗粒", "纱幕", "虹彩", "抖动", "极光", "波浪", "点阵", "光球", "光线", "星尘", "软极光", "磁线", "扫描", "终端", "液态", "形状", "百叶", "光束", "字故障", "侧光"] as const
type Mode = (typeof modes)[number]

const views: Record<Mode, ComponentType<{ dpr?: number; pixelRatio?: number; className?: string }>> = {
  颗粒: Grainient,
  纱幕: DarkVeil,
  虹彩: Iridescence,
  抖动: Dither,
  极光: Aurora,
  波浪: Waves,
  点阵: DotGrid,
  光球: Orb,
  光线: LightRays,
  星尘: BitsParticles,
  软极光: SoftAurora,
  磁线: MagnetLines,
  扫描: GridScan,
  终端: FaultyTerminal,
  液态: LiquidChrome,
  形状: ShapeGrid,
  百叶: GradientBlinds,
  光束: Beams,
  字故障: LetterGlitch,
  侧光: SideRays,
}

export function ParticleLabSection() {
  const [mode, setMode] = useState<Mode>("颗粒")
  const View = views[mode]
  return (
    <Section
      id="particles"
      kicker="粒子"
      title="一次一种着色器"
      note="二十种 React Bits 着色器，一次只画一种。后面十种是软极光、磁线、扫描、终端、液态、形状、百叶、光束、字故障和侧光。"
    >
      <Panel title={mode} source="React Bits">
        <div className="mb-4 flex flex-wrap gap-2">
          {modes.map((item) => (
            <Button key={item} size="sm" variant={item === mode ? "default" : "outline"} onClick={() => setMode(item)}>
              {item}
            </Button>
          ))}
        </div>
        <div className="relative h-96 w-full overflow-hidden rounded-xl border bg-black">
          <Suspense fallback={<p className="p-4 text-sm text-white/70">这一层正在载入</p>}>
            <View key={mode} dpr={1.25} pixelRatio={1.25} className="h-full w-full" />
          </Suspense>
        </div>
      </Panel>
    </Section>
  )
}
