import { useState } from "react"
import hero from "@/assets/hero.png"
import { Button } from "@/components/ui/button"
import { harvestByKind, HarvestFrame } from "@/gallery/harvest-stage"
import { Input } from "@/components/ui/input"
import { Section } from "@/gallery/frame"

function Switcher({ title, note, items, legacy }: { title: string; note: string; items: { title: string; node: React.ReactNode }[]; legacy?: React.ReactNode }) {
  const [index, setIndex] = useState(0)
  const all = legacy ? [...items, { title: "原来的", node: legacy }] : items
  const item = all[index] ?? all[0]
  return (
    <Section id={title} kicker="新设计" title={title} note={`${note} 共 ${all.length} 种。`}>
      <div className="flex flex-wrap gap-1">
        {all.map((entry, entryIndex) => (
          <Button key={entry.title} size="sm" className="shrink-0" variant={entryIndex === index ? "default" : "outline"} onClick={() => setIndex(entryIndex)}>{entry.title}</Button>
        ))}
      </div>
      <div className="min-h-56 rounded-2xl border bg-card p-4">{item.node}</div>
    </Section>
  )
}

const alerts = [
  { name: "支付超时", level: "严重", time: "12:06" },
  { name: "验证码变慢", level: "警告", time: "13:40" },
  { name: "索引延迟", level: "提示", time: "14:22" },
  { name: "短信失败", level: "严重", time: "15:01" },
]

export function TableDesigns({ legacy }: { legacy?: React.ReactNode }) {
  return (
    <Switcher
      legacy={legacy}
      title="别的表"
      note="这八种不是原来那张表换按钮，是另外的排法。原来的表在最后一项。"
      items={[
        { title: "卡片", node: <CardTable /> },
        { title: "时间线", node: <TimeTable /> },
        { title: "看板", node: <BoardTable /> },
        { title: "主从", node: <SplitTable /> },
        { title: "日志", node: <LogTable /> },
        { title: "矩阵", node: <MatrixTable /> },
        { title: "树表", node: <TreeTable /> },
        { title: "日历格", node: <CalTable /> },
      ]}
    />
  )
}

