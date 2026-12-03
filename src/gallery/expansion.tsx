import { useMemo, useState } from "react"
import { FlipButton } from "@/components/animate-ui/buttons/flip"
import { LiquidButton } from "@/components/animate-ui/buttons/liquid"
import ScrambleHover from "@/components/fancy/text/scramble-hover"
import HoldButton from "@/components/kokonutui/hold-button"
import ParticleButton from "@/components/kokonutui/particle-button"
import TearButton from "@/components/kokonutui/tear-button"
import { BlurInText } from "@/components/ui/blur-in-text"
import { BorderBeam } from "@/components/ui/border-beam"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { DotPattern } from "@/components/ui/dot-pattern"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { FlipWords } from "@/components/ui/flip-words"
import { Input } from "@/components/ui/input"
import { LetterPullUpText } from "@/components/ui/letter-pull-up-text"
import LiveButton from "@/components/ui/live-button"
import { Magnetic } from "@/components/ui/magnetic"
import { Meteors } from "@/components/ui/meteors"
import { Button as MovingBorderButton } from "@/components/ui/moving-border"
import { OrbitingCircles } from "@/components/ui/orbiting-circles"
import { PulsatingButton } from "@/components/ui/pulsating-button"
import { RainbowButton } from "@/components/ui/rainbow-button"
import { RetroGrid } from "@/components/ui/retro-grid"
import { RippleButton } from "@/components/ui/ripple-button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import BgAnimateButton from "@/components/ui/bg-animate-button"
import { BorderBeamButton } from "@/components/ui/border-beam-button"
import { CosmicButton } from "@/components/ui/cosmic-button"
import { FadeText } from "@/components/ui/fade-text"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { GradualSpacingText } from "@/components/ui/gradual-spacing-text"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"
import { MetalButton } from "@/components/ui/metal-button"
import NeumorphButton from "@/components/ui/neumorph-button"
import CartButton from "@/components/kokonutui/cart-button"
import CommandButton from "@/components/kokonutui/command-button"
import SaveButton from "@/components/kokonutui/save-button"
import SlideTextButton from "@/components/kokonutui/slide-text-button"
import UndoButton from "@/components/kokonutui/undo-button"
import ElasticSlider from "@/components/ElasticSlider"
import GooeyNav from "@/components/GooeyNav"
import PillNav from "@/components/PillNav"
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim"
import UnderlineToBackground from "@/components/fancy/text/underline-to-background"
import { SpinningText } from "@/components/ui/spinning-text"
import { Spotlight } from "@/components/ui/spotlight"
import { TextureButton } from "@/components/ui/texture-button"
import { WarpBackground } from "@/components/ui/warp-background"
import { WordPullUpText } from "@/components/ui/word-pull-up-text"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { WavyText } from "@/components/ui/wavy-text"
import StarBorder from "@/components/StarBorder"
import { Panel, Section } from "@/gallery/frame"

const rows = [
  { name: "支付超时", level: "严重", service: "支付", users: 128, age: "2 分钟" },
  { name: "验证码变慢", level: "警告", service: "登录", users: 54, age: "18 分钟" },
  { name: "索引延迟", level: "提示", service: "搜索", users: 17, age: "41 分钟" },
  { name: "令牌失效", level: "警告", service: "推送", users: 9, age: "1 小时" },
  { name: "重试堆积", level: "严重", service: "支付", users: 86, age: "6 分钟" },
]

