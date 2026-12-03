import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Panel, Section } from "@/gallery/frame"

export function FormsSection() {
  return (
    <Section
      id="forms"
      kicker="表单"
      title="字段、选择、开关"
      note="全部是 shadcn nova 拉下来的 Field、Input、Select、Checkbox、Switch。错误态写在字段下面。"
    >
      <Panel title="一份短表单" source="shadcn-ui/ui">
        <FieldGroup className="max-w-xl">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="name">姓名</FieldLabel>
              <Input id="name" placeholder="王汀" autoComplete="name" />
            </Field>
            <Field data-invalid="true">
              <FieldLabel htmlFor="mail">邮箱</FieldLabel>
              <Input
                id="mail"
                type="email"
                defaultValue="wang@"
                aria-invalid="true"
                autoComplete="email"
              />
              <FieldError>邮箱格式还不完整</FieldError>
            </Field>
          </div>
          <Field>
            <FieldLabel>角色</FieldLabel>
            <Select defaultValue="design">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="选择角色" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="design">设计</SelectItem>
                <SelectItem value="eng">工程</SelectItem>
                <SelectItem value="data">数据</SelectItem>
              </SelectContent>
            </Select>
            <FieldDescription>决定你进来之后先看到哪一块。</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="note">备注</FieldLabel>
            <Textarea id="note" placeholder="想先看哪一类组件" rows={3} />
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="news" defaultChecked />
            <FieldLabel htmlFor="news">接收每周更新</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="dark-mail" defaultChecked />
            <div>
              <FieldLabel htmlFor="dark-mail">深色邮件</FieldLabel>
              <FieldDescription>只影响通知，不影响这个页面。</FieldDescription>
            </div>
          </Field>
          <FieldSeparator>或者</FieldSeparator>
          <Button className="w-fit">保存</Button>
        </FieldGroup>
      </Panel>
      <FormExtras />
      <RicherForms />
    </Section>
  )
}

const cities = ["上海", "杭州", "南京", "北京", "深圳"]

function FormExtras() {
  const [show, setShow] = useState(false)
  const [mail, setMail] = useState("")
  const [tags, setTags] = useState<string[]>(["支付"])
  const [draft, setDraft] = useState("")
  const [query, setQuery] = useState("")
  const [picked, setPicked] = useState("上海")
  const matches = cities.filter((city) => city.includes(query))
  const mailBad = mail.length > 0 && !mail.includes("@")
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel title="显隐、校验、标签" source="常见表单交互">
        <div className="grid gap-3">
          <div className="relative">
            <Input
              type={show ? "text" : "password"}
              placeholder="密码"
              aria-label="密码"
              className="pr-14"
            />
            <button type="button" className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground" onClick={() => setShow((value) => !value)}>
              {show ? "隐藏" : "显示"}
            </button>
          </div>
          <Input
            value={mail}
            placeholder="邮箱"
            aria-label="邮箱"
            aria-invalid={mailBad}
            onChange={(event) => setMail(event.target.value)}
          />
          {mailBad && <p className="text-xs text-destructive">邮箱里要有 @</p>}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button key={tag} type="button" className="rounded-full border px-2 py-1 text-xs" onClick={() => setTags((current) => current.filter((item) => item !== tag))}>
                {tag} ×
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              const next = draft.trim()
              if (!next || tags.includes(next)) return
              setTags((current) => [...current, next])
              setDraft("")
            }}
          >
            <Input value={draft} placeholder="加一个标签" aria-label="标签" onChange={(event) => setDraft(event.target.value)} />
            <Button type="submit" variant="outline">添加</Button>
          </form>
        </div>
      </Panel>
      <Panel title="边输入边找" source="自动完成">
        <Input value={query} placeholder="搜城市" aria-label="城市" onChange={(event) => setQuery(event.target.value)} />
        <div className="mt-2 grid gap-1">
          {matches.map((city) => (
            <button
              key={city}
              type="button"
              className={`rounded-md px-2 py-1 text-left text-sm ${picked === city ? "bg-foreground text-background" : "hover:bg-muted"}`}
              onClick={() => setPicked(city)}
            >
              {city}
            </button>
          ))}
          {matches.length === 0 && <p className="text-sm text-muted-foreground">没有这座城市</p>}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">选中 {picked}</p>
      </Panel>
    </div>
  )
}

