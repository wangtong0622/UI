/**
 * @gallery media
 * @label 像素切换
 * @source 本地
 */
import PixelTransition from "@/components/novel/pixel-transition"

export default function Preview() {
  return (
    <div className="grid h-full min-h-[24rem] place-items-center">
      <PixelTransition
        firstContent={<div className="grid h-full place-items-center bg-zinc-950 text-2xl text-white">悬停</div>}
        secondContent={<div className="grid h-full place-items-center bg-amber-300 text-2xl text-zinc-950">像素</div>}
      />
    </div>
  )
}
