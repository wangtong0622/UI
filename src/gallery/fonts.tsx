import { useState } from "react"
import "@fontsource-variable/bricolage-grotesque"
import "@fontsource-variable/dm-sans"
import "@fontsource-variable/fraunces"
import "@fontsource-variable/instrument-sans"
import "@fontsource-variable/jetbrains-mono"
import "@fontsource-variable/literata"
import "@fontsource-variable/newsreader"
import "@fontsource-variable/outfit"
import "@fontsource-variable/syne"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"
import { NumberFlow } from "@/components/ui/number-flow"
import { Panel, Section } from "@/gallery/frame"

const fonts = [
  { name: "Geist", family: '"Geist Variable", sans-serif', note: "现在界面用的" },
  { name: "Instrument Sans", family: '"Instrument Sans Variable", sans-serif', note: "产品界面" },
  { name: "Outfit", family: '"Outfit Variable", sans-serif', note: "几何" },
  { name: "DM Sans", family: '"DM Sans Variable", sans-serif', note: "中性" },
  { name: "Syne", family: '"Syne Variable", sans-serif', note: "标题更紧" },
  { name: "Bricolage", family: '"Bricolage Grotesque Variable", sans-serif', note: "粗标题" },
  { name: "Fraunces", family: '"Fraunces Variable", serif', note: "软衬线" },
  { name: "Newsreader", family: '"Newsreader Variable", serif', note: "阅读" },
  { name: "Literata", family: '"Literata Variable", serif', note: "正文衬线" },
  { name: "JetBrains Mono", family: '"JetBrains Mono Variable", monospace', note: "数字" },
]

export function FontLabSection() {
  const [font, setFont] = useState(fonts[1])
  return (
    <Section
      id="fonts"
      kicker="字体"
      title="换一套字再看同一块界面"
      note="字从 Fontsource 拉下来，只在这一页加载。点一个名字，这块示例里的标题、正文、数字和按钮一起换。"
    >
      <Panel title={font.name} source={font.note}>
        <div className="mb-4 flex flex-wrap gap-2">
          {fonts.map((item) => (
            <Button
              key={item.name}
              size="sm"
              variant={item.name === font.name ? "default" : "outline"}
              onClick={() => setFont(item)}
            >
              {item.name}
            </Button>
          ))}
        </div>
        <div className="rounded-xl border p-6" style={{ fontFamily: font.family }}>
          <p className="text-xs text-muted-foreground">组件陈列</p>
          <h3 className="mt-2 text-3xl font-medium tracking-tight">让数据自己说话</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            柱状、桑基、登录和告警放在同一套字里，才能看出它适不适合产品。
          </p>
          <p className="mt-4 text-4xl font-medium tabular-nums">
            <NumberFlow value={12840} />
          </p>
          <div className="mt-4 max-w-xs">
            <DatePicker placeholder="选一个日期" />
          </div>
          <button type="button" className="mt-4 rounded-lg bg-foreground px-3 py-1.5 text-sm text-background">
            继续
          </button>
        </div>
      </Panel>
    </Section>
  )
}
