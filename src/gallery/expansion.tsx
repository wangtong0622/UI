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
import { PreviewCard, SplitCards } from "@/gallery/frame"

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
    <>
      <div className="grid items-start gap-4 md:grid-cols-2">
        <PreviewCard title="加载和密度" align="start" source="shadcn">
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
        </PreviewCard>
        <SplitCards
          items={[
            { title: "纹理按钮", source: "Cult UI", code: "TextureButton", node: <TextureButton variant="accent">纹理</TextureButton> },
            { title: "极简纹理", source: "Cult UI", code: "TextureButton", node: <TextureButton variant="minimal">极简</TextureButton> },
            { title: "液体填充", source: "Animate UI", code: "LiquidButton", node: <LiquidButton>液体填充</LiquidButton> },
            { title: "翻到背面", source: "Animate UI", code: "FlipButton", node: <FlipButton>翻到背面</FlipButton> },
            { title: "游走边框", source: "shadcn", code: "MovingBorderButton", node: <MovingBorderButton>边在走</MovingBorderButton> },
            { title: "微光按钮", source: "Magic UI", code: "ShimmerButton", node: <ShimmerButton>微光</ShimmerButton> },
            { title: "波纹按钮", source: "Magic UI", code: "RippleButton", node: <RippleButton>波纹</RippleButton> },
            { title: "脉冲按钮", source: "Magic UI", code: "PulsatingButton", node: <PulsatingButton>脉冲</PulsatingButton> },
            { title: "彩虹边按钮", source: "Magic UI", code: "RainbowButton", node: <RainbowButton>彩虹边</RainbowButton> },
            { title: "磁吸按钮", source: "shadcn", code: "Magnetic", node: <Magnetic><Button variant="outline">磁吸</Button></Magnetic> },
            { title: "星光边", source: "React Bits", code: "StarBorder", node: <StarBorder>星光</StarBorder> },
            { title: "在线状态按钮", source: "shadcn", code: "LiveButton", node: <LiveButton text="在线" url="#button-lab" /> },
            { title: "宇宙边按钮", source: "shadcn", code: "CosmicButton", node: <CosmicButton as="button" type="button">宇宙边</CosmicButton> },
            { title: "金属按钮", source: "shadcn", code: "MetalButton", node: <MetalButton>金属</MetalButton> },
            { title: "新拟态按钮", source: "shadcn", code: "NeumorphButton", node: <NeumorphButton>拟物</NeumorphButton> },
            { title: "光边按钮", source: "shadcn", code: "BorderBeamButton", node: <BorderBeamButton>光边按钮</BorderBeamButton> },
            { title: "背景流动按钮", source: "shadcn", code: "BgAnimateButton", node: <BgAnimateButton>背景流动</BgAnimateButton> },
            { title: "悬停渐变边框", source: "shadcn", code: "HoverBorderGradient", node: <HoverBorderGradient>悬停变色</HoverBorderGradient> },
            { title: "滑字按钮", source: "Kokonut UI", code: "SlideTextButton", node: <SlideTextButton text="滑字" hoverText="看下一句" href="#button-lab" /> },
            { title: "保存按钮", source: "Kokonut UI", code: "SaveButton", node: <SaveButton /> },
            { title: "撤销按钮", source: "Kokonut UI", code: "UndoButton", node: <UndoButton label="归档" doneLabel="已归档" /> },
            { title: "购物车按钮", source: "Kokonut UI", code: "CartButton", node: <CartButton /> },
            { title: "命令按钮", source: "Kokonut UI", code: "CommandButton", node: <CommandButton>搜索</CommandButton> },
            { title: "弹性滑杆", source: "React Bits", code: "ElasticSlider", node: <ElasticSlider defaultValue={42} /> },
            { title: "胶囊导航", source: "React Bits", code: "PillNav", node: <PillNav items={[{ label: "概览", href: "#button-lab" }, { label: "告警", href: "#alerts" }, { label: "图表", href: "#charts" }]} /> },
            { title: "黏液导航", source: "React Bits", code: "GooeyNav", node: <GooeyNav items={[{ label: "按钮" }, { label: "表单" }, { label: "登录" }]} /> },
            { title: "按住确认", source: "Kokonut UI", code: "HoldButton", node: <HoldButton>按住确认</HoldButton> },
            { title: "粒子按钮", source: "Kokonut UI", code: "ParticleButton", node: <ParticleButton>粒子</ParticleButton> },
            { title: "撕下作废", source: "Kokonut UI", code: "TearButton", node: <TearButton label="撕下作废" /> },
          ]}
        />
      </div>
    </>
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
    <>
      <div className="grid items-start gap-4 md:grid-cols-2">
        <PreviewCard title="三步向导" align="start" source="shadcn">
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
        </PreviewCard>
        <PreviewCard title="筛选告警" align="start" source="表单驱动表格">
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
        </PreviewCard>
        <PreviewCard title="密码强度" align="start" source="shadcn">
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
        </PreviewCard>
        <PreviewCard title="备注" align="start" source="shadcn">
          <Field>
            <FieldLabel htmlFor="note-lab">给值班的话</FieldLabel>
            <Textarea id="note-lab" rows={4} placeholder="先看支付，再看登录" />
          </Field>
        </PreviewCard>
      </div>
    </>
  )
}

