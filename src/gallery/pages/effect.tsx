import { GalleryPage } from "@/gallery/frame"
import { SurfaceSection } from "@/gallery/catalog"
import { EffectLabSection } from "@/gallery/expansion"
import { MotionSection } from "@/gallery/motion"
import { NewFxCards } from "@/gallery/harvest-pages"

export function EffectPage() {
  return (
    <GalleryPage
      id="effect"
      kicker="动效"
      title="特效"
      note="材质与转场：模糊、扭曲、液态、噪点、半调、粒子。特效切换那一栏是一次只放一种背景的对比。"
    >
      {SurfaceSection()}
      {EffectLabSection()}
      {MotionSection()}
      {NewFxCards()}
    </GalleryPage>
  )
}