function CardTable() {
  const [id, setId] = useState(alerts[0].name)
  return <div className="grid gap-2 sm:grid-cols-2">{alerts.map((row) => <button key={row.name} type="button" className={`rounded-xl border p-4 text-left ${id === row.name ? "bg-foreground text-background" : ""}`} onClick={() => setId(row.name)}><p className="text-xs opacity-70">{row.level}</p><p className="text-lg">{row.name}</p></button>)}</div>
}
function TimeTable() {
  const [id, setId] = useState(alerts[0].name)
  return <ol className="border-l pl-4">{alerts.map((row) => <li key={row.name} className="mb-3"><button type="button" className="text-left" onClick={() => setId(row.name)}><span className="text-xs text-muted-foreground">{row.time}</span><p className={id === row.name ? "font-medium" : ""}>{row.name}</p></button></li>)}</ol>
}
function BoardTable() {
  const [cols, setCols] = useState<Record<string, string[]>>({ 严重: ["支付超时", "短信失败"], 警告: ["验证码变慢"], 提示: ["索引延迟"] })
  return (
    <div className="grid grid-cols-3 gap-2 text-sm">
      {Object.entries(cols).map(([name, list]) => (
        <div key={name} className="rounded-xl bg-muted/50 p-2">
          <p className="mb-2 text-xs">{name}</p>
          {list.map((item) => (
            <button
              key={item}
              type="button"
              className="mb-1 block w-full rounded-lg bg-card px-2 py-2 text-left"
              onClick={() => setCols((current) => {
                const target = name === "严重" ? "警告" : "提示"
                return {
                  ...current,
                  [name]: current[name].filter((row) => row !== item),
                  [target]: [...current[target], item],
                }
              })}
            >
              {item}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
function SplitTable() {
  const [id, setId] = useState(alerts[0].name)
  return <div className="grid grid-cols-[1fr_1fr] overflow-hidden rounded-xl border"><div>{alerts.map((row) => <button key={row.name} type="button" className={`block w-full px-3 py-2 text-left text-sm ${id === row.name ? "bg-muted" : ""}`} onClick={() => setId(row.name)}>{row.name}</button>)}</div><div className="border-l p-4 text-sm"><p className="text-lg">{id}</p><p className="text-muted-foreground">明细在右边，不在同一张表里。</p></div></div>
}
function LogTable() {
  const [id, setId] = useState(0)
  return <div className="font-mono text-xs">{alerts.map((row, index) => <button key={row.name} type="button" className={`block w-full px-2 py-1 text-left ${id === index ? "bg-foreground text-background" : ""}`} onClick={() => setId(index)}>{row.time} {row.level} {row.name}</button>)}</div>
}
function MatrixTable() {
  const [cell, setCell] = useState("支付-严重")
  const services = ["支付", "登录", "搜索"]
  return <table className="w-full text-sm"><thead><tr><th /><th>严重</th><th>警告</th></tr></thead><tbody>{services.map((service) => <tr key={service}><td className="py-1">{service}</td>{["严重", "警告"].map((level) => <td key={level}><button type="button" className={`size-8 rounded ${cell === `${service}-${level}` ? "bg-foreground" : "bg-muted"}`} onClick={() => setCell(`${service}-${level}`)} /></td>)}</tr>)}</tbody></table>
}
function TreeTable() {
  const [open, setOpen] = useState(false)
  const [leaf, setLeaf] = useState("")
  return <div className="text-sm"><button type="button" onClick={() => setOpen((value) => !value)}>{open ? "▾" : "▸"} 支付</button>{open && <div className="ml-4">{["超时", "重试"].map((item) => <button key={item} type="button" className="block py-1" onClick={() => setLeaf(item)}>{item}</button>)}</div>}<p className="mt-2 text-muted-foreground">{leaf || "选叶子"}</p></div>
}
function CalTable() {
  const [day, setDay] = useState(12)
  return <div><div className="grid grid-cols-7 gap-1">{Array.from({ length: 28 }, (_, index) => <button key={index} type="button" className={`aspect-square rounded text-xs ${day === index ? "bg-foreground text-background" : "bg-muted"}`} onClick={() => setDay(index)}>{index + 1}</button>)}</div><p className="mt-2 text-sm">{day === 12 ? "12 日 · 支付超时" : `${day + 1} 日没有事故`}</p></div>
}

export function FormDesigns({ legacy }: { legacy?: React.ReactNode }) {
  const [done, setDone] = useState("")
  return (
    <>
    <Switcher
      legacy={legacy}
      title="别的表单"
      note="八种版式，不是在旧字段上再加一格。填完会写出结果。原来的表单在最后一项。"
      items={[
        { title: "一问", node: <OneAsk onDone={setDone} /> },
        { title: "左图", node: <SplitForm onDone={setDone} /> },
        { title: "大标题", node: <BigWizard onDone={setDone} /> },
        { title: "设置行", node: <SettingRows onDone={setDone} /> },
        { title: "发票", node: <InvoiceForm onDone={setDone} /> },
        { title: "搜索先行", node: <SearchFirst onDone={setDone} /> },
        { title: "浮动标签", node: <FloatLabel onDone={setDone} /> },
        { title: "分步卡", node: <StepCards onDone={setDone} /> },
      ]}
    />
    {done ? <p className="text-sm text-muted-foreground">刚才提交：{done}</p> : null}
    </>
  )
}

function OneAsk({ onDone }: { onDone: (value: string) => void }) {
  const [step, setStep] = useState(0)
  const [mail, setMail] = useState("")
  const asks = ["你的邮箱？", "团队叫什么？"]
  return <form onSubmit={(event) => { event.preventDefault(); if (step === 0) setStep(1); else onDone(mail) }}><p className="text-3xl font-medium">{asks[step]}</p><Input className="mt-4" value={mail} onChange={(event) => setMail(event.target.value)} /><Button className="mt-3" type="submit">{step === 0 ? "下一个" : "完成"}</Button></form>
}
function SplitForm({ onDone }: { onDone: (value: string) => void }) {
  return <div className="grid overflow-hidden rounded-xl border sm:grid-cols-2"><img src={hero} alt="" className="h-40 w-full object-cover" /><form className="p-4" onSubmit={(event) => { event.preventDefault(); onDone("左图") }}><Input placeholder="邮箱" required /><Button className="mt-3" type="submit">加入</Button></form></div>
}
function BigWizard({ onDone }: { onDone: (value: string) => void }) {
  const [n, setN] = useState(0)
  return <div><p className="text-5xl font-medium">0{n + 1}</p><p className="text-xl">{["创建空间", "邀请同事", "开始值班"][n]}</p><Button className="mt-4" onClick={() => { if (n === 2) onDone("向导"); else setN(n + 1) }}>继续</Button></div>
}
function SettingRows({ onDone }: { onDone: (value: string) => void }) {
  const [on, setOn] = useState(true)
  return <div className="divide-y">{[["邮件", on], ["短信", !on]].map(([label, value]) => <div key={String(label)} className="flex items-center justify-between py-3"><span>{label}</span><button type="button" className={`h-6 w-10 rounded-full ${value ? "bg-foreground" : "bg-muted"}`} onClick={() => setOn((current) => !current)} /></div>)}<Button className="mt-3" onClick={() => onDone(on ? "邮件开" : "邮件关")}>保存</Button></div>
}
function InvoiceForm({ onDone }: { onDone: (value: string) => void }) {
  const [qty, setQty] = useState(2)
  return <div className="font-serif"><p className="text-xs tracking-widest">INVOICE</p><p className="mt-2 flex justify-between">席位 <input className="w-16 border-b text-right" type="number" value={qty} onChange={(event) => setQty(Number(event.target.value))} /></p><p className="mt-4 text-right text-2xl">¥{qty * 48}</p><Button className="mt-3" onClick={() => onDone(`发票 ${qty}`)}>开具</Button></div>
}
function SearchFirst({ onDone }: { onDone: (value: string) => void }) {
  const [q, setQ] = useState("")
  const hits = ["支付超时", "登录变慢"].filter((item) => item.includes(q))
  return <div><Input value={q} placeholder="先搜再填" onChange={(event) => setQ(event.target.value)} />{hits.map((item) => <button key={item} type="button" className="mt-2 block text-sm" onClick={() => onDone(item)}>{item}</button>)}</div>
}
function FloatLabel({ onDone }: { onDone: (value: string) => void }) {
  const [value, setValue] = useState("")
  return <form onSubmit={(event) => { event.preventDefault(); onDone(value) }}><label className="relative block"><span className={`absolute left-3 transition-all ${value ? "top-1 text-[10px]" : "top-3 text-sm text-muted-foreground"}`}>邮箱</span><input className="h-14 w-full rounded-lg border px-3 pt-4" value={value} onChange={(event) => setValue(event.target.value)} /></label><Button className="mt-3" type="submit">提交</Button></form>
}
function StepCards({ onDone }: { onDone: (value: string) => void }) {
  const [n, setN] = useState(0)
  return <div className="flex gap-2">{["身份", "范围", "确认"].map((label, index) => <button key={label} type="button" className={`h-28 flex-1 rounded-xl border ${n === index ? "bg-foreground text-background" : ""}`} onClick={() => { setN(index); if (index === 2) onDone("分步") }}>{label}</button>)}</div>
}

const loginLooks = ["玻璃", "分屏", "底栏", "票根", "终端", "杂志", "手机", "叠卡", "全幅", "收据"] as const

export function LoginCardDesigns({ legacy }: { legacy?: React.ReactNode }) {
  const extras = harvestByKind("form")
  const [look, setLook] = useState<string>("玻璃")
  const showingLegacy = look === "原来的"
  const extra = extras.find((item) => item.id === look)
  const builtIn = (loginLooks as readonly string[]).includes(look)
  return (
    <Section id="login-cards" kicker="登录窗" title="十张不同的卡片" note="构图各自不同。原来的窗在最后一项，不再铺在下面。验证码也在这一排。">
      <div className="flex flex-wrap gap-1">{loginLooks.map((item) => <Button key={item} size="sm" className="shrink-0" variant={item === look ? "default" : "outline"} onClick={() => setLook(item)}>{item}</Button>)}{extras.map((item) => <Button key={item.id} size="sm" className="shrink-0" variant={item.id === look ? "default" : "outline"} onClick={() => setLook(item.id)}>{item.label}</Button>)}{legacy && <Button size="sm" className="shrink-0" variant={showingLegacy ? "default" : "outline"} onClick={() => setLook("原来的")}>原来的</Button>}</div>
      <div className="min-h-72 rounded-2xl border bg-muted/40 p-4">{extra ? <HarvestFrame id={extra.id} /> : showingLegacy ? legacy : builtIn ? <LoginLook look={look as (typeof loginLooks)[number]} /> : null}</div>
    </Section>
  )
}

function LoginLook({ look }: { look: (typeof loginLooks)[number] }) {
  const [inOk, setInOk] = useState(false)
  const submit = (event: React.FormEvent) => { event.preventDefault(); setInOk(true) }
  const fields = inOk ? <p className="text-sm">已进入</p> : <form onSubmit={submit} className="grid gap-2"><Input placeholder="邮箱" required /><Input type="password" placeholder="密码" required /><Button type="submit">进入</Button></form>
  if (look === "玻璃") return <div className="mx-auto max-w-sm rounded-2xl border border-white/40 bg-white/30 p-6 backdrop-blur">{fields}</div>
  if (look === "分屏") return <div className="grid overflow-hidden rounded-xl border sm:grid-cols-2"><div className="bg-foreground p-6 text-background"><p className="text-3xl">夜里值班</p></div><div className="bg-card p-6">{fields}</div></div>
  if (look === "底栏") return <div className="flex h-64 items-end"><div className="w-full rounded-t-2xl border bg-card p-4">{fields}</div></div>
  if (look === "票根") return <div className="mx-auto max-w-sm rounded-xl border border-dashed bg-card p-4"><p className="text-xs tracking-[0.3em]">ADMIT</p>{fields}</div>
  if (look === "终端") return <form onSubmit={submit} className="rounded-xl bg-zinc-950 p-4 font-mono text-sm text-emerald-300"><p>$ login</p><input className="mt-2 w-full bg-transparent outline-none" placeholder="email" /><Button className="mt-3" type="submit">{inOk ? "ok" : "run"}</Button></form>
  if (look === "杂志") return <div><p className="text-6xl font-medium leading-none">登录</p><p className="mt-2 max-w-xs text-sm text-muted-foreground">先看清，再决定留不留。</p><div className="mt-4 max-w-xs">{fields}</div></div>
  if (look === "手机") return <div className="mx-auto w-60 rounded-[2rem] border-8 border-foreground bg-card p-4">{fields}</div>
  if (look === "叠卡") return <div className="relative h-56"><div className="absolute top-6 left-8 h-32 w-56 rounded-xl border bg-muted" /><div className="absolute top-0 left-0 w-60 rounded-xl border bg-card p-4 shadow-lg">{fields}</div></div>
  if (look === "全幅") return <div className="rounded-xl bg-foreground p-8 text-background"><p className="text-4xl">回来继续</p><div className="mt-4 max-w-xs">{fields}</div></div>
  return <div className="mx-auto max-w-xs bg-card p-4 font-mono text-xs"><p>GALLERY</p><p className="my-2">席位 1</p>{fields}<p className="mt-2">合计 ¥0</p></div>
}

export function AlertDesigns({ legacy }: { legacy?: React.ReactNode }) {
  return (
    <Switcher
      legacy={legacy}
      title="别的告警台"
      note="六种新的值班界面。原来的列表在最后一项。"
      items={[
        { title: "状态页", node: <StatusPage /> },
        { title: "时间线", node: <IncidentLine /> },
        { title: "叠层", node: <StackNotes /> },
        { title: "横幅墙", node: <BannerWall /> },
        { title: "收件箱", node: <Inbox /> },
        { title: "值班墙", node: <Wall /> },
      ]}
    />
  )
}
function StatusPage() {
  const [name, setName] = useState("支付")
  return <div className="grid gap-2">{["支付", "登录", "搜索"].map((item) => <button key={item} type="button" className="flex justify-between rounded-lg border px-3 py-3 text-left" onClick={() => setName(item)}><span>{item}</span><span className={name === item ? "text-rose-600" : "text-emerald-600"}>{name === item ? "中断" : "正常"}</span></button>)}</div>
}
function IncidentLine() {
  const [id, setId] = useState(0)
  return <ol className="border-l pl-4 text-sm">{["12:06 发现", "12:20 切流", "12:48 恢复"].map((item, index) => <li key={item} className="mb-3"><button type="button" className={id === index ? "font-medium" : ""} onClick={() => setId(index)}>{item}</button></li>)}</ol>
}
function StackNotes() {
  const [list, setList] = useState(alerts.map((row) => row.name))
  return <div className="grid gap-2">{list.map((item) => <button key={item} type="button" className="rounded-xl border px-3 py-3 text-left" onClick={() => setList((current) => current.filter((row) => row !== item))}>{item} · 点掉</button>)}{list.length === 0 && <p className="text-sm text-muted-foreground">清完了</p>}</div>
}
function BannerWall() {
  const [on, setOn] = useState<string[]>(alerts.map((row) => row.name))
  return <div className="grid gap-1">{on.map((item) => <div key={item} className="flex justify-between bg-rose-600 px-3 py-2 text-sm text-white"><span>{item}</span><button type="button" onClick={() => setOn((current) => current.filter((row) => row !== item))}>关</button></div>)}</div>
}
function Inbox() {
  const [read, setRead] = useState<string[]>([])
  return <ul>{alerts.map((row) => <li key={row.name}><button type="button" className={`flex w-full justify-between px-2 py-2 text-left text-sm ${read.includes(row.name) ? "text-muted-foreground" : "font-medium"}`} onClick={() => setRead((current) => [...current, row.name])}><span>{row.name}</span><span>{row.time}</span></button></li>)}</ul>
}
function Wall() {
  const [on, setOn] = useState("支付")
  return <div className="grid grid-cols-2 gap-2">{["支付", "登录", "搜索", "推送"].map((item) => <button key={item} type="button" className={`h-24 rounded-xl border ${on === item ? "bg-foreground text-background" : ""}`} onClick={() => setOn(item)}>{item}</button>)}</div>
}

const tree = {
  产品: { 图表: ["柱状", "桑基", "折线"], 登录: ["窗口", "整页"] },
  值班: { 告警: ["严重", "警告"], 报表: ["日报", "周报"] },
} as const
type L1 = keyof typeof tree

export function MenuHierarchy() {
  const [l1, setL1] = useState<L1>("产品")
  const [l2, setL2] = useState<string>("图表")
  const [l3, setL3] = useState("桑基")
  const [mode, setMode] = useState("飞出")
  const modes = ["飞出", "瀑布", "侧栏树", "图标悬停", "巨型面板", "面包屑"]
  const path = `${l1} / ${l2} / ${l3}`
  const level2 = Object.keys(tree[l1])
  const level3 = tree[l1][l2 as keyof (typeof tree)[L1]] as readonly string[]
  return (
    <Section id="menus" kicker="菜单" title="一级、二级、三级" note="六种层级，不是同一种横条换颜色。点到三级，路径会写出来，面包屑可以退回。">
      <div className="flex flex-wrap gap-1">{modes.map((item) => <Button key={item} size="sm" variant={item === mode ? "default" : "outline"} onClick={() => setMode(item)}>{item}</Button>)}</div>
      <div className="min-h-64 rounded-2xl border p-4">
        {mode === "飞出" && <div className="flex gap-4"><div className="grid gap-1">{(Object.keys(tree) as L1[]).map((item) => <button key={item} type="button" className="rounded px-3 py-1 text-left text-sm hover:bg-muted" onClick={() => setL1(item)}>{item}</button>)}</div><div className="grid gap-1 border-l pl-4">{level2.map((item) => <button key={item} type="button" className="text-left text-sm" onClick={() => setL2(item)}>{item}</button>)}</div><div className="grid gap-1 border-l pl-4">{level3.map((item) => <button key={item} type="button" className="text-left text-sm" onClick={() => setL3(item)}>{item}</button>)}</div></div>}
        {mode === "瀑布" && <div>{(Object.keys(tree) as L1[]).map((item) => <div key={item}><button type="button" className="text-sm font-medium" onClick={() => setL1(item)}>{item}</button>{l1 === item && <div className="ml-4">{level2.map((child) => <div key={child}><button type="button" className="text-sm" onClick={() => setL2(child)}>{child}</button>{l2 === child && <div className="ml-4">{level3.map((leaf) => <button key={leaf} type="button" className="block text-sm text-muted-foreground" onClick={() => setL3(leaf)}>{leaf}</button>)}</div>}</div>)}</div>}</div>)}</div>}
        {mode === "侧栏树" && <div className="w-48 text-sm"><button type="button" onClick={() => setL1(l1 === "产品" ? "值班" : "产品")}>{l1}</button><div className="ml-3">{level2.map((item) => <div key={item}><button type="button" onClick={() => setL2(item)}>{item}</button><div className="ml-3">{(tree[l1][item as keyof (typeof tree)[L1]] as readonly string[]).map((leaf) => <button key={leaf} type="button" className="block text-muted-foreground" onClick={() => { setL2(item); setL3(leaf) }}>{leaf}</button>)}</div></div>)}</div></div>}
        {mode === "图标悬停" && <div className="group w-12 rounded-xl border p-2 hover:w-48"><p className="text-xs">≡</p><div className="hidden group-hover:block">{level3.map((leaf) => <button key={leaf} type="button" className="block text-sm" onClick={() => setL3(leaf)}>{l1}/{leaf}</button>)}</div></div>}
        {mode === "巨型面板" && <div className="grid gap-4 rounded-xl bg-muted/40 p-4 sm:grid-cols-3"><div>{(Object.keys(tree) as L1[]).map((item) => <button key={item} type="button" className="block text-lg" onClick={() => setL1(item)}>{item}</button>)}</div><div>{level2.map((item) => <button key={item} type="button" className="block" onClick={() => setL2(item)}>{item}</button>)}</div><div className="rounded-lg bg-card p-3 text-sm">{level3.map((leaf) => <button key={leaf} type="button" className="block py-1" onClick={() => setL3(leaf)}>{leaf}</button>)}</div></div>}
        {mode === "面包屑" && <p className="text-sm"><button type="button" className="underline" onClick={() => setL3(level3[0])}>{l1}</button> / <button type="button" className="underline" onClick={() => setL2(level2[0])}>{l2}</button> / {l3}</p>}
      </div>
      <p className="text-sm text-muted-foreground">路径：{path}</p>
    </Section>
  )
}

export function MarketMore({ legacy }: { legacy?: React.ReactNode }) {
  const items = ["翻牌", "评论楼", "上传队列", "评分分布", "标签", "折叠组", "悬浮菜单", "描述", "灯箱条", "竖步骤", "结果插画", "空插画"]
  const [index, setIndex] = useState(0)
  const [n, setN] = useState(2)
  return (
    <Section id="market-more" kicker="市面" title="又十二种常见块" note="和原来的穿梭、级联不是同一种。一次看一块。">
      <div className="flex flex-wrap gap-1">{items.map((item, itemIndex) => <Button key={item} size="sm" className="shrink-0" variant={itemIndex === index ? "default" : "outline"} onClick={() => setIndex(itemIndex)}>{item}</Button>)}{legacy && <Button size="sm" className="shrink-0" variant={index === -1 ? "default" : "outline"} onClick={() => setIndex(-1)}>原来的</Button>}</div>
      {index === -1 ? <div className="rounded-2xl border p-4">{legacy}</div> : <div className="min-h-40 rounded-2xl border p-4 text-sm">
        {index === 0 && <button type="button" className="text-5xl font-medium" onClick={() => setN((value) => value + 1)}>{1280 + n}</button>}
        {index === 1 && <Thread />}
        {index === 2 && <p>报告.csv <span className="ml-2 inline-block h-2 w-24 rounded-full bg-foreground" /></p>}
        {index === 3 && <div className="flex h-16 items-end gap-1">{[2, 5, 9, 4, 1].map((value, bar) => <button key={bar} type="button" className="w-6 bg-foreground" style={{ height: value * 6 }} onClick={() => setN(bar + 1)} />)}</div>}
        {index === 4 && <TagBox />}
        {index === 5 && <button type="button" onClick={() => setN((value) => value + 1)}>{n % 2 ? "收起说明" : "展开说明"}</button>}
        {index === 6 && <div className="flex justify-end"><button type="button" className="size-10 rounded-full bg-foreground text-background" onClick={() => setN((value) => value + 1)}>+</button></div>}
        {index === 7 && <dl className="grid grid-cols-[4rem_1fr] gap-y-1"><dt>编号</dt><dd>A-{n}</dd><dt>人</dt><dd><button type="button" onClick={() => setN((value) => value + 1)}>{n}</button></dd></dl>}
        {index === 8 && <button type="button" onClick={() => setN((value) => (value + 1) % 3)}><img src={hero} alt="" className="h-16 w-24 rounded object-cover" /></button>}
        {index === 9 && <ol className="border-l pl-3">{["填", "看", "走"].map((item, step) => <li key={item}><button type="button" onClick={() => setN(step)}>{item}</button></li>)}</ol>}
        {index === 10 && <div className="py-6 text-center"><div className="mx-auto size-12 rounded-full border" /><p className="mt-2">做完了</p></div>}
        {index === 11 && <div className="py-6 text-center text-muted-foreground"><div className="mx-auto h-10 w-16 border-2 border-dashed" /><p className="mt-2">还没有文件</p></div>}
        <p className="mt-2 text-xs text-muted-foreground">当前 {items[index]} · {n}</p>
      </div>}
    </Section>
  )
}
function Thread() {
  const [list, setList] = useState(["先看分页"])
  const [text, setText] = useState("")
  return <div><ul>{list.map((item) => <li key={item} className="border-b py-1">{item}</li>)}</ul><form className="mt-2 flex gap-2" onSubmit={(event) => { event.preventDefault(); if (text) setList((current) => [...current, text]); setText("") }}><Input value={text} onChange={(event) => setText(event.target.value)} /><Button type="submit" size="sm">回复</Button></form></div>
}
function TagBox() {
  const [tags, setTags] = useState(["支付"])
  const [text, setText] = useState("")
  return <form className="flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); if (text) setTags((current) => [...current, text]); setText("") }}>{tags.map((tag) => <button key={tag} type="button" className="rounded-full border px-2" onClick={() => setTags((current) => current.filter((item) => item !== tag))}>{tag}</button>)}<Input className="w-28" value={text} onChange={(event) => setText(event.target.value)} /></form>
}

export function LibraryMore({ legacy }: { legacy?: React.ReactNode }) {
  const items = ["登机牌", "转账", "通知叠", "灯箱", "玻璃卡", "标记菜单", "变形导航", "焦散", "半调", "收据", "卡片叠", "评分"]
  const [index, setIndex] = useState(0)
  const [n, setN] = useState(0)
  return (
    <Section id="library-more" kicker="更多库" title="十二个还没摆出来的样子" note="登机牌、转账、灯箱、玻璃、收据这些和下面已有的库不是重复的一块。一次一个。">
      <div className="flex flex-wrap gap-1">{items.map((item, itemIndex) => <Button key={item} size="sm" className="shrink-0" variant={itemIndex === index ? "default" : "outline"} onClick={() => setIndex(itemIndex)}>{item}</Button>)}{legacy && <Button size="sm" className="shrink-0" variant={index === -1 ? "default" : "outline"} onClick={() => setIndex(-1)}>原来的</Button>}</div>
      {index === -1 ? <div className="rounded-2xl border p-4">{legacy}</div> : <div className="min-h-40 overflow-hidden rounded-2xl border p-4">
        {index === 0 && <div className="flex justify-between border border-dashed p-4 font-mono text-xs"><div><p>GALLERY</p><p className="text-lg">12A</p></div><button type="button" onClick={() => setN((value) => value + 1)}>改签 {n}</button></div>}
        {index === 1 && <div><p className="text-sm">转到值班 · ¥{48 + n}</p><input type="range" value={n} max={20} onChange={(event) => setN(Number(event.target.value))} /></div>}
        {index === 2 && <button type="button" className="block rounded-xl border px-3 py-2 shadow" onClick={() => setN((value) => value + 1)}>通知 {n} · 点掉一层</button>}
        {index === 3 && <button type="button" onClick={() => setN((value) => (value + 1) % 3)}><img src={hero} alt="" className="h-28 w-full rounded object-cover" /></button>}
        {index === 4 && <div className="rounded-2xl border border-white/40 bg-white/20 p-6 backdrop-blur">液态玻璃 · 点按 {n}<Button className="mt-3" size="sm" onClick={() => setN((value) => value + 1)}>按</Button></div>}
        {index === 5 && <div className="grid w-40 gap-1">{["复制", "置顶", "删除"].map((item) => <button key={item} type="button" className="rounded px-2 py-1 text-left text-sm hover:bg-muted" onClick={() => setN(item.length)}>{item}</button>)}</div>}
        {index === 6 && <div className="flex gap-2 rounded-full bg-muted p-1">{["概览", "图表", "我的"].map((item, itemIndex) => <button key={item} type="button" className={`rounded-full px-3 py-1 text-sm ${n === itemIndex ? "bg-card" : ""}`} onClick={() => setN(itemIndex)}>{item}</button>)}</div>}
        {index === 7 && <div className="h-28 rounded-xl bg-[radial-gradient(circle_at_30%_30%,#fff,#93c5fd_40%,#1d4ed8)]" />}
        {index === 8 && <div className="h-28 rounded-xl" style={{ backgroundImage: "radial-gradient(#111 1px, transparent 1px)", backgroundSize: "8px 8px" }} />}
        {index === 9 && <div className="font-mono text-xs"><p>RECEIPT</p><p className="mt-2 flex justify-between">席位 <span>1</span></p><p className="flex justify-between">合计 <span>¥48</span></p></div>}
        {index === 10 && <div className="relative h-24"><div className="absolute top-4 left-6 h-16 w-40 rounded-xl border" /><button type="button" className="absolute top-0 left-0 h-16 w-40 rounded-xl border bg-card" onClick={() => setN((value) => value + 1)}>叠 {n}</button></div>}
        {index === 11 && <div className="flex gap-1">{[1, 2, 3, 4, 5].map((score) => <button key={score} type="button" className={n >= score ? "" : "opacity-30"} onClick={() => setN(score)}>★</button>)}</div>}
      </div>}
    </Section>
  )
}

const swatches = ["#0f172a", "#1d4ed8", "#0f766e", "#b45309", "#be123c", "#6d28d9", "#e7e5e4", "#facc15"]

export function ColorStudio() {
  const names = ["色板", "对比", "语义", "渐变", "网格", "品牌", "深浅", "色轮", "令牌", "样例"]
  const [index, setIndex] = useState(0)
  const [color, setColor] = useState(swatches[1])
  return (
    <Section id="colors" kicker="颜色" title="十种配色界面" note="选一个颜色，这块界面会跟着变。">
      <div className="flex flex-wrap gap-1">{names.map((item, itemIndex) => <Button key={item} size="sm" variant={itemIndex === index ? "default" : "outline"} onClick={() => setIndex(itemIndex)}>{item}</Button>)}</div>
      <div className="flex flex-wrap gap-2">{swatches.map((item) => <button key={item} type="button" aria-label={item} className={`size-7 rounded-full ${color === item ? "ring-2 ring-foreground ring-offset-2" : ""}`} style={{ background: item }} onClick={() => setColor(item)} />)}</div>
      <div className="min-h-36 rounded-2xl border p-4" style={{ background: index === 6 ? "#0c1222" : undefined, color: index === 6 ? "#fff" : undefined }}>
        {index === 0 && <div className="h-16 rounded-xl" style={{ background: color }} />}
        {index === 1 && <p className="rounded-lg px-3 py-6 text-center" style={{ background: color, color: "#fff" }}>白字在这块上</p>}
        {index === 2 && <div className="flex gap-2 text-xs"><span className="rounded bg-rose-600 px-2 py-1 text-white">危险</span><span className="rounded bg-amber-500 px-2 py-1">警告</span><span className="rounded px-2 py-1 text-white" style={{ background: color }}>品牌</span></div>}
        {index === 3 && <div className="h-20 rounded-xl" style={{ background: `linear-gradient(120deg, ${color}, #fff)` }} />}
        {index === 4 && <div className="grid grid-cols-4 gap-1">{swatches.map((item) => <div key={item} className="h-8 rounded" style={{ background: item }} />)}</div>}
        {index === 5 && <div><p className="text-xs">陈列</p><p className="text-3xl font-medium" style={{ color }}>品牌色标题</p></div>}
        {index === 6 && <p>深色底上的浅字，品牌点是 <span style={{ color }}>这个</span></p>}
        {index === 7 && <div className="mx-auto size-24 rounded-full" style={{ background: `conic-gradient(${swatches.join(",")})` }} />}
        {index === 8 && <p className="font-mono text-sm">--brand: {color}</p>}
        {index === 9 && <button type="button" className="rounded-lg px-3 py-2 text-white" style={{ background: color }}>用这个颜色的按钮</button>}
      </div>
    </Section>
  )
}

export function VideoStudio() {
  const names = ["影院", "画中画", "竖屏", "剪辑", "直播", "列表", "宽幕", "评论", "章节", "小窗"]
  const [index, setIndex] = useState(0)
  const [play, setPlay] = useState(false)
  const [t, setT] = useState(20)
  return (
    <Section id="video" kicker="视频" title="十种视频窗口" note="不播真实大文件。画面是色块，播放、进度和章节能点。">
      <div className="flex flex-wrap gap-1">{names.map((item, itemIndex) => <Button key={item} size="sm" variant={itemIndex === index ? "default" : "outline"} onClick={() => setIndex(itemIndex)}>{item}</Button>)}</div>
      <div className={`overflow-hidden rounded-2xl border bg-black text-white ${index === 2 ? "mx-auto h-[420px] w-60" : "h-72"} ${index === 6 ? "aspect-[21/9] h-auto" : ""}`}>
        <div className="relative h-full">
          <img src={hero} alt="" className={`h-full w-full object-cover opacity-80 ${play ? "" : "grayscale"}`} />
          <button type="button" className="absolute inset-0 grid place-items-center text-lg" onClick={() => setPlay((value) => !value)}>{play ? "暂停" : "播放"} · {names[index]}</button>
          {index === 1 && <div className="absolute right-3 bottom-12 h-16 w-24 overflow-hidden rounded border"><img src={hero} alt="" className="h-full w-full object-cover" /></div>}
          <input className="absolute inset-x-3 bottom-3" type="range" value={t} onChange={(event) => setT(Number(event.target.value))} />
          {index === 3 && <div className="absolute inset-x-0 bottom-8 flex gap-1 px-3">{[1, 2, 3, 4].map((clip) => <button key={clip} type="button" className="h-6 flex-1 bg-white/40" onClick={() => setT(clip * 20)} />)}</div>}
          {index === 8 && <div className="absolute top-3 left-3 flex gap-1">{["开场", "中段", "结尾"].map((chapter, chapterIndex) => <button key={chapter} type="button" className="rounded bg-black/60 px-2 text-xs" onClick={() => setT(chapterIndex * 30)}>{chapter}</button>)}</div>}
        </div>
      </div>
    </Section>
  )
}

const files = ["告警.csv", "封面.png", "周报.pdf", "备注.txt"]

export function FileStudio() {
  const names = ["栏式", "列表", "网格", "树预览", "拖入", "最近", "废纸篓", "分享", "版本", "路径"]
  const extras = harvestByKind("media")
  const [index, setIndex] = useState(0)
  const [extraId, setExtraId] = useState<string | null>(null)
  const [file, setFile] = useState(files[0])
  const [bin, setBin] = useState<string[]>([])
  return (
    <Section id="filewin" kicker="文件" title="十种文件窗口" note="点一个文件，预览会换。废纸篓会真的移走。">
      <div className="flex flex-wrap gap-1">{names.map((item, itemIndex) => <Button key={item} size="sm" variant={extraId === null && itemIndex === index ? "default" : "outline"} onClick={() => { setExtraId(null); setIndex(itemIndex) }}>{item}</Button>)}{extras.map((item) => <Button key={item.id} size="sm" variant={extraId === item.id ? "default" : "outline"} onClick={() => setExtraId(item.id)}>{item.label}</Button>)}</div>
      {extraId ? <HarvestFrame id={extraId} /> : <div className="grid min-h-48 gap-3 rounded-2xl border p-4 sm:grid-cols-[1fr_1fr]">
        <div>
          {index === 0 && <div className="grid grid-cols-3 gap-2 text-xs">{["名称", "种类", "时间"].map((item) => <div key={item}><p className="text-muted-foreground">{item}</p>{files.map((entry) => <button key={entry} type="button" className="block py-1" onClick={() => setFile(entry)}>{entry}</button>)}</div>)}</div>}
          {index !== 0 && index !== 4 && files.filter((entry) => !bin.includes(entry)).map((entry) => <button key={entry} type="button" className={`block w-full py-1 text-left text-sm ${file === entry ? "font-medium" : ""}`} onClick={() => setFile(entry)}>{entry}</button>)}
          {index === 4 && <div className="grid h-full place-items-center rounded-xl border border-dashed text-sm" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); setFile(event.dataTransfer.files[0]?.name || "放下的文件") }}>拖到这里</div>}
          {index === 6 && <Button size="sm" variant="outline" onClick={() => setBin((current) => [...current, file])}>丢掉 {file}</Button>}
        </div>
        <div className="rounded-xl bg-muted/40 p-3 text-sm">
          <p>{file}</p>
          {index === 8 && <p className="mt-2 text-xs text-muted-foreground">版本 3 · 今天 09:30</p>}
          {index === 7 && <Button className="mt-3" size="sm">复制链接</Button>}
          {index === 9 && <p className="mt-2 text-xs">值班 / 导出 / {file}</p>}
          {index === 2 && <img src={hero} alt="" className="mt-2 h-16 w-full rounded object-cover" />}
        </div>
      </div>}
    </Section>
  )
}

export function ImageStudio() {
  const names = ["灯箱", "胶片", "对比", "裁切", "瀑布", "拍立得", "印样", "全屏", "标注", "叠放"]
  const extras = harvestByKind("media")
  const [index, setIndex] = useState(0)
  const [extraId, setExtraId] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [n, setN] = useState(20)
  return (
    <Section id="imagewin" kicker="图片" title="十种图片窗口" note="图用封面这一张。灯箱、裁切、标注和叠放都能点。">
      <div className="flex flex-wrap gap-1">{names.map((item, itemIndex) => <Button key={item} size="sm" variant={extraId === null && itemIndex === index ? "default" : "outline"} onClick={() => { setExtraId(null); setIndex(itemIndex) }}>{item}</Button>)}{extras.map((item) => <Button key={item.id} size="sm" variant={extraId === item.id ? "default" : "outline"} onClick={() => setExtraId(item.id)}>{item.label}</Button>)}</div>
      {extraId ? <HarvestFrame id={extraId} /> : <div className="rounded-2xl border p-4">
        {index === 0 && <button type="button" onClick={() => setOpen(true)}><img src={hero} alt="" className="h-28 rounded object-cover" /></button>}
        {open && index === 0 && <button type="button" className="mt-3 block" onClick={() => setOpen(false)}><img src={hero} alt="" className="max-h-64 rounded" /></button>}
        {index === 1 && <div className="flex gap-2 overflow-auto">{[0, 1, 2, 3].map((item) => <button key={item} type="button" onClick={() => setN(item)}><img src={hero} alt="" className={`h-20 w-16 object-cover ${n === item ? "ring-2 ring-foreground" : ""}`} /></button>)}</div>}
        {index === 2 && <div className="grid grid-cols-2"><img src={hero} alt="" className="h-28 w-full object-cover grayscale" /><img src={hero} alt="" className="h-28 w-full object-cover" /></div>}
        {index === 3 && <div className="relative h-36 overflow-hidden"><img src={hero} alt="" className="h-full w-full object-cover" /><div className="absolute border-2 border-white" style={{ left: n, top: 16, width: 80, height: 60 }} /></div>}
        {index === 4 && <div className="columns-3 gap-2">{[28, 40, 24, 36].map((height) => <img key={height} src={hero} alt="" className="mb-2 w-full object-cover" style={{ height }} />)}</div>}
        {index === 5 && <div className="inline-block bg-white p-2 shadow"><img src={hero} alt="" className="h-28 w-24 object-cover" /><p className="pt-2 text-center text-xs">今天</p></div>}
        {index === 6 && <div className="grid grid-cols-4 gap-1">{Array.from({ length: 8 }, (_, item) => <img key={item} src={hero} alt="" className="h-12 w-full object-cover" />)}</div>}
        {index === 7 && <img src={hero} alt="" className="h-48 w-full rounded object-cover" />}
        {index === 8 && <div className="relative"><img src={hero} alt="" className="h-32 w-full object-cover" /><button type="button" className="absolute top-4 left-6 size-3 rounded-full bg-rose-500" onClick={() => setOpen((value) => !value)} />{open && <p className="text-xs">标注：超时发生在这里</p>}</div>}
        {index === 9 && <div className="relative h-28"><img src={hero} alt="" className="absolute top-2 left-6 h-24 w-32 object-cover" /><img src={hero} alt="" className="absolute top-0 left-0 h-24 w-32 object-cover ring-2 ring-white" /></div>}
        {index === 3 && <input type="range" value={n} max={80} onChange={(event) => setN(Number(event.target.value))} />}
      </div>}
    </Section>
  )
}
