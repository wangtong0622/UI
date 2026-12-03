import { GalleryPage } from "@/gallery/frame"
import { MenuLabSection } from "@/gallery/menus"
import { MenuHierarchy } from "@/gallery/studios"
import { NewNavCards } from "@/gallery/harvest-pages"
import { NewOverlayCards } from "@/gallery/harvest-pages"

export function OverlayNavPage() {
  return (
    <GalleryPage
      id="overlay-nav"
      kicker="控件"
      title="浮层与导航"
      note="浮在上层的（气泡、弹窗、抽屉、提示）和带你去哪的（导航条、标签页、侧栏、菜单）。"
    >
      {MenuLabSection()}
      {MenuHierarchy()}
      {NewOverlayCards()}
      {NewNavCards()}
    </GalleryPage>
  )
}