export function ButtonLabSection() {
  const [loading, setLoading] = useState(false)
  const [density, setDensity] = useState("comfortable")

  return (
    <Section
      id="button-lab"
      kicker="按钮"
      title="状态、密度、确认"
      note="同一颗按钮要能切换加载、密度和危险确认。纹理、液体、翻面、游走边框、按住和撕下是不同手感，不是同一种缩放。"
    >
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Panel title="加载和密度" align="start" source="shadcn">
          <ToggleGroup
            value={[density]}
            onValueChange={(next) => {
              const value = Array.isArray(next) ? next[0] : next
              if (value) setDensity(String(value))
            }}
          >
            <ToggleGroupItem value="compact">紧</ToggleGroupItem>
            <ToggleGroupItem value="comfortable">标准</ToggleGroupItem>
            <ToggleGroupItem value="roomy">松</ToggleGroupItem>
          </ToggleGroup>
          <div className={`mt-4 flex flex-wrap gap-2 ${density === "roomy" ? "gap-4" : ""}`}>
            <Button
              size={density === "compact" ? "sm" : density === "roomy" ? "lg" : "default"}
              disabled={loading}
              onClick={() => {
                setLoading(true)
                window.setTimeout(() => setLoading(false), 900)
              }}
            >
              {loading ? "保存中" : "保存"}
            </Button>
            <Button variant="outline" size={density === "compact" ? "sm" : "default"}>
              取消
            </Button>
            <Dialog>
              <DialogTrigger render={<Button variant="destructive" size="sm" />}>
                删除环境
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>删除后不能恢复</DialogTitle>
                  <DialogDescription>生产环境的密钥会一起清掉。</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="destructive">确认删除</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </Panel>
        <Panel title="几种不同的按法" source="Cult / Animate / Magic / Kokonut">
          <div className="flex flex-wrap items-center gap-3">
            <TextureButton variant="accent">纹理</TextureButton>
            <TextureButton variant="minimal">极简</TextureButton>
            <LiquidButton>液体填充</LiquidButton>
            <FlipButton>翻到背面</FlipButton>
            <MovingBorderButton>边在走</MovingBorderButton>
            <ShimmerButton>微光</ShimmerButton>
            <RippleButton>波纹</RippleButton>
            <PulsatingButton>脉冲</PulsatingButton>
            <RainbowButton>彩虹边</RainbowButton>
            <Magnetic>
              <Button variant="outline">磁吸</Button>
            </Magnetic>
            <StarBorder>星光</StarBorder>
            <LiveButton text="在线" url="#button-lab" />
            <CosmicButton as="button" type="button">宇宙边</CosmicButton>
            <MetalButton>金属</MetalButton>
            <NeumorphButton>拟物</NeumorphButton>
            <BorderBeamButton>光边按钮</BorderBeamButton>
            <BgAnimateButton>背景流动</BgAnimateButton>
            <HoverBorderGradient>悬停变色</HoverBorderGradient>
            <SlideTextButton text="滑字" hoverText="看下一句" href="#button-lab" />
            <SaveButton />
            <UndoButton label="归档" doneLabel="已归档" />
            <CartButton />
            <CommandButton>搜索</CommandButton>
          </div>
          <div className="mt-6 max-w-sm">
            <ElasticSlider defaultValue={42} />
          </div>
          <div className="mt-4">
            <PillNav
              items={[
                { label: "概览", href: "#button-lab" },
                { label: "告警", href: "#alerts" },
                { label: "图表", href: "#charts" },
              ]}
            />
          </div>
          <div className="mt-4">
            <GooeyNav
              items={[{ label: "按钮" }, { label: "表单" }, { label: "登录" }]}
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <HoldButton>按住确认</HoldButton>
            <ParticleButton>粒子</ParticleButton>
            <TearButton label="撕下作废" />
          </div>
        </Panel>
      </div>
    </Section>
  )
}

