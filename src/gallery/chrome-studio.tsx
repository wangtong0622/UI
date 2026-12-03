import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Section } from "@/gallery/frame"

const groups = {
  反馈: ["横幅", "角标", "空状态", "骨架", "吐司", "进度", "结果", "徽标", "状态点", "行内提示"],
  导航: ["面包屑", "页码", "圆点", "步骤", "标签", "胶囊", "锚点", "返回", "迷你页", "加载更多"],
  弹层: ["对话框", "抽屉", "气泡", "命令", "悬停", "确认", "底部页", "全屏", "通知栈", "菜单"],
  选择: ["日历", "时间", "滑杆", "双滑块", "单选卡", "复选", "开关行", "验证码", "分段", "搜索"],
  展示: ["轮播", "头像", "树", "时间线", "折叠", "卡片轮", "引用", "按键", "空插画", "统计条"],
} as const

type Group = keyof typeof groups

export function ChromeStudio({ legacy }: { legacy?: React.ReactNode }) {
  const [group, setGroup] = useState<Group | "原来的">("反馈")
  const [item, setItem] = useState<string>(groups.反馈[0])
  return (
    <Section id="chrome-studio" kicker="零件" title="每一类十种样子" note="反馈、导航、弹层、选择、展示各自十个。原来的零件在「原来的」里，不再铺在下面。">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(groups) as Group[]).map((name) => (
          <Button key={name} size="sm" className="shrink-0" variant={name === group ? "default" : "outline"} onClick={() => { setGroup(name); setItem(groups[name][0]) }}>{name}</Button>
        ))}
        {legacy && <Button size="sm" className="shrink-0" variant={group === "原来的" ? "default" : "outline"} onClick={() => setGroup("原来的")}>原来的</Button>}
      </div>
      {group !== "原来的" && (
        <div className="flex flex-wrap gap-1">
          {groups[group].map((name) => (
            <Button key={name} size="sm" className="shrink-0" variant={name === item ? "secondary" : "ghost"} onClick={() => setItem(name)}>{name}</Button>
          ))}
        </div>
      )}
      <div className="min-h-48 rounded-2xl border bg-card p-5">
        {group === "原来的" ? legacy : <Piece name={item} />}
      </div>
    </Section>
  )
}

