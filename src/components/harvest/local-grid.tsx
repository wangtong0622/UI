import { InteractiveGridPattern } from "@/components/novel/interactive-grid"

export default function Preview() {
  return (
    <div className="relative h-full min-h-[24rem] overflow-hidden bg-background">
      <InteractiveGridPattern squares={[20, 12]} />
    </div>
  )
}
