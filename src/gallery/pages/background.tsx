import { GalleryPage } from "@/gallery/frame"
import { ParticleLabSection } from "@/gallery/particles"
import { NewBgCards } from "@/gallery/harvest-pages"

export function BackgroundPage() {
  return (
    <GalleryPage
      id="background"
      kicker="外观"
      title="背景光效"
      note="铺满一屏的：网格、极光、噪点、光束、星群、渐变、流体。粒子那几种也在这。"
    >
      {ParticleLabSection()}
      {NewBgCards()}
    </GalleryPage>
  )
}