function Piece({ name }: { name: string }) {
  const [on, setOn] = useState(false)
  const [n, setN] = useState(1)
  const [text, setText] = useState("")
  if (name === "横幅") return <div className="flex items-center justify-between rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-950"><span>证书还有 9 天</span><button type="button" onClick={() => setOn(true)}>{on ? "已知道" : "知道了"}</button></div>
  if (name === "角标") return <button type="button" className="relative rounded-lg border px-3 py-2" onClick={() => setN((value) => value + 1)}>收件箱<span className="absolute -top-2 -right-2 rounded-full bg-rose-600 px-1.5 text-[10px] text-white">{n}</span></button>
  if (name === "空状态") return <div className="py-8 text-center"><p className="text-lg">这里还是空的</p><Button className="mt-3" size="sm" onClick={() => setOn(true)}>{on ? "已放进一条" : "放一条示例"}</Button></div>
  if (name === "骨架") return <button type="button" className="w-full text-left" onClick={() => setOn((value) => !value)}>{on ? <p>内容到了</p> : <div className="h-16 animate-pulse rounded-lg bg-muted" />}</button>
  if (name === "吐司") return <div><Button size="sm" onClick={() => setOn(true)}>弹出</Button>{on && <p className="mt-3 w-fit rounded-lg bg-foreground px-3 py-2 text-sm text-background">已保存</p>}</div>
  if (name === "进度") return <div><div className="h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-foreground" style={{ width: `${n * 20}%` }} /></div><Button className="mt-3" size="sm" onClick={() => setN((value) => Math.min(5, value + 1))}>前进</Button></div>
  if (name === "结果") return <div className="text-center"><p className="text-xl">{on ? "失败" : "成功"}</p><Button className="mt-2" size="sm" variant="outline" onClick={() => setOn((value) => !value)}>换一种</Button></div>
  if (name === "徽标") return <button type="button" className="rounded-full bg-emerald-600 px-2 py-0.5 text-xs text-white" onClick={() => setOn((value) => !value)}>{on ? "离线" : "在线"}</button>
  if (name === "状态点") return <button type="button" className="flex items-center gap-2 text-sm" onClick={() => setN((value) => (value + 1) % 3)}><span className={`size-2 rounded-full ${["bg-emerald-500", "bg-amber-500", "bg-rose-500"][n]}`} />{["正常", "缓慢", "中断"][n]}</button>
  if (name === "行内提示") return <p className="text-sm">邮箱 <button type="button" className="underline" onClick={() => setOn((value) => !value)}>{on ? "必须带 @" : "格式说明"}</button></p>
  if (name === "面包屑") return <p className="text-sm">{["首页", "图表", "桑基"].slice(0, n + 1).join(" / ")} <button type="button" className="ml-2 underline" onClick={() => setN((value) => Math.min(2, value + 1))}>往下</button></p>
  if (name === "页码") return <div className="flex gap-1">{[1, 2, 3, 4].map((page) => <button key={page} type="button" className={`size-8 rounded-md border ${n === page ? "bg-foreground text-background" : ""}`} onClick={() => setN(page)}>{page}</button>)}</div>
  if (name === "圆点") return <div className="flex gap-2">{[0, 1, 2, 3].map((page) => <button key={page} type="button" aria-label={`第 ${page + 1} 页`} className={`size-2.5 rounded-full ${n === page ? "bg-foreground" : "bg-muted-foreground/30"}`} onClick={() => setN(page)} />)}</div>
  if (name === "步骤") return <div className="flex gap-3 text-sm">{["账号", "验证", "完成"].map((label, index) => <button key={label} type="button" className={index <= n ? "font-medium" : "text-muted-foreground"} onClick={() => setN(index)}>{index + 1} {label}</button>)}</div>
  if (name === "标签") return <div className="flex gap-2">{["全部", "严重", "警告"].map((label, index) => <button key={label} type="button" className={`rounded-md border px-2 py-1 text-sm ${n === index ? "bg-foreground text-background" : ""}`} onClick={() => setN(index)}>{label}</button>)}</div>
  if (name === "胶囊") return <div className="inline-flex rounded-full bg-muted p-1">{["日", "周"].map((label, index) => <button key={label} type="button" className={`rounded-full px-3 py-1 text-sm ${n === index ? "bg-card" : ""}`} onClick={() => setN(index)}>{label}</button>)}</div>
  if (name === "锚点") return <div className="flex gap-3 text-sm">{["顶", "中", "底"].map((label) => <button key={label} type="button" className="underline" onClick={() => setText(label)}>{label}</button>)}<p className="text-muted-foreground">停在{text || "…"}</p></div>
  if (name === "返回") return <button type="button" className="text-sm" onClick={() => setOn((value) => !value)}>{on ? "已返回列表" : "← 返回"}</button>
  if (name === "迷你页") return <p className="text-sm"><button type="button" disabled={n === 1} onClick={() => setN((value) => value - 1)}>上</button> {n}/4 <button type="button" onClick={() => setN((value) => Math.min(4, value + 1))}>下</button></p>
  if (name === "加载更多") return <div><p className="text-sm">已显示 {n} 条</p><Button size="sm" className="mt-2" disabled={n >= 4} onClick={() => setN((value) => value + 1)}>{n >= 4 ? "没有了" : "再来一条"}</Button></div>
  if (name === "对话框" || name === "抽屉" || name === "全屏" || name === "底部页") return <div>{on && <div className={`mb-3 rounded-xl border p-4 ${name === "全屏" ? "min-h-32" : ""}`}>{name}里的内容</div>}<Button size="sm" onClick={() => setOn((value) => !value)}>{on ? "关闭" : `打开${name}`}</Button></div>
  if (name === "气泡") return <button type="button" className="rounded-md border px-2 py-1 text-sm" onClick={() => setOn((value) => !value)}>悬停说明{on && <span className="ml-2 rounded bg-foreground px-2 text-background">短说明</span>}</button>
  if (name === "命令") return <div><Input value={text} placeholder="搜命令" onChange={(event) => setText(event.target.value)} />{["导出", "导入", "清空"].filter((command) => command.includes(text)).map((command) => <button key={command} type="button" className="mt-1 block w-full rounded px-2 py-1 text-left text-sm hover:bg-muted" onClick={() => setOn(true)}>{command}</button>)}{on && <p className="mt-2 text-xs">已执行</p>}</div>
  if (name === "悬停") return <button type="button" className="text-sm underline" onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)}>看卡片{on && <span className="ml-2 rounded-lg border bg-card px-2 py-1 no-underline">预览</span>}</button>
  if (name === "确认") return <div className="text-sm">{on ? <span>确定删除？ <button type="button" onClick={() => setText("已删")}>确定</button></span> : <button type="button" onClick={() => setOn(true)}>删除</button>} {text}</div>
  if (name === "通知栈") return <div className="grid gap-1">{[0, 1, 2].slice(0, 3 - n).map((id) => <button key={id} type="button" className="rounded-lg border px-3 py-2 text-left text-sm" onClick={() => setN((value) => value + 1)}>通知 {id + 1} · 点掉</button>)}</div>
  if (name === "菜单") return <div className="w-36 rounded-lg border p-1 text-sm">{["复制", "重命名", "删除"].map((label) => <button key={label} type="button" className="block w-full rounded px-2 py-1 text-left hover:bg-muted" onClick={() => setText(label)}>{label}</button>)}<p className="px-2 text-xs text-muted-foreground">{text}</p></div>
  if (name === "日历") return <div className="grid grid-cols-7 gap-1 text-center text-sm">{Array.from({ length: 28 }, (_, index) => <button key={index} type="button" className={`rounded py-1 ${n === index ? "bg-foreground text-background" : ""}`} onClick={() => setN(index)}>{index + 1}</button>)}</div>
  if (name === "时间") return <p className="text-2xl tabular-nums"><button type="button" onClick={() => setN((value) => (value + 1) % 24)}>{String(n).padStart(2, "0")}</button>:30</p>
  if (name === "滑杆") return <input className="w-full" type="range" value={n * 10} onChange={(event) => setN(Math.round(Number(event.target.value) / 10))} />
  if (name === "双滑块") return <div><input className="w-full" type="range" value={n * 8} onChange={(event) => setN(Math.round(Number(event.target.value) / 8))} /><p className="text-sm">{n * 8} – 80</p></div>
  if (name === "单选卡") return <div className="grid grid-cols-3 gap-2">{["紧", "标准", "松"].map((label, index) => <button key={label} type="button" className={`rounded-xl border p-3 text-sm ${n === index ? "border-foreground" : ""}`} onClick={() => setN(index)}>{label}</button>)}</div>
  if (name === "复选") return <div className="grid gap-1 text-sm">{["邮件", "短信", "应用"].map((label) => <label key={label} className="flex gap-2"><input type="checkbox" onChange={() => setN((value) => value + 1)} />{label}</label>)}<p>选了 {n - 1}</p></div>
  if (name === "开关行") return <button type="button" className="flex w-full items-center justify-between text-sm" onClick={() => setOn((value) => !value)}><span>深色邮件</span><span className={`h-5 w-9 rounded-full p-0.5 ${on ? "bg-foreground" : "bg-muted"}`}><span className={`block size-4 rounded-full bg-card ${on ? "ml-auto" : ""}`} /></span></button>
  if (name === "验证码") return <div className="flex gap-2">{[0, 1, 2, 3].map((index) => <input key={index} className="h-10 w-10 rounded-md border text-center" maxLength={1} onChange={() => setN((value) => value + 1)} />)}<p className="mt-2 text-xs">{n > 1 ? "在填" : "四位"}</p></div>
  if (name === "分段") return <div className="inline-flex rounded-lg border p-1">{["表", "卡", "图"].map((label, index) => <button key={label} type="button" className={`rounded px-3 py-1 text-sm ${n === index ? "bg-foreground text-background" : ""}`} onClick={() => setN(index)}>{label}</button>)}</div>
  if (name === "搜索") return <div><Input value={text} placeholder="城市" onChange={(event) => setText(event.target.value)} />{["上海", "深圳", "北京"].filter((city) => city.includes(text)).map((city) => <button key={city} type="button" className="mt-1 block text-sm" onClick={() => setText(city)}>{city}</button>)}</div>
  if (name === "轮播") return <div className="flex items-center justify-between"><button type="button" onClick={() => setN((value) => (value + 2) % 3)}>上</button><p className="text-xl">第 {n + 1} 张</p><button type="button" onClick={() => setN((value) => (value + 1) % 3)}>下</button></div>
  if (name === "头像") return <div className="flex">{["林", "周", "何"].map((label) => <button key={label} type="button" className="-ml-2 grid size-9 place-items-center rounded-full border-2 border-card bg-sky-700 text-xs text-white first:ml-0" onClick={() => setText(label)}>{label}</button>)}<p className="ml-3 text-sm">{text || "点一个"}</p></div>
  if (name === "树") return <div className="text-sm"><button type="button" onClick={() => setOn((value) => !value)}>{on ? "▾" : "▸"} 图表</button>{on && <div className="ml-4">{["柱状", "折线"].map((label) => <button key={label} type="button" className="block" onClick={() => setText(label)}>{label}</button>)}</div>}<p>{text}</p></div>
  if (name === "时间线") return <ol className="border-l pl-4 text-sm">{["发现", "处理", "恢复"].map((label, index) => <li key={label} className="mb-2"><button type="button" className={n === index ? "font-medium" : ""} onClick={() => setN(index)}>{label}</button></li>)}</ol>
  if (name === "折叠") return <div><button type="button" className="text-sm" onClick={() => setOn((value) => !value)}>说明</button>{on && <p className="mt-2 text-sm text-muted-foreground">展开之后才看得到。</p>}</div>
  if (name === "卡片轮") return <button type="button" className="h-24 w-40 rounded-xl border text-sm" onClick={() => setN((value) => value + 1)}>卡片 {n}</button>
  if (name === "引用") return <blockquote className="border-l-2 pl-3 text-sm">控件要能改。<button type="button" className="ml-2 text-xs underline" onClick={() => setOn((value) => !value)}>{on ? "已收藏" : "收藏"}</button></blockquote>
  if (name === "按键") return <p className="text-sm">快捷键 <kbd className="rounded border px-1.5">{on ? "⌘K" : "?"}</kbd> <button type="button" className="underline" onClick={() => setOn((value) => !value)}>换</button></p>
  if (name === "空插画") return <div className="py-6 text-center"><div className="mx-auto h-12 w-16 rounded-lg border-2 border-dashed" /><p className="mt-2 text-sm">{on ? "有一张图了" : "没有图片"}</p><Button size="sm" className="mt-2" onClick={() => setOn(true)}>放一张</Button></div>
  return <div className="flex h-16 items-end gap-1">{[8, 14, 10, 18, 12].map((value, index) => <button key={index} type="button" className={`w-4 rounded-t ${n === index ? "bg-foreground" : "bg-muted-foreground/40"}`} style={{ height: value * 3 }} onClick={() => setN(index)} />)}</div>
}
