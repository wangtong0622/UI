import { GalleryPage } from "@/gallery/frame"
import { FontLabSection } from "@/gallery/fonts"
import { ColorStudio } from "@/gallery/studios"
import { FileStudio } from "@/gallery/studios"
import { ImageStudio } from "@/gallery/studios"
import { VideoStudio } from "@/gallery/studios"
import { NewMediaCards } from "@/gallery/harvest-pages"

export function MediaPage() {
  return (
    <GalleryPage
      id="media"
      kicker="外观"
      title="媒体"
      note="图片、视频、音频和文件：色度格、像素切换、拖影、文件夹、碎纸机，还有各种设备外观和配色。"
    >
      {NewMediaCards()}
      {VideoStudio()}
      {FileStudio()}
      {ImageStudio()}
      {FontLabSection()}
      {ColorStudio()}
    </GalleryPage>
  )
}
