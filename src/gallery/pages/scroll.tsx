import { GalleryPage } from "@/gallery/frame"
import { ScrollStudio } from "@/gallery/scrolls"
import { NewScrollCards } from "@/gallery/harvest-pages"

export function ScrollPage() {
  return (
    <GalleryPage
      id="scroll"
      kicker="动效"
      title="滚动"
      note="滚了才出现的：视差、显字、展开、字带、序号、进度圆环。"
    >
      <ScrollStudio />
      {NewScrollCards()}
    </GalleryPage>
  )
}
