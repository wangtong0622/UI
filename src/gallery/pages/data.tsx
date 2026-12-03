import { GalleryPage } from "@/gallery/frame"
import { AlertDeskSection } from "@/gallery/expansion"
import { DataWindowSection } from "@/gallery/expansion"
import { MetricStudio } from "@/gallery/metrics"
import { DataTableSection } from "@/gallery/data-table"
import { FileActionsSection } from "@/gallery/actions"
import { AlertDesigns } from "@/gallery/studios"
import { TableDesigns } from "@/gallery/studios"
import { NewDataCards } from "@/gallery/harvest-pages"

export function DataPage() {
  return (
    <GalleryPage
      id="data"
      kicker="数据"
      title="数据展示"
      note="表格、列表、指标卡、告警台、导入导出、计时器、贡献图。看清楚数据长什么样。"
    >
      {MetricStudio({})}
      {TableDesigns({})}
      {DataTableSection()}
      {AlertDeskSection()}
      {AlertDesigns({})}
      {DataWindowSection()}
      {FileActionsSection()}
      {NewDataCards()}
    </GalleryPage>
  )
}
