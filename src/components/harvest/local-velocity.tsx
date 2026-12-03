/**
 * @gallery scroll
 * @label 滚动字带
 * @source 本地
 */
import ScrollVelocity from "@/components/novel/scroll-velocity"

export default function Preview() {
  return (
    <div className="grid h-full min-h-[24rem] place-items-center overflow-hidden">
      <ScrollVelocity texts={["新颖组件", "再看三百"]} velocity={40} />
    </div>
  )
}