function RicherForms() {
  const [phone, setPhone] = useState(["", "", ""])
  const [people, setPeople] = useState([{ id: 1, name: "林夏" }])
  const [region, setRegion] = useState("华东")
  const [city, setCity] = useState("上海")
  const cities: Record<string, string[]> = { 华东: ["上海", "杭州"], 华北: ["北京", "天津"], 华南: ["深圳", "广州"] }
  const [span, setSpan] = useState([20, 80])
  const [mail, setMail] = useState("")
  const [checking, setChecking] = useState<"idle" | "wait" | "ok" | "bad">("idle")
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel title="手机分段" source="常见输入">
        <div className="flex gap-2">
          {phone.map((part, index) => (
            <Input
              key={index}
              value={part}
              inputMode="numeric"
              aria-label={`手机第 ${index + 1} 段`}
              placeholder={["138", "0000", "0000"][index]}
              onChange={(event) => {
                const next = event.target.value.replace(/\D/g, "").slice(0, index === 0 ? 3 : 4)
                setPhone((current) => current.map((item, itemIndex) => itemIndex === index ? next : item))
              }}
            />
          ))}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{phone.join("-")}</p>
      </Panel>
      <Panel title="联系人可以增减" source="动态表单">
        <div className="grid gap-2">
          {people.map((person) => (
            <div key={person.id} className="flex gap-2">
              <Input
                value={person.name}
                aria-label="联系人"
                onChange={(event) => setPeople((current) => current.map((item) => item.id === person.id ? { ...item, name: event.target.value } : item))}
              />
              <Button variant="outline" onClick={() => setPeople((current) => current.filter((item) => item.id !== person.id))}>删除</Button>
            </div>
          ))}
          <Button variant="outline" onClick={() => setPeople((current) => [...current, { id: Date.now(), name: "" }])}>加一行</Button>
        </div>
      </Panel>
      <Panel title="省市区联动" source="级联表单">
        <div className="flex flex-wrap gap-2">
          {Object.keys(cities).map((name) => (
            <Button key={name} size="sm" variant={region === name ? "default" : "outline"} onClick={() => { setRegion(name); setCity(cities[name][0]) }}>{name}</Button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {cities[region].map((name) => (
            <Button key={name} size="sm" variant={city === name ? "default" : "outline"} onClick={() => setCity(name)}>{name}</Button>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{region} / {city}</p>
      </Panel>
      <Panel title="范围和异步邮箱" source="滑块 + 校验">
        <label className="text-xs text-muted-foreground">从 {span[0]} 到 {span[1]}</label>
        <input className="mt-2 w-full" type="range" min={0} max={100} value={span[0]} onChange={(event) => setSpan([Math.min(Number(event.target.value), span[1]), span[1]])} />
        <input className="mt-2 w-full" type="range" min={0} max={100} value={span[1]} onChange={(event) => setSpan([span[0], Math.max(Number(event.target.value), span[0])])} />
        <div className="mt-3 flex gap-2">
          <Input value={mail} placeholder="邮箱" aria-label="异步邮箱" onChange={(event) => { setMail(event.target.value); setChecking("idle") }} />
          <Button
            variant="outline"
            onClick={() => {
              setChecking("wait")
              window.setTimeout(() => setChecking(mail.includes("@") ? "ok" : "bad"), 600)
            }}
          >
            {checking === "wait" ? "校验中" : "校验"}
          </Button>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {checking === "ok" && "这个邮箱可以用"}
          {checking === "bad" && "邮箱里要有 @"}
          {checking === "idle" && "停下来再点校验"}
        </p>
      </Panel>
    </div>
  )
}
