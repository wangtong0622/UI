/**
 * @gallery card
 * @label 滚动叠卡
 * @source 本地
 */
import ScrollStack, { ScrollStackItem } from "@/components/novel/scroll-stack"

export default function Preview() {
  return (
    <div className="h-full min-h-[24rem] overflow-auto">
      <ScrollStack>
        <ScrollStackItem>第一张先铺开。</ScrollStackItem>
        <ScrollStackItem>第二张叠上来。</ScrollStackItem>
        <ScrollStackItem>继续往下，第三张压住前面。</ScrollStackItem>
      </ScrollStack>
    </div>
  )
}
