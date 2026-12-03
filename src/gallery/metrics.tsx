import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Section } from "@/gallery/frame"

const titles = ["折线", "环比", "三环", "液位", "可用性", "子弹", "目标", "对比", "迷你柱", "热力周", "仪表", "排行", "涨跌", "堆叠", "地区", "跳动", "燃尽", "队列", "火花", "日月"] as const

export function MetricStudio({ legacy }: { legacy?: React.ReactNode }) {
  const [index, setIndex] = useState(0)
  const legacyOn = Boolean(legacy) && index === titles.length
  const title = titles[Math.min(index, titles.length - 1)]
  return (
    <Section id="product-metrics" kicker="指标" title="二十张不同的指标卡" note={`每张版式不一样。共 ${titles.length + (legacy ? 1 : 0)} 种，原来的产品块在最后一项。`}>
      <div className="flex flex-wrap gap-1">
        {titles.map((item, itemIndex) => (
          <Button key={item} size="sm" className="shrink-0" variant={itemIndex === index ? "default" : "outline"} onClick={() => setIndex(itemIndex)}>{item}</Button>
        ))}
        {legacy && <Button size="sm" className="shrink-0" variant={legacyOn ? "default" : "outline"} onClick={() => setIndex(titles.length)}>原来的</Button>}
      </div>
      {/* 指标卡高度统一，内容垂直居中，右边补一张说明，省得下面一大片空白 */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="flex min-h-[22rem] items-center rounded-2xl border bg-card p-6">
          {legacyOn ? legacy : <Metric kind={title} />}
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-2xl border bg-muted/40 p-5">
          <div>
            <p className="text-xs tracking-wide text-muted-foreground">当前</p>
            <p className="mt-1 text-lg font-medium">{title}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              这张卡是 <span className="text-foreground">{title}</span> 版式。左边换个版式，右边这句说明跟着换。
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            共 {titles.length + (legacy ? 1 : 0)} 种
          </p>
        </div>
      </div>
    </Section>
  )
}

function Metric({ kind }: { kind: (typeof titles)[number] }) {
  const [n, setN] = useState(42)
  const [day, setDay] = useState(4)
  const [seg, setSeg] = useState(0)
  const [row, setRow] = useState<number | null>(null)
  const [up, setUp] = useState(true)
  useEffect(() => {
    if (kind !== "跳动") return
    const timer = window.setInterval(() => setN((value) => value + 1), 900)
    return () => window.clearInterval(timer)
  }, [kind])
  const bars = [8, 14, 11, 18, 16, 22, 19]
  if (kind === "折线") {
    return (
      <div>
        <p className="text-sm text-muted-foreground">拖到第 {day + 1} 天</p>
        <p className="text-4xl font-medium tabular-nums">{bars[day] * 120}</p>
        <input className="mt-4 w-full" type="range" min={0} max={6} value={day} onChange={(event) => setDay(Number(event.target.value))} />
        <svg viewBox="0 0 140 40" className="mt-3 h-16 w-full">
          <polyline fill="none" stroke="currentColor" strokeWidth="2" points={bars.map((value, index) => `${index * 22},${40 - value}`).join(" ")} />
          <circle cx={day * 22} cy={40 - bars[day]} r="3" />
        </svg>
      </div>
    )
  }
  if (kind === "环比") return <div><p className="text-xs text-muted-foreground">本周</p><p className="text-5xl font-medium">+18%</p><p className="text-sm text-emerald-600">比上周多 240 人</p></div>
  if (kind === "三环") return <div className="flex items-center gap-6"><Rings /><div><p className="text-sm">移动</p><p className="text-2xl font-medium">72%</p><button type="button" className="mt-2 text-xs underline" onClick={() => setN((value) => Math.min(100, value + 8))}>再走一圈 {n}</button></div></div>
  if (kind === "液位") return <div className="relative h-36 overflow-hidden rounded-xl bg-sky-100"><div className="absolute inset-x-0 bottom-0 bg-sky-500/80 transition-all" style={{ height: `${n}%` }} /><p className="relative p-4 text-sm">水位 {n}%</p><input className="relative mt-16 w-full" type="range" value={n} onChange={(event) => setN(Number(event.target.value))} /></div>
  if (kind === "可用性") return <div>{Array.from({ length: 14 }, (_, index) => <button key={index} type="button" className={`mr-1 mb-1 size-4 rounded-sm ${index === day ? "bg-amber-500" : "bg-emerald-500"}`} onClick={() => setDay(index)} />)}<p className="mt-2 text-sm">{day === 4 ? "第 5 天有一次超时" : `第 ${day + 1} 天正常`}</p></div>
  if (kind === "子弹") return <div><p className="text-sm">完成 {n}</p><div className="relative mt-3 h-4 rounded-full bg-muted"><div className="absolute inset-y-0 left-1/2 w-0.5 bg-foreground" /><div className="h-full rounded-full bg-sky-600" style={{ width: `${n}%` }} /></div><input className="mt-3 w-full" type="range" value={n} onChange={(event) => setN(Number(event.target.value))} /></div>
  if (kind === "目标") return <div className="text-center"><p className="text-5xl font-medium">{n}<span className="text-lg text-muted-foreground">/80</span></p><Button className="mt-3" size="sm" onClick={() => setN((value) => Math.min(80, value + 5))}>推进</Button></div>
  if (kind === "对比") return <div className="grid grid-cols-2 gap-3"><button type="button" className={`rounded-xl border p-4 ${up ? "bg-foreground text-background" : ""}`} onClick={() => setUp(true)}><p className="text-xs">支付</p><p className="text-3xl">128</p></button><button type="button" className={`rounded-xl border p-4 ${!up ? "bg-foreground text-background" : ""}`} onClick={() => setUp(false)}><p className="text-xs">登录</p><p className="text-3xl">54</p></button></div>
  if (kind === "迷你柱") return <div className="flex h-28 items-end gap-2">{bars.map((value, index) => <button key={index} type="button" className={`flex-1 rounded-t ${index === day ? "bg-foreground" : "bg-muted-foreground/40"}`} style={{ height: value * 4 }} onClick={() => setDay(index)} />)}</div>
  if (kind === "热力周") return <div className="grid grid-cols-7 gap-1">{Array.from({ length: 28 }, (_, index) => <button key={index} type="button" className="aspect-square rounded" style={{ background: `rgba(49,95,140,${0.15 + (index % 5) * 0.16})` }} onClick={() => setDay(index)} />)}<p className="col-span-7 text-sm">格 {day + 1}</p></div>
  if (kind === "仪表") return <div><svg viewBox="0 0 100 60" className="h-24"><path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="currentColor" opacity="0.2" strokeWidth="8" /><path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray={`${n * 1.2} 200`} /></svg><input type="range" value={n} onChange={(event) => setN(Number(event.target.value))} /></div>
  if (kind === "排行") return <ul>{["支付", "登录", "搜索"].map((name, index) => <li key={name}><button type="button" className="flex w-full justify-between py-2 text-left" onClick={() => setRow(index)}><span>{name}</span><span>{[128, 54, 17][index]}</span></button>{row === index && <p className="pb-2 text-xs text-muted-foreground">展开：这是{name}的明细。</p>}</li>)}</ul>
  if (kind === "涨跌") return <button type="button" className="text-left" onClick={() => setUp((value) => !value)}><p className="text-xs">告警指数</p><p className={`text-4xl font-medium ${up ? "text-emerald-600" : "text-rose-600"}`}>{up ? "+2.4" : "-1.1"}</p></button>
  if (kind === "堆叠") return <div><div className="flex h-8 overflow-hidden rounded-full">{[40, 35, 25].map((value, index) => <button key={index} type="button" className={index === seg ? "bg-foreground" : "bg-muted-foreground/30"} style={{ width: `${value}%` }} onClick={() => setSeg(index)} />)}</div><p className="mt-2 text-sm">{["严重", "警告", "提示"][seg]}</p></div>
  if (kind === "地区") return <div className="grid gap-2">{[["华东", 80], ["华北", 54], ["华南", 36]].map(([name, value]) => <button key={String(name)} type="button" className="text-left" onClick={() => setDay(Number(value))}><span className="text-sm">{name}</span><span className="mt-1 block h-2 rounded-full bg-foreground/80" style={{ width: `${value}%` }} /></button>)}<p className="text-sm">选中强度 {day}</p></div>
  if (kind === "跳动") return <p className="text-6xl font-medium tabular-nums">{n}</p>
  if (kind === "燃尽") return <div><p className="text-sm">预算还剩 {100 - n}</p><div className="mt-2 h-3 rounded-full bg-muted"><div className="h-full rounded-full bg-amber-500" style={{ width: `${n}%` }} /></div><Button className="mt-3" size="sm" onClick={() => setN((value) => Math.min(100, value + 10))}>再花一笔</Button></div>
  if (kind === "队列") return <div className="flex items-end gap-1">{Array.from({ length: n / 10 }, (_, index) => <span key={index} className="h-8 w-3 rounded-sm bg-foreground" />)}<Button size="sm" className="ml-3" onClick={() => setN((value) => Math.max(10, value - 10))}>消费</Button></div>
  if (kind === "火花") return <svg viewBox="0 0 80 24" className="h-10 w-full" onClick={() => setUp((value) => !value)}><polyline fill="none" stroke="currentColor" points={up ? "0,18 10,16 20,20 30,8 40,12 50,4 60,10 70,6" : "0,8 10,10 20,6 30,16 40,12 50,18 60,14 70,20"} /></svg>
  const sets = [[12, 18, 16, 22, 19, 24, 21], [40, 36, 48, 42, 55, 50, 58], [120, 110, 140, 132, 150, 144, 160]]
  return <div><div className="flex gap-2">{["日", "周", "月"].map((label, index) => <Button key={label} size="sm" variant={seg === index ? "default" : "outline"} onClick={() => setSeg(index)}>{label}</Button>)}</div><p className="mt-3 text-4xl font-medium">{sets[seg][6]}</p></div>
}

function Rings() {
  return (
    <svg viewBox="0 0 80 80" className="size-24">
      <circle cx="40" cy="40" r="28" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="6" />
      <circle cx="40" cy="40" r="28" fill="none" stroke="#e11d48" strokeWidth="6" strokeDasharray="120 180" />
      <circle cx="40" cy="40" r="18" fill="none" stroke="#16a34a" strokeWidth="6" strokeDasharray="70 120" />
      <circle cx="40" cy="40" r="8" fill="none" stroke="#2563eb" strokeWidth="6" />
    </svg>
  )
}
