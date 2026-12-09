"use client"

import { useRef } from "react"
import LiquidGlass from "liquid-glass-react"

/**
 * @gallery card
 * @label 液态玻璃卡
 * @source Liquid Glass
 *
 * Apple Liquid Glass 效果的卡片：背景内容透过玻璃被折射、模糊、色散。
 * 底层是 WebGL shader，鼠标移动时会产生真实的光学位移。
 */

export type LiquidGlassCardProps = {
  mode?: "standard" | "polar" | "prominent" | "shader"
  displacementScale?: number
  blurAmount?: number
  saturation?: number
  aberrationIntensity?: number
  elasticity?: number
  cornerRadius?: number
  /** 卡片容器高度 */
  height?: number
}

export function LiquidGlassCard({
  mode = "standard",
  displacementScale = 70,
  blurAmount = 0.1,
  saturation = 140,
  aberrationIntensity = 2,
  elasticity = 0.15,
  cornerRadius = 24,
  height = 220,
}: LiquidGlassCardProps) {
  const container = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={container}
      className="relative w-full overflow-hidden rounded-2xl"
      style={{
        height,
        // 玻璃背后的内容：彩色渐变，折射才看得出效果
        background:
          "linear-gradient(135deg, #1e1b4b 0%, #312e81 25%, #0e7490 50%, #7c2d12 75%, #4c1d95 100%)",
      }}
    >
      {/* 背景装饰：让折射有东西可折 */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-8 top-4 size-28 rounded-full bg-fuchsia-500/45 blur-2xl" />
        <div className="absolute right-6 top-0 size-24 rounded-full bg-cyan-400/45 blur-2xl" />
        <div className="absolute bottom-2 left-1/3 size-32 rounded-full bg-amber-400/35 blur-3xl" />
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.5) 0 2px, transparent 2px), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.35) 0 1.5px, transparent 2px)",
          backgroundSize: "48px 48px, 64px 64px",
        }} />
      </div>

      <div className="absolute inset-0 flex items-center justify-center p-6">
          <LiquidGlass
            mode={mode}
            displacementScale={displacementScale}
            blurAmount={blurAmount}
            saturation={saturation}
            aberrationIntensity={aberrationIntensity}
            elasticity={elasticity}
            cornerRadius={cornerRadius}
            padding="20px 28px"
          >
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Liquid Glass</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-white">1,842</p>
              <p className="mt-0.5 text-[11px] text-white/55">移动鼠标看折射</p>
            </div>
          </LiquidGlass>
      </div>
    </div>
  )
}

/** 液态玻璃按钮：小尺寸的同一效果 */
export function LiquidGlassButton({
  label = "液态玻璃按钮",
  mode = "prominent",
}: {
  label?: string
  mode?: "standard" | "polar" | "prominent" | "shader"
}) {
  return (
    <div
      className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl"
      style={{ background: "linear-gradient(120deg, #0f172a, #3730a3 55%, #0e7490)" }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 size-20 rounded-full bg-pink-500/40 blur-2xl" />
        <div className="absolute bottom-0 right-1/4 size-24 rounded-full bg-sky-400/40 blur-2xl" />
      </div>
      <LiquidGlass mode={mode} cornerRadius={999} padding="12px 26px" elasticity={0.2}>
        <span className="text-sm font-medium text-white">{label}</span>
      </LiquidGlass>
    </div>
  )
}

export default LiquidGlassCard
