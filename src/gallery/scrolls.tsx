import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Section } from "@/gallery/frame"
import { harvestByKind, HarvestFrame } from "@/gallery/harvest-stage"

const kinds = ["细条", "悬停", "胶囊", "内嵌", "横向", "进度", "暗轨", "亮轨", "双侧", "变短"] as const

export function ScrollStudio() {
  const extras = harvestByKind("scroll")
  const [kind, setKind] = useState<string>("细条")
  const extra = extras.find((item) => item.id === kind)
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const [bar, setBar] = useState("文件")
  const box = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const lines = Array.from({ length: 24 }, (_, index) => `第 ${index + 1} 行 · 设计过的滚动，没有系统三角箭头`)

  return (
    <Section id="scrolls" kicker="滚动" title="十条滚动，不再用系统箭头" note="左边目录和右边内容已经换成细滚动条。这里一次看一种，另外有右键菜单、应用菜单条、左右分栏和回到顶部。">
      <div className="flex flex-wrap gap-1">
        {kinds.map((item) => (
          <Button key={item} size="sm" className="shrink-0" variant={item === kind ? "default" : "outline"} onClick={() => setKind(item)}>{item}</Button>
        ))}
        {extras.map((item) => (
          <Button key={item.id} size="sm" className="shrink-0" variant={item.id === kind ? "default" : "outline"} onClick={() => setKind(item.id)}>{item.label}</Button>
        ))}
      </div>
      {extra ? <HarvestFrame id={extra.id} /> : <div
        ref={box}
        className={`thin-scroll relative h-64 overflow-auto rounded-2xl border p-4 ${kind === "悬停" ? "opacity-70 hover:opacity-100" : ""} ${kind === "暗轨" ? "bg-zinc-950 text-white" : ""} ${kind === "内嵌" ? "bg-muted/40" : ""}`}
        onScroll={(event) => {
          const node = event.currentTarget
          const next = node.scrollHeight - node.clientHeight
          setProgress(next <= 0 ? 0 : node.scrollTop / next)
        }}
        onContextMenu={(event) => {
          event.preventDefault()
          const rect = event.currentTarget.getBoundingClientRect()
          setMenu({ x: event.clientX - rect.left, y: event.clientY - rect.top })
        }}
      >
        {kind === "进度" && <div className="sticky top-0 mb-3 h-1 rounded-full bg-muted"><div className="h-full rounded-full bg-foreground" style={{ width: `${progress * 100}%` }} /></div>}
        {kind === "横向" ? (
          <div className="flex w-max gap-3">
            {lines.slice(0, 10).map((line) => <div key={line} className="h-40 w-36 shrink-0 rounded-xl border p-3 text-sm">{line}</div>)}
          </div>
        ) : kind === "双侧" ? (
          <div className="grid h-full grid-cols-2 gap-3">
            <div className="thin-scroll h-52 overflow-auto rounded-xl border p-3 text-sm">{lines.map((line) => <p key={line}>{line}</p>)}</div>
            <div className="thin-scroll h-52 overflow-auto rounded-xl border p-3 text-sm">{lines.map((line) => <p key={`r-${line}`}>{line}</p>)}</div>
          </div>
        ) : (
          <div className={kind === "变短" ? "pr-6" : ""}>
            {lines.map((line) => <p key={line} className="py-1 text-sm">{line}</p>)}
          </div>
        )}
        {menu && (
          <div className="absolute z-10 w-28 rounded-lg border bg-card p-1 text-sm shadow" style={{ left: menu.x, top: menu.y }}>
            {["复制", "置顶", "关闭"].map((item) => (
              <button key={item} type="button" className="block w-full rounded px-2 py-1 text-left hover:bg-muted" onClick={() => setMenu(null)}>{item}</button>
            ))}
          </div>
        )}
      </div>}
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-1 rounded-lg border p-1 text-sm">
          {["文件", "编辑", "查看"].map((item) => (
            <button key={item} type="button" className={`rounded px-2 py-1 ${bar === item ? "bg-foreground text-background" : ""}`} onClick={() => setBar(item)}>{item}</button>
          ))}
        </div>
        <Button size="sm" variant="outline" onClick={() => box.current?.scrollTo({ top: 0, behavior: "smooth" })}>回到顶部</Button>
      </div>
      <p className="text-sm text-muted-foreground">菜单条停在「{bar}」。在滚动区域里右键可以打开菜单。</p>
    </Section>
  )
}
