import { GalleryPage } from "@/gallery/frame"
import { NewLoaderCards } from "@/gallery/harvest-pages"

export function LoaderPage() {
  return (
    <GalleryPage
      id="loader"
      kicker="动效"
      title="加载"
      note="等待中的样子：骨架屏和几种加载动画。"
    >
      {NewLoaderCards()}
    </GalleryPage>
  )
}
