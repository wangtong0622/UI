import { GalleryPage } from "@/gallery/frame"
import { DictionarySection } from "@/gallery/dictionary"
import { InteractiveChartsSection } from "@/gallery/interactive-charts"
import { EngineChartsSection } from "@/gallery/fresh"

export function ChartPage() {
  return (
    <GalleryPage
      id="chart"
      kicker="数据"
      title="图表"
      note="同一件事换不同的画法：shadcn Chart 的词典、能缩放能下钻的交互版、还有十几套图表引擎。"
    >
      {DictionarySection()}
      {InteractiveChartsSection()}
      {EngineChartsSection()}
    </GalleryPage>
  )
}
