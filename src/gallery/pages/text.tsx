import { GalleryPage } from "@/gallery/frame"
import { TextSection } from "@/gallery/catalog"
import { TextLabSection } from "@/gallery/expansion"
import { NewTextCards } from "@/gallery/harvest-pages"

export function TextPage() {
  return (
    <GalleryPage
      id="text"
      kicker="动效"
      title="文字"
      note="字的玩法：打字、变形、遮罩、3D、故障、渐变、逐字。文字切换那一栏是同一句话换十二种出场，方便横向比。"
    >
      {TextSection()}
      {TextLabSection()}
      {NewTextCards()}
    </GalleryPage>
  )
}
