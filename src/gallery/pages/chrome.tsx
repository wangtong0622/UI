import { GalleryPage } from "@/gallery/frame"
import { ChromeSection } from "@/gallery/variety"
import { LibrariesSection } from "@/gallery/variety"
import { ChromeStudio } from "@/gallery/chrome-studio"
import { MarketPiecesSection } from "@/gallery/actions"
import { LibraryMore } from "@/gallery/studios"
import { MarketMore } from "@/gallery/studios"

export function ChromePage() {
  return (
    <GalleryPage
      id="chrome"
      kicker="数据"
      title="界面零件"
      note="shadcn 那套界面零件，加上市面常见和更多库里还没摆出来的。菜单、气泡、抽屉、命令面板都在这一栏。"
    >
      {ChromeSection()}
      {ChromeStudio({})}
      {MarketPiecesSection()}
      {MarketMore({})}
      {LibrariesSection()}
      {LibraryMore({})}
    </GalleryPage>
  )
}
