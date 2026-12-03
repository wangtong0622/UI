/**
 * @gallery text
 * @label 翻字
 * @source 本地
 */
import { TextRoll } from "@/components/novel/text-roll"

export default function Preview() {
  return (
    <div className="grid h-full min-h-[24rem] place-items-center text-5xl font-semibold">
      <TextRoll>翻过来</TextRoll>
    </div>
  )
}
