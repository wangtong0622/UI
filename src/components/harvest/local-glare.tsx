/**
 * @gallery cursor
 * @label 眩光卡
 * @source 本地
 */
import GlareHover from "@/components/novel/glare-hover"

export default function Preview() {
  return (
    <div className="grid h-full min-h-[24rem] place-items-center">
      <GlareHover width="280px" height="180px" background="#111827" borderRadius="18px" glareColor="#f8fafc">
        <span className="text-sm text-white">把光标放上来</span>
      </GlareHover>
    </div>
  )
}
