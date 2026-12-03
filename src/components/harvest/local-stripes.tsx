/**
 * @gallery bg
 * @label 斜纹
 * @source 本地
 */
import { StripedPattern } from "@/components/novel/striped-pattern"

export default function Preview() {
  return (
    <div className="relative h-full min-h-[24rem] overflow-hidden bg-background text-foreground/40">
      <StripedPattern />
      <p className="relative z-20 grid h-full place-items-center text-sm text-foreground">斜纹底</p>
    </div>
  )
}
