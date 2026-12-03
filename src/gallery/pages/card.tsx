import { GalleryPage } from "@/gallery/frame"
import { ProductSection } from "@/gallery/catalog"
import { NewCardCards } from "@/gallery/harvest-pages"

export function CardPage() {
  return (
    <GalleryPage
      id="card"
      kicker="控件"
      title="卡片"
      note="装内容的东西：玻璃卡、票据、卡片堆、轮播、卡片翻转。产品块里那些指标卡也在这里，它们既是卡片也是数据。"
    >
      {ProductSection()}
      {NewCardCards()}
    </GalleryPage>
  )
}
