/**
 * Liquid Glass 组件页
 *
 * 来源：https://github.com/bilalgursen/liquid-glass（5,640 star，MIT）
 * 上游文档：https://liquid-glass-interface.pages.dev
 *
 * 这批组件用 WebGL2 真渲染——每块玻璃都是一个折射透镜，
 * 边缘会弯折背后的内容，交互带弹簧物理。
 * 所以每张卡都配了彩色渐变背景：背后没东西，玻璃就看不见。
 */

import { useState } from "react"
import { PreviewCard, GalleryPage } from "@/gallery/frame"
import {
  GlassButton,
  GlassActionButton,
  GlassTabs,
  GlassBadge,
  GlassSlideToConfirm,
  GlassCard,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from "@/components/liquid-glass"

/** 玻璃必须有东西可折射，所以统一给一层彩色底 */
const TONES = {
  indigo: "bg-[linear-gradient(135deg,#312e81_0%,#4f46e5_40%,#0e7490_100%)]",
  violet: "bg-[linear-gradient(135deg,#4c1d95_0%,#7c3aed_45%,#db2777_100%)]",
  teal: "bg-[linear-gradient(135deg,#134e4a_0%,#0d9488_45%,#0284c7_100%)]",
  amber: "bg-[linear-gradient(135deg,#78350f_0%,#d97706_45%,#be123c_100%)]",
  slate: "bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_45%,#475569_100%)]",
  rose: "bg-[linear-gradient(135deg,#4c0519_0%,#be123c_45%,#7c2d12_100%)]",
} as const

type Tone = keyof typeof TONES

function Stage({
  tone = "indigo",
  children,
  className = "",
}: {
  tone?: Tone
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`relative flex h-40 w-full items-center justify-center overflow-hidden rounded-lg p-5 ${TONES[tone]} ${className}`}>
      {/* 光斑：折射才有可弯折的高光 */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-8 -top-8 size-32 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute -bottom-10 right-4 size-36 rounded-full bg-white/12 blur-3xl" />
      </div>
      <div className="relative flex flex-wrap items-center justify-center gap-3">{children}</div>
    </div>
  )
}

/** 分段切换要受控 */
function TabsDemo() {
  const [v, setV] = useState<"week" | "month">("week")
  return (
    <GlassTabs
      aria-label="时间范围"
      options={[
        { value: "week", label: "周" },
        { value: "month", label: "月" },
      ]}
      value={v}
      onValueChange={setV}
    />
  )
}

export function LiquidGlassPage() {
  return (
    <GalleryPage
      id="liquid-glass"
      kicker="控件"
      title="Liquid Glass"
      note="WebGL2 真折射玻璃控件（上游 bilalgursen/liquid-glass，MIT）。每个按钮/开关/滑块都是一块弯折背景的透镜，交互动效来自弹簧物理。引擎原样保留，没有改写。"
      batch={16}
    >
      {/* ══════ 核心动作 7 个 ══════ */}
      <PreviewCard group="核心动作" title="玻璃按钮" source="press · 按压隆起，拖动会拉伸回弹" previewClassName="p-0" fullWidth>
        <Stage tone="indigo">
          <GlassButton>开始使用</GlassButton>
          <GlassButton material="tinted" className="bg-sky-500 text-white">
            保存
          </GlassButton>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃动作按钮" source="merge · 箭头是一颗玻璃珠，按下融进本体" previewClassName="p-0" fullWidth>
        <Stage tone="violet">
          <GlassActionButton
            pendingLabel="部署中…"
            successLabel="已部署 ✓"
            onAction={() => new Promise((r) => setTimeout(r, 1400))}
          >
            部署
          </GlassActionButton>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃分段切换" source="travel · 选中项是一枚滑行的透镜" previewClassName="p-0" fullWidth>
        <Stage tone="teal">
          <TabsDemo />
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃徽标" source="flow · 文字在玻璃里流动" previewClassName="p-0" fullWidth>
        <Stage tone="amber">
          <GlassBadge>实时 · 同步中</GlassBadge>
          <GlassBadge dotColor="#34d399">全部正常</GlassBadge>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃滑动确认" source="drag · 拖到底确认，中途松手弹回" previewClassName="p-0" fullWidth>
        <Stage tone="rose">
          <GlassSlideToConfirm
            pendingLabel="发送中…"
            successLabel="已发送 ✓"
            onConfirm={() => new Promise((r) => setTimeout(r, 1200))}
          >
            滑动发送 ¥240
          </GlassSlideToConfirm>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃卡片" source="hold · 边缘弯折滑过身后的内容" previewClassName="p-0" fullWidth>
        <Stage tone="slate" className="h-56">
          <GlassCard className="flex size-44 flex-col justify-between p-4 text-white">
            <div>
              <p className="text-[13px] font-semibold">杭州</p>
              <p className="mt-0.5 text-[40px] font-light leading-none tracking-[-0.04em]">21°</p>
            </div>
            <div className="text-[12px] font-semibold leading-snug">
              <p>多云</p>
              <p className="opacity-60">高 25° 低 16°</p>
            </div>
          </GlassCard>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃按钮组" source="share · 相关动作共用一块玻璃" previewClassName="p-0" fullWidth>
        <Stage tone="indigo">
          <GlassButtonGroup>
            <GlassButtonGroupText>导出</GlassButtonGroupText>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem>PDF</GlassButtonGroupItem>
            <GlassButtonGroupItem>CSV</GlassButtonGroupItem>
          </GlassButtonGroup>
        </Stage>
      </PreviewCard>


    </GalleryPage>
  )
}