export function LoginLabSection() {
  const [sent, setSent] = useState(false)
  const [code, setCode] = useState("")

  return (
    <PreviewCard title="密码 / 验证码 / 单点登录" source="shadcn Tabs" align="start">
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
    </PreviewCard>
  )
}

export function TextLabSection() {
  const sentence = "把这句话换成不同的出场"
  // 同一句话的十二种出场，各占一张卡才能横向比
  return (
    <SplitCards
      items={[
        { title: "乱序文字", source: "Fancy", code: "ScrambleHover", node: <ScrambleHover text={sentence} /> },
        { title: "模糊入场", source: "shadcn", code: "BlurInText", node: <BlurInText text={sentence} /> },
        { title: "拉起字母", source: "shadcn", code: "LetterPullUpText", node: <LetterPullUpText text={sentence} /> },
        { title: "波浪文字", source: "shadcn", code: "WavyText", node: <WavyText text="波浪出场" /> },
        { title: "生成效果", source: "shadcn", code: "TextGenerateEffect", node: <TextGenerateEffect words={sentence} /> },
        { title: "翻词", source: "shadcn", code: "FlipWords", node: <FlipWords words={["柱状图", "告警窗", "登录窗", "桑基图"]} /> },
        { title: "渐显文字", source: "shadcn", code: "FadeText", node: <FadeText text={sentence} /> },
        { title: "逐词升起", source: "shadcn", code: "WordPullUpText", node: <WordPullUpText text={sentence} /> },
        { title: "间距展开", source: "shadcn", code: "GradualSpacingText", node: <GradualSpacingText text={sentence} /> },
        { title: "旋转文字", source: "shadcn", code: "SpinningText", node: <SpinningText className="text-sm">组件陈列 · </SpinningText> },
        { title: "字母互换", source: "shadcn", code: "LetterSwapForward", node: <LetterSwapForward label="悬停换一排字母" /> },
        { title: "下划线铺开", source: "shadcn", code: "UnderlineToBackground", node: <UnderlineToBackground targetTextColor="var(--foreground)">悬停铺开下划线</UnderlineToBackground> },
      ]}
    />
  )
}


const effectModes = ["流星", "网格", "点阵", "光边", "轨道", "聚光", "闪格", "穿梭"] as const

export function EffectLabSection() {
  const [mode, setMode] = useState<(typeof effectModes)[number]>("流星")

  return (
    <>
      <PreviewCard title={mode} source="Magic UI">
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
      </PreviewCard>
    </>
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
    <>
      <SplitCards
        items={[
          {
            title: "告警筛选条",
            source: "本地列表",
            code: "Button",
            align: "start",
            node: (
              <div className="flex flex-col gap-3">
                {banner ? (
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm">
                    <span>{banner.level} · {banner.name}</span>
                    <Button size="sm" variant="outline" onClick={() => setItems((current) => current.map((row) => row.name === banner.name ? { ...row, read: true } : row))}>标为已读</Button>
                  </div>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  {["全部", "严重", "警告", "提示"].map((item) => (
                    <Button key={item} size="sm" variant={item === level ? "default" : "outline"} onClick={() => setLevel(item)}>
                      {item}
                    </Button>
                  ))}
                </div>
              </div>
            ),
          },
          {
            title: "告警列表",
            source: "本地列表",
            code: "Button",
            align: "start",
            node: (
              <ul className="divide-y rounded-xl border">
                {visible.map((row) => (
                  <li key={row.name}>
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm ${current?.name === row.name ? "bg-muted" : ""}`}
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
            ),
          },
          {
            title: "告警详情",
            source: "本地列表",
            code: "Button",
            align: "start",
            node: current ? (
              <div className="rounded-xl border p-4">
                <p className="text-xs text-muted-foreground">{current.service}</p>
                <h3 className="mt-1 text-lg font-medium">{current.name}</h3>
                <p className="mt-2 text-sm">影响 {current.users} 人 · {current.age}</p>
                <div className="mt-4 flex h-16 items-end gap-1">
                  {bars.map((bar) => (
                    <div key={bar.hour} className="flex flex-1 flex-col items-center gap-1">
                      <div className="w-full rounded-sm bg-foreground/80" style={{ height: `${bar.value * 4}px` }} />
                      <span className="text-[10px] text-muted-foreground">{bar.hour}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm">确认</Button>
                  <Button size="sm" variant="outline" onClick={() => setOpen(current.name)}>打开抽屉</Button>
                </div>
              </div>
            ) : <p className="text-sm text-muted-foreground">左边点一条告警</p>,
          },
        ]}
      />
    </>
  )
}

export function DataWindowSection() {
  const [selected, setSelected] = useState(rows[0].name)
  const [drawer, setDrawer] = useState(false)
  const current = rows.find((row) => row.name === selected) ?? rows[0]

  return (
    <>
      <SplitCards
        items={[
          {
            title: "告警表 · 点开抽屉",
            source: "本地表格",
            align: "start",
            node: (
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
            ),
          },
          {
            title: "详情抽屉",
            source: "点表格任意一行打开",
            align: "start",
            node: (
              <div className="flex flex-col items-start gap-3">
                <Button size="sm" variant="outline" onClick={() => setDrawer(true)}>打开抽屉</Button>
                <p className="text-xs text-muted-foreground">当前：{current.name} · {current.level} · {current.users} 人</p>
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
              </div>
            ),
          },
        ]}
      />
    </>
  )
}
