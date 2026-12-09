import { GalleryPage } from "@/gallery/frame"
import { DictionarySection } from "@/gallery/dictionary"
import { InteractiveChartsSection } from "@/gallery/interactive-charts"
import { EngineChartsSection } from "@/gallery/fresh"
import { ModernChartSection } from "@/gallery/modern-chart-page"
import { GlassChartSection } from "@/gallery/glass-chart-page"
import { DitherChartSection } from "@/gallery/dither-chart-page"
import { HanddrawnChartSection } from "@/gallery/handdrawn-chart-page"
import { ChartStyleSection } from "@/gallery/chart-style-page"
import { ChartLabSection } from "@/gallery/chart-lab-page"
import { ChartDarkSection } from "@/gallery/chart-dark"

export function ChartPage() {
  return (
    <GalleryPage
      id="chart"
      kicker="数据"
      title="图表"
      note="八套画法放在一页：shadcn 词典、可缩放下钻的交互版、十几个引擎对照、极简现代版、玻璃拟态、1-bit 抖动、手绘 28 种皮肤、实验性可视化。"
      batch={20}
    >
      {/* 引擎对照 + 词典：同一组数据换不同库画 */}
      {DictionarySection()}
      {InteractiveChartsSection()}
      {EngineChartsSection()}

      {/* 深色霓虹：深底 + 单一霓虹色 + 发光 */}
      {ChartDarkSection()}

      {/* 极简现代版：Recharts + shadcn Chart 容器 */}
      {ModernChartSection()}

      {/* 玻璃拟态：半透明 + 背景模糊 */}
      {GlassChartSection()}

      {/* 1-bit 抖动：Bayer 点阵填充 */}
      {DitherChartSection()}

      {/* 手绘：Rough.js 28 种风格皮肤 */}
      {HanddrawnChartSection()}

      {/* 发光 / 粒子 / 3D 风格化 */}
      {ChartStyleSection()}

      {/* 实验性：数据瀑布、频谱地形、关系星云… */}
      {ChartLabSection()}
    </GalleryPage>
  )
}
