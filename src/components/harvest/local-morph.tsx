/**
 * @gallery text
 * @label 变形字
 * @source 本地
 */
import { useEffect, useState } from "react"
import { TextMorph } from "@/components/novel/text-morph"

const words = ["登机牌", "像素雪", "液态玻璃", "花费环"]

export default function Preview() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % words.length), 1600)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="grid h-full min-h-[24rem] place-items-center text-4xl font-semibold">
      <TextMorph>{words[index]}</TextMorph>
    </div>
  )
}
