import { useState } from "react"
import { BellIcon, HouseIcon, SearchIcon, SettingsIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Panel, Section } from "@/gallery/frame"

const pages = ["概览", "告警", "图表", "设置"]

const tops = ["文字链接", "下拉面板", "居中标志", "中间搜索", "图标文字", "滚动变实", "胶囊高亮", "右侧操作", "宽面板", "窄屏按钮"] as const
const sides = ["只留图标", "分组", "子菜单", "当前项", "底部账号", "数字徽标", "搜索过滤", "图标文字", "悬停展开", "深色栏"] as const

export function MenuLabSection() {
  return (
    <Section
      id="menus"
      kicker="菜单"
      title="顶栏十种，侧栏十种"
      note="画在这一页里，不替换左边的总目录。点菜单里的一项，下面的句子会跟着变。对照过 shadcn、Origin、Mantine、Ant Design、Arco 和 React Bits 的导航。"
    >
      <TopBars />
      <SideBars />
    </Section>
  )
}

function TopBars() {
  const [kind, setKind] = useState<(typeof tops)[number]>("文字链接")
  const [page, setPage] = useState("概览")
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [query, setQuery] = useState("")
  return (
    <Panel title="顶部菜单" source={kind}>
      <div className="mb-3 flex flex-wrap gap-2">
        {tops.map((item) => (
          <Button key={item} size="sm" variant={item === kind ? "default" : "outline"} onClick={() => { setKind(item); setOpen(false) }}>
            {item}
          </Button>
        ))}
      </div>
      <div className={`overflow-hidden rounded-xl border ${kind === "滚动变实" && solid ? "bg-card shadow-sm" : "bg-muted/40"}`}>
        <div className={`flex items-center gap-3 px-4 py-3 ${kind === "居中标志" || kind === "中间搜索" ? "justify-center" : "justify-between"}`}>
          {kind !== "中间搜索" && <span className="text-sm font-medium">陈列</span>}
          {kind === "中间搜索" && (
            <Input value={query} placeholder="搜索告警" aria-label="搜索" className="max-w-xs" onChange={(event) => setQuery(event.target.value)} />
          )}
          {kind !== "窄屏按钮" && kind !== "中间搜索" && (
            <div className="flex flex-wrap items-center gap-1">
              {pages.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`rounded-full px-3 py-1 text-sm ${page === item ? "bg-foreground text-background" : "text-muted-foreground"}`}
                  onClick={() => setPage(item)}
                >
                  {kind === "图标文字" ? <span className="inline-flex items-center gap-1"><HouseIcon className="size-3" />{item}</span> : item}
                </button>
              ))}
            </div>
          )}
          {kind === "窄屏按钮" && (
            <Button size="sm" variant="outline" onClick={() => setOpen((value) => !value)}>{open ? "收起" : "菜单"}</Button>
          )}
          {kind === "右侧操作" && <Button size="sm">新建</Button>}
          {kind === "下拉面板" && (
            <Button size="sm" variant="outline" onClick={() => setOpen((value) => !value)}>产品</Button>
          )}
        </div>
        {kind === "滚动变实" && (
          <div className="px-4 pb-3">
            <Button size="sm" variant="outline" onClick={() => setSolid((value) => !value)}>{solid ? "回到透明" : "模拟滚过"}</Button>
          </div>
        )}
        {(kind === "下拉面板" || kind === "宽面板") && open && (
          <div className="grid gap-2 border-t bg-card p-4 sm:grid-cols-3">
            {pages.map((item) => (
              <button key={item} type="button" className="rounded-lg border px-3 py-4 text-left text-sm" onClick={() => setPage(item)}>
                {item}
              </button>
            ))}
          </div>
        )}
        {kind === "窄屏按钮" && open && (
          <div className="grid border-t">
            {pages.map((item) => (
              <button key={item} type="button" className="px-4 py-2 text-left text-sm" onClick={() => { setPage(item); setOpen(false) }}>{item}</button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">当前：{page}{query ? ` · 搜索「${query}」` : ""}</p>
    </Panel>
  )
}

function SideBars() {
  const [kind, setKind] = useState<(typeof sides)[number]>("分组")
  const [page, setPage] = useState("概览")
  const [open, setOpen] = useState(true)
  const [query, setQuery] = useState("")
  const items = pages.filter((item) => item.includes(query))
  const dark = kind === "深色栏"
  return (
    <Panel title="左侧菜单" source={kind}>
      <div className="mb-3 flex flex-wrap gap-2">
        {sides.map((item) => (
          <Button key={item} size="sm" variant={item === kind ? "default" : "outline"} onClick={() => setKind(item)}>
            {item}
          </Button>
        ))}
      </div>
      <div className={`grid overflow-hidden rounded-xl border ${kind === "只留图标" || kind === "悬停展开" ? "grid-cols-[auto_1fr]" : "grid-cols-[12rem_1fr]"} ${dark ? "bg-zinc-950 text-white" : ""}`}>
        <div
          className={`border-r p-2 ${dark ? "border-white/10" : ""} ${kind === "悬停展开" ? "w-14 hover:w-40" : ""}`}
          onMouseEnter={() => kind === "悬停展开" && setOpen(true)}
          onMouseLeave={() => kind === "悬停展开" && setOpen(false)}
        >
          {kind === "搜索过滤" && (
            <Input value={query} placeholder="过滤" aria-label="过滤菜单" className="mb-2" onChange={(event) => setQuery(event.target.value)} />
          )}
          {kind === "分组" && <p className={`px-2 pb-1 text-xs ${dark ? "text-white/50" : "text-muted-foreground"}`}>值班</p>}
          {items.map((item) => (
            <button
              key={item}
              type="button"
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm ${page === item ? (dark ? "bg-white text-black" : "bg-foreground text-background") : ""}`}
              onClick={() => setPage(item)}
            >
              <HouseIcon className="size-4 shrink-0" />
              {(kind !== "只留图标" && (kind !== "悬停展开" || open)) && <span>{item}</span>}
              {kind === "数字徽标" && item === "告警" && <span className="ml-auto rounded-full bg-destructive px-1.5 text-[10px] text-white">4</span>}
            </button>
          ))}
          {kind === "子菜单" && (
            <div className="mt-1">
              <button type="button" className="px-2 py-1 text-xs text-muted-foreground" onClick={() => setOpen((value) => !value)}>
                {open ? "收起图表" : "展开图表"}
              </button>
              {open && ["词典", "交互"].map((item) => (
                <button key={item} type="button" className="block w-full px-4 py-1 text-left text-sm" onClick={() => setPage(item)}>{item}</button>
              ))}
            </div>
          )}
          {kind === "底部账号" && <p className={`mt-6 px-2 text-xs ${dark ? "text-white/60" : "text-muted-foreground"}`}>林夏</p>}
        </div>
        <div className="flex items-center gap-3 p-6 text-sm">
          <SearchIcon className="size-4" />
          <span>现在在 {page}</span>
          <SettingsIcon className="size-4" />
          <BellIcon className="size-4" />
        </div>
      </div>
    </Panel>
  )
}
