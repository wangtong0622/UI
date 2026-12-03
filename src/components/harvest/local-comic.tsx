/**
 * @gallery text
 * @label 漫画字
 * @source 本地
 */
import { ComicText } from "@/components/novel/comic-text"

export default function Preview() {
  return (
    <div className="grid h-full min-h-[24rem] place-items-center bg-white">
      <ComicText fontSize={4}>新组件</ComicText>
    </div>
  )
}
