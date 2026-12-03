/**
 * @gallery cursor
 * @label 流体光标
 * @source 本地
 */
import SplashCursor from "@/components/novel/splash-cursor"

export default function Preview() {
  return (
    <div className="relative h-full min-h-[24rem] overflow-hidden bg-zinc-950">
      <SplashCursor contained />
    </div>
  )
}
