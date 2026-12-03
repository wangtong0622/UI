import { GalleryPage } from "@/gallery/frame"
import { ButtonsSection } from "@/gallery/buttons"
import { MoreButtonsSection } from "@/gallery/catalog"
import { ButtonLabSection } from "@/gallery/expansion"
import { NewButtonCards } from "@/gallery/harvest-pages"

export function ButtonPage() {
  return (
    <GalleryPage
      id="button"
      kicker="控件"
      title="按钮"
      note="点了会触发动作的都放这儿：普通按钮、状态按钮、纹理液体这些手感按钮，以及磁吸、闪光、变形、弹弓。按钮手感那一栏演示的是同一颗按钮怎么切加载、密度和危险确认。"
    >
      {ButtonsSection()}
      {MoreButtonsSection()}
      {ButtonLabSection()}
      {NewButtonCards()}
    </GalleryPage>
  )
}
