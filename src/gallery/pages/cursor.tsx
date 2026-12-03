import { GalleryPage } from "@/gallery/frame"
import { NewCursorCards } from "@/gallery/harvest-pages"

export function CursorPage() {
  return (
    <GalleryPage
      id="cursor"
      kicker="动效"
      title="光标"
      note="跟着指针走的东西：光标、拖拽、磁吸、眩光、追视小脸。"
    >
      {NewCursorCards()}
    </GalleryPage>
  )
}