export function FormLabSection() {
  const [step, setStep] = useState(0)
  const [query, setQuery] = useState("")
  const [level, setLevel] = useState("全部")
  const [password, setPassword] = useState("")
  const filtered = rows.filter((row) => {
    const hit = row.name.includes(query) || row.service.includes(query)
    return hit && (level === "全部" || row.level === level)
  })
  const strength = Math.min(4, [/.{8,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((rule) => rule.test(password)).length)

  return (
    <Section
      id="form-lab"
      kicker="表单"
      title="分步、筛选、密码强度"
      note="短表单上面已经有了。这里是会改数据的表单：三步向导、能筛告警的过滤条，以及密码强度。"
    >
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Panel title="三步向导" align="start" source="shadcn">
          <p className="mb-3 text-xs text-muted-foreground">第 {step + 1} / 3 步</p>
          <div className="mb-4 h-1 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-foreground" style={{ width: `${((step + 1) / 3) * 100}%` }} />
          </div>
          {step === 0 && (
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="ws">工作区</FieldLabel>
                <Input id="ws" placeholder="studio" />
              </Field>
              <Field>
                <FieldLabel>规模</FieldLabel>
                <Select defaultValue="small">
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">1–10 人</SelectItem>
                    <SelectItem value="mid">11–50 人</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          )}
          {step === 1 && (
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="region">区域</FieldLabel>
                <Input id="region" defaultValue="华东" />
                <FieldDescription>决定告警从哪边汇总。</FieldDescription>
              </Field>
              <Field orientation="horizontal">
                <Switch defaultChecked id="mail" />
                <FieldLabel htmlFor="mail">邮件通知</FieldLabel>
              </Field>
            </FieldGroup>
          )}
          {step === 2 && (
            <Field data-invalid="true">
              <FieldLabel htmlFor="slug">地址</FieldLabel>
              <Input id="slug" defaultValue="Studio" aria-invalid="true" />
              <FieldError>只能用小写和短横线</FieldError>
            </Field>
          )}
          <div className="mt-4 flex gap-2">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep((value) => value - 1)}>
              上一步
            </Button>
            <Button disabled={step === 2} onClick={() => setStep((value) => value + 1)}>
              下一步
            </Button>
          </div>
        </Panel>
        <Panel title="筛选告警" align="start" source="表单驱动表格">
          <div className="mb-2 flex flex-wrap gap-2">
            {["支付", "登录", "搜索", "推送"].map((service) => (
              <Button key={service} size="sm" variant={query === service ? "default" : "outline"} onClick={() => setQuery(query === service ? "" : service)}>
                {service}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={query}
              placeholder="搜名称或服务"
              onChange={(event) => setQuery(event.target.value)}
            />
            <Select value={level} onValueChange={(value) => setLevel(String(value))}>
              <SelectTrigger className="w-28"><SelectValue /></SelectTrigger>
              <SelectContent>
                {["全部", "严重", "警告", "提示"].map((item) => (
                  <SelectItem key={item} value={item}>{item}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ul className="mt-3 divide-y text-sm">
            {filtered.map((row) => (
              <li key={row.name} className="flex justify-between py-2">
                <span>{row.name}</span>
                <span className="text-muted-foreground">{row.level} · {row.users} 人</span>
              </li>
            ))}
            {filtered.length === 0 && <li className="py-3 text-muted-foreground">没有匹配的告警</li>}
          </ul>
        </Panel>
        <Panel title="密码强度" align="start" source="shadcn">
          <Field>
            <FieldLabel htmlFor="pw">密码</FieldLabel>
            <Input
              id="pw"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <div className="mt-2 grid grid-cols-4 gap-1">
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className={`h-1 rounded-full ${index < strength ? "bg-foreground" : "bg-muted"}`}
                />
              ))}
            </div>
            <FieldDescription>
              {["太短", "再加长度", "加大写或数字", "还差一个符号", "可以"][strength]}
            </FieldDescription>
          </Field>
        </Panel>
        <Panel title="备注" align="start" source="shadcn">
          <Field>
            <FieldLabel htmlFor="note-lab">给值班的话</FieldLabel>
            <Textarea id="note-lab" rows={4} placeholder="先看支付，再看登录" />
          </Field>
        </Panel>
      </div>
    </Section>
  )
}

export function LoginLabSection() {
  const [sent, setSent] = useState(false)
  const [code, setCode] = useState("")

  return (
    <Section
      id="login-lab"
      kicker="登录窗"
      title="密码、验证码、单点登录"
      note="三种登录放在同一个窗口里切换。验证码要输满 6 位才能继续，魔法链接会换成已发送状态。"
    >
      <div className="mx-auto max-w-md rounded-2xl border bg-card p-6">
        <Tabs defaultValue="password">
          <TabsList>
            <TabsTrigger value="password">密码</TabsTrigger>
            <TabsTrigger value="otp">验证码</TabsTrigger>
            <TabsTrigger value="sso">单点</TabsTrigger>
          </TabsList>
          <TabsContent value="password" className="mt-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="lab-mail">邮箱</FieldLabel>
                <Input id="lab-mail" type="email" placeholder="you@studio.com" />
              </Field>
              <Field>
                <FieldLabel htmlFor="lab-pass">密码</FieldLabel>
                <Input id="lab-pass" type="password" />
              </Field>
              <Button className="w-full">登录</Button>
              <Button variant="outline" className="w-full" onClick={() => setSent(true)}>
                {sent ? "链接已发到邮箱" : "改用魔法链接"}
              </Button>
            </FieldGroup>
          </TabsContent>
          <TabsContent value="otp" className="mt-4">
            <Field>
              <FieldLabel htmlFor="otp">6 位验证码</FieldLabel>
              <Input
                id="otp"
                inputMode="numeric"
                maxLength={6}
                value={code}
                placeholder="······"
                onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              />
              <FieldDescription>发给尾号 28 的手机</FieldDescription>
            </Field>
            <Button className="mt-3 w-full" disabled={code.length < 6}>
              继续
            </Button>
          </TabsContent>
          <TabsContent value="sso" className="mt-4">
            <div className="grid gap-2">
              {["公司目录", "通行密钥", "Git 账号"].map((name) => (
                <Button key={name} variant="outline" className="w-full">
                  使用{name}
                </Button>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  )
}

const textModes = ["乱序", "模糊", "拉起", "波浪", "生成", "翻词", "渐显", "逐词", "间距", "旋转", "换字", "下划线"] as const

export function TextLabSection() {
  const [mode, setMode] = useState<(typeof textModes)[number]>("乱序")
  const sentence = "把这句话换成不同的出场"

  return (
    <Section
      id="text-lab"
      kicker="文字"
      title="同一句，换一种出场"
      note="上面已经铺了很多文字组件。这里用一排按钮切换，一次只播一种，方便比较，也少占动画。"
    >
      <Panel title={mode} source="Fancy / Eldora / Aceternity">
        <div className="mb-4 flex flex-wrap gap-2">
          {textModes.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={item === mode ? "default" : "outline"}
              onClick={() => setMode(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="min-h-16 text-2xl font-medium">
          {mode === "乱序" && <ScrambleHover text={sentence} />}
          {mode === "模糊" && <BlurInText text={sentence} />}
          {mode === "拉起" && <LetterPullUpText text={sentence} />}
          {mode === "波浪" && <WavyText text="波浪出场" />}
          {mode === "生成" && <TextGenerateEffect words={sentence} />}
          {mode === "翻词" && <FlipWords words={["柱状图", "告警窗", "登录窗", "桑基图"]} />}
          {mode === "渐显" && <FadeText text={sentence} />}
          {mode === "逐词" && <WordPullUpText text={sentence} />}
          {mode === "间距" && <GradualSpacingText text={sentence} />}
          {mode === "旋转" && <SpinningText className="text-sm">组件陈列 · </SpinningText>}
          {mode === "换字" && <LetterSwapForward label="悬停换一排字母" />}
          {mode === "下划线" && (
            <UnderlineToBackground targetTextColor="var(--foreground)">
              悬停铺开下划线
            </UnderlineToBackground>
          )}
        </div>
      </Panel>
    </Section>
  )
}

const effectModes = ["流星", "网格", "点阵", "光边", "轨道", "聚光", "闪格", "穿梭"] as const

export function EffectLabSection() {
  const [mode, setMode] = useState<(typeof effectModes)[number]>("流星")

  return (
    <Section
      id="effect-lab"
      kicker="特效"
      title="一次只放一种背景"
      note="特效叠在一起会卡。这里选中才挂载。光边、流星、网格、点阵、轨道来自已经拉下来的 Magic UI。"
    >
      <Panel title={mode} source="Magic UI">
        <div className="mb-4 flex flex-wrap gap-2">
          {effectModes.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={item === mode ? "default" : "outline"}
              onClick={() => setMode(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="relative h-56 w-full overflow-hidden rounded-xl border">
          {mode === "流星" && <Meteors number={8} />}
          {mode === "网格" && <RetroGrid />}
          {mode === "点阵" && <DotPattern className="opacity-70" />}
          {mode === "光边" && (
            <div className="absolute inset-3 rounded-xl border">
              <BorderBeam />
              <p className="p-6 text-sm">光沿着边走</p>
            </div>
          )}
          {mode === "轨道" && (
            <div className="flex h-full items-center justify-center">
              <OrbitingCircles radius={70}>
                <span className="text-xs">A</span>
              </OrbitingCircles>
              <span className="text-sm">中心</span>
            </div>
          )}
          {mode === "聚光" && <Spotlight className="opacity-100" />}
          {mode === "闪格" && <FlickeringGrid className="absolute inset-0 size-full" />}
          {mode === "穿梭" && (
            <WarpBackground className="absolute inset-0">
              <p className="relative p-6 text-sm">光束从四周穿过来</p>
            </WarpBackground>
          )}
        </div>
      </Panel>
    </Section>
  )
}

export function AlertDeskSection() {
  const [items, setItems] = useState(rows.map((row) => ({ ...row, read: false })))
  const [level, setLevel] = useState("全部")
  const [open, setOpen] = useState<string | null>(rows[0].name)
  const visible = items.filter((row) => level === "全部" || row.level === level)
  const current = visible.find((row) => row.name === open) ?? visible[0]
  const banner = items.find((row) => !row.read && row.level === "严重") ?? items.find((row) => !row.read)

  const bars = useMemo(
    () => [4, 6, 5, 9, 14, 11, 7].map((value, index) => ({ hour: `${9 + index}`, value })),
    [],
  )

  return (
    <Section
      id="alerts"
      kicker="产品块"
      title="告警列表和数据窗口"
      note="点一条告警，右边打开明细：人数、时间和一小时计数。严重程度可以筛。这是值班台，不是一条静态提示。"
    >
      <Panel title="值班台" align="start" source="列表 + 通知 + 明细">
        {banner && (
          <div className="mb-3 flex items-center justify-between gap-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm">
            <span>{banner.level} · {banner.name}</span>
            <Button size="sm" variant="outline" onClick={() => setItems((current) => current.map((row) => row.name === banner.name ? { ...row, read: true } : row))}>标为已读</Button>
          </div>
        )}
        <div className="mb-3 flex flex-wrap gap-2">
          {["全部", "严重", "警告", "提示"].map((item) => (
            <Button
              key={item}
              size="sm"
              variant={item === level ? "default" : "outline"}
              onClick={() => setLevel(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="grid gap-3 lg:grid-cols-[1fr_0.9fr]">
          <ul className="divide-y rounded-xl border">
            {visible.map((row) => (
              <li key={row.name}>
                <button
                  type="button"
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm ${
                    current?.name === row.name ? "bg-muted" : ""
                  }`}
                  onClick={() => setOpen(row.name)}
                >
                  <span>
                    <span className="mr-2 text-muted-foreground">{row.level}</span>
                    {row.name}
                  </span>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    {row.read ? "已读" : row.age}
                    <span
                      role="button"
                      className="underline"
                      onClick={(event) => {
                        event.stopPropagation()
                        setItems((currentRows) => currentRows.filter((item) => item.name !== row.name))
                      }}
                    >
                      关掉
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {current && (
            <div className="rounded-xl border p-4">
              <p className="text-xs text-muted-foreground">{current.service}</p>
              <h3 className="mt-1 text-lg font-medium">{current.name}</h3>
              <p className="mt-2 text-sm">影响 {current.users} 人 · {current.age}</p>
              <div className="mt-4 flex h-16 items-end gap-1">
                {bars.map((bar) => (
                  <div key={bar.hour} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-sm bg-foreground/80"
                      style={{ height: `${bar.value * 4}px` }}
                    />
                    <span className="text-[10px] text-muted-foreground">{bar.hour}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm">确认</Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setOpen(current.name)}
                >
                  打开抽屉
                </Button>
              </div>
            </div>
          )}
        </div>
      </Panel>
    </Section>
  )
}

export function DataWindowSection() {
  const [selected, setSelected] = useState(rows[0].name)
  const [drawer, setDrawer] = useState(false)
  const current = rows.find((row) => row.name === selected) ?? rows[0]

  return (
    <Section
      id="data-window"
      kicker="界面零件"
      title="可点的数据表"
      note="表头可以看，行可以选。选中后从右侧抽屉看这条告警的数字，而不是只停在一行文字上。"
    >
      <Panel title="告警表" align="start" source="本地表格 + 抽屉">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>名称</TableHead>
              <TableHead>级别</TableHead>
              <TableHead>服务</TableHead>
              <TableHead>人数</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.name}
                data-state={selected === row.name ? "selected" : undefined}
                className="cursor-pointer"
                onClick={() => {
                  setSelected(row.name)
                  setDrawer(true)
                }}
              >
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.level}</TableCell>
                <TableCell>{row.service}</TableCell>
                <TableCell className="tabular-nums">{row.users}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Drawer open={drawer} onOpenChange={setDrawer}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{current.name}</DrawerTitle>
              <DrawerDescription>
                {current.level} · {current.service} · {current.users} 人 · {current.age}
              </DrawerDescription>
            </DrawerHeader>
            <div className="px-4 pb-6 text-sm text-muted-foreground">
              最近一小时失败次数跟左侧柱状图是同一套服务。确认后这条会从严重降到已读。
            </div>
          </DrawerContent>
        </Drawer>
      </Panel>
    </Section>
  )
}
