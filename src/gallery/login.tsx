import { useState } from "react"
import { RainbowButton } from "@/components/ui/rainbow-button"
import { RippleButton } from "@/components/ui/ripple-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Panel, Section } from "@/gallery/frame"

export function LoginSection() {
  return (
    <Section
      id="login"
      kicker="登录窗"
      title="窄卡片，一种主按钮"
      note="第一张是 shadcn 的窄卡片。第二张把 Magic UI 的按钮放进同一种登录结构里，方便对比花哨按钮放在登录上好不好看。"
    >
      <div className="overflow-hidden rounded-2xl border bg-muted/40">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
            <div>
              <p className="text-sm text-muted-foreground">组件陈列</p>
              <h3 className="mt-3 max-w-sm text-3xl font-medium tracking-tight">
                先看清每个控件，再决定要不要留。
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              shadcn nova · 本地预览
            </p>
          </div>
          <div className="bg-card p-8 sm:p-10">
            <h3 className="text-lg font-medium">登录</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              用工作邮箱继续
            </p>
            <form
              className="mt-6"
              onSubmit={(event) => event.preventDefault()}
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="login-mail">邮箱</FieldLabel>
                  <Input
                    id="login-mail"
                    type="email"
                    placeholder="you@studio.com"
                    autoComplete="email"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="login-pass">密码</FieldLabel>
                  <Input
                    id="login-pass"
                    type="password"
                    placeholder="至少 8 位"
                    autoComplete="current-password"
                  />
                </Field>
                <Field orientation="horizontal">
                  <Checkbox id="login-keep" defaultChecked />
                  <FieldLabel htmlFor="login-keep">在这台设备上记住我</FieldLabel>
                </Field>
                <Button type="submit" className="w-full">
                  继续
                </Button>
                <FieldSeparator>其他方式</FieldSeparator>
                <Button type="button" variant="outline" className="w-full">
                  使用通行密钥
                </Button>
              </FieldGroup>
            </form>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-sm rounded-2xl border bg-card p-6">
        <h3 className="text-lg font-medium">另一种登录</h3>
        <p className="mt-1 text-sm text-muted-foreground">主按钮换成库里更花的两颗</p>
        <form className="mt-5" onSubmit={(event) => event.preventDefault()}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="login-mail-2">邮箱</FieldLabel>
              <Input id="login-mail-2" type="email" placeholder="you@studio.com" />
            </Field>
            <Field>
              <FieldLabel htmlFor="login-pass-2">密码</FieldLabel>
              <Input id="login-pass-2" type="password" placeholder="至少 8 位" />
            </Field>
            <RainbowButton type="submit" className="w-full">
              彩虹边登录
            </RainbowButton>
            <RippleButton type="button" className="w-full">
              波纹登录
            </RippleButton>
          </FieldGroup>
        </form>
      </div>
      <LoginSwitch />
    </Section>
  )
}

function LoginSwitch() {
  const modes = ["验证码", "通行密钥", "魔法链接", "社交账号", "工作区", "恢复码"] as const
  const [mode, setMode] = useState<(typeof modes)[number]>("验证码")
  const [sent, setSent] = useState(false)
  const [social, setSocial] = useState<string | null>(null)
  const [space, setSpace] = useState("设计")
  const [codes, setCodes] = useState(["8K2M-11", "Q19P-70", "L4ND-02"])
  return (
    <Panel title={mode} source="登录窗">
      <div className="mb-4 flex flex-wrap gap-2">
        {modes.map((item) => (
          <Button key={item} size="sm" variant={item === mode ? "default" : "outline"} onClick={() => setMode(item)}>{item}</Button>
        ))}
      </div>
      {mode === "验证码" && <OtpCard />}
      {mode === "通行密钥" && <PasskeyCard />}
      {mode === "魔法链接" && (
        <div>
          <p className="text-sm text-muted-foreground">{sent ? "链接已发到 you@studio.com，15 分钟内有效。" : "不记密码，我们发一封链接。"}</p>
          <Button className="mt-3" onClick={() => setSent(true)}>{sent ? "再发一封" : "发送链接"}</Button>
        </div>
      )}
      {mode === "社交账号" && (
        <div className="grid gap-2">
          {["公司目录", "Git 账号", "通行密钥"].map((name) => (
            <Button key={name} variant={social === name ? "default" : "outline"} onClick={() => setSocial(name)}>使用{name}</Button>
          ))}
          <p className="text-sm text-muted-foreground">{social ? `准备用 ${social} 继续` : "先选一种"}</p>
        </div>
      )}
      {mode === "工作区" && (
        <div>
          <div className="flex gap-2">
            {["设计", "工程", "数据"].map((name) => (
              <Button key={name} size="sm" variant={space === name ? "default" : "outline"} onClick={() => setSpace(name)}>{name}</Button>
            ))}
          </div>
          <p className="mt-3 text-sm">进入「{space}」值班室</p>
        </div>
      )}
      {mode === "恢复码" && (
        <div className="grid gap-2">
          {codes.map((code) => (
            <button key={code} type="button" className="rounded-lg border px-3 py-2 text-left font-mono text-sm" onClick={() => setCodes((current) => current.filter((item) => item !== code))}>
              {code} · 点掉表示已用
            </button>
          ))}
          {codes.length === 0 && <p className="text-sm text-muted-foreground">恢复码用完了</p>}
        </div>
      )}
    </Panel>
  )
}

function OtpCard() {
  const [code, setCode] = useState(["", "", "", "", "", ""])
  const filled = code.every((cell) => cell.length === 1)
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h3 className="text-lg font-medium">分格验证码</h3>
      <p className="mt-1 text-sm text-muted-foreground">输满 6 位才能继续</p>
      <div className="mt-4 flex gap-2">
        {code.map((cell, index) => (
          <Input
            key={index}
            value={cell}
            inputMode="numeric"
            aria-label={`第 ${index + 1} 位`}
            className="w-10 text-center"
            onChange={(event) => {
              const digit = event.target.value.replace(/\D/g, "").slice(-1)
              setCode((current) => current.map((item, cellIndex) => (cellIndex === index ? digit : item)))
            }}
          />
        ))}
      </div>
      <Button className="mt-4 w-full" disabled={!filled}>
        {filled ? "验证码已齐" : "继续"}
      </Button>
    </div>
  )
}

function PasskeyCard() {
  const [phase, setPhase] = useState<"idle" | "ask" | "ok">("idle")
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h3 className="text-lg font-medium">通行密钥</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {phase === "idle" && "用这台设备确认，不输入密码。"}
        {phase === "ask" && "请在系统窗口里确认指纹。"}
        {phase === "ok" && "这台设备已经认出你。"}
      </p>
      <Button
        className="mt-4 w-full"
        disabled={phase === "ask"}
        onClick={() => {
          if (phase === "ok") {
            setPhase("idle")
            return
          }
          setPhase("ask")
          window.setTimeout(() => setPhase("ok"), 800)
        }}
      >
        {phase === "ok" ? "退出" : phase === "ask" ? "等待确认" : "使用通行密钥"}
      </Button>
    </div>
  )
}
