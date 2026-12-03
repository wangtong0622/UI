/**
 * @gallery cursor
 * @label 跟随指针
 * @source 本地
 */
import { Pointer } from "@/components/novel/pointer-follow"

export default function Preview() {
  return (
    <div className="relative grid h-full min-h-[24rem] place-items-center rounded-2xl border border-dashed bg-background">
      <p className="text-sm text-muted-foreground">在这块区域里移动</p>
      <Pointer />
    </div>
  )
}
