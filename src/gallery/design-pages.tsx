import { GalleryPage, PreviewCard } from "@/gallery/frame"
import {
  colorSets,
  neutralRamps,
  accentColors,
  scenarioStacks,
  moodColors,
  designAntiPatterns,
  universalMistakes,
  motionPersonalities,
  hoverSpecs,
  motionDurations,
  easingTokens,
  ambientMotions,
  buttonMicroInteractions,
  cardMicroInteractions,
  inputMicroInteractions,
  fontSizeTiers,
  radiusTiers,
  tokenLayers,
  brandRefs,
  logoVariants,
  colorChannels,
  contrastPairs,
  ittenContrasts,
  delightMoments,
  delightDonts,
  buttonContracts,
  radiusTiersStrict,
  slopSignals,
  microTimings,
  springConfigs,
  loginGeometry,
  loginColors,
  hudPrinciples,
  hudColors,
  observatoryElements,
  postProcessing,
  d3To3d,
  techThemes,
  techComponents,
  phoriaFeatures,
  demoScenarios,
} from "@/gallery/design-knowledge"

function Swatch({ hex, label }: { hex: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-block size-5 rounded border" style={{ background: hex }} />
      <span className="font-mono text-xs text-muted-foreground">{hex}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

export function ColorSchemePage() {
  return (
    <GalleryPage
      id="color-scheme"
      kicker="设计"
      title="配色方案"
      note="5 套中性色阶 + 16 个强调色 + 12 套现成配色。色阶色调要匹配强调色色相——暖色强调配暖色阶，绿配鼠尾草。纯灰 #f5f5f5 是廉价默认。"
    >
      {/* 现成配色 */}
      {colorSets.map((set) => (
        <PreviewCard key={set.name} title={set.name} source={set.scenario} align="start">
          <div className="grid gap-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Swatch hex={set.page} label="页面底" />
              <Swatch hex={set.bg} label="卡片" />
              <Swatch hex={set.accentHex} label="强调色" />
              <Swatch hex={set.ink1} label="标题" />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <Swatch hex={set.ink2} label="正文" />
              <Swatch hex={set.ink3} label="说明" />
              <Swatch hex={set.up} label="上涨" />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <Swatch hex={set.down} label="下跌" />
              <Swatch hex={set.warn} label="警告" />
            </div>
            <p className="text-xs text-muted-foreground">{set.note}</p>
          </div>
        </PreviewCard>
      ))}

      {/* 中性色阶 */}
      <PreviewCard title="中性色阶" source="5 套，占 80% 像素" align="start">
        <div className="grid gap-4">
          {neutralRamps.map((ramp) => (
            <div key={ramp.name}>
              <p className="mb-1 text-sm font-medium">{ramp.name} <span className="text-xs text-muted-foreground">（{ramp.forAccents}）</span></p>
              <div className="flex gap-1">
                {Object.entries(ramp.stops).map(([stop, hex]) => (
                  <div key={stop} className="flex flex-col items-center gap-0.5">
                    <span className="inline-block size-6 rounded border" style={{ background: hex }} />
                    <span className="text-[10px] text-muted-foreground">{stop}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 强调色库 */}
      <PreviewCard title="强调色库" source="16 个，带浅色/深色双值" align="start">
        <div className="grid gap-2 sm:grid-cols-2">
          {accentColors.map((a) => (
            <div key={a.name} className="flex items-center gap-3 rounded-lg border p-2">
              <span className="inline-block size-8 rounded" style={{ background: a.light }} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{a.name}</p>
                <p className="text-xs text-muted-foreground">{a.light} / {a.dark}</p>
              </div>
              <span className="text-xs text-muted-foreground">{a.onAccent === "#fff" ? "白字" : "近黑字"}</span>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 情绪配色 */}
      <PreviewCard title="情绪配色" source="按情绪选，不按刻板印象" align="start">
        <div className="grid gap-2">
          {moodColors.map((m) => (
            <div key={m.mood} className="flex items-center gap-3 rounded-lg border p-2">
              <span className="w-20 text-sm">{m.mood}</span>
              <span className="inline-block size-6 rounded" style={{ background: m.primaryHex }} />
              <span className="inline-block size-6 rounded" style={{ background: m.secondaryHex }} />
              <span className="text-xs text-muted-foreground">{m.primaryHex} + {m.secondaryHex}</span>
            </div>
          ))}
        </div>
      </PreviewCard>
    </GalleryPage>
  )
}

export function SelectionGuidePage() {
  return (
    <GalleryPage
      id="selection-guide"
      kicker="设计"
      title="选型指南"
      note="什么场景用什么组件、什么配色、什么字体，以及什么不能做。先定场景再选方案，不是先选方案再找场景。"
    >
      {/* 行业栈 */}
      {scenarioStacks.map((s) => (
        <PreviewCard key={s.name} title={s.name} source={s.framework} align="start">
          <div className="grid gap-2 text-sm">
            <p><span className="text-muted-foreground">组件：</span>{s.components}</p>
            <p><span className="text-muted-foreground">配色：</span>{s.colors}</p>
            <p><span className="text-muted-foreground">字体：</span>{s.font}</p>
            <p><span className="text-muted-foreground">风格：</span>{s.style}</p>
            <p className="text-destructive">{s.antiPattern}</p>
          </div>
        </PreviewCard>
      ))}

      {/* 行业反模式 */}
      {designAntiPatterns.map((ap) => (
        <PreviewCard key={ap.category} title={`${ap.category} 反模式`} source="行业特定" align="start">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-sm font-medium text-destructive">避免</p>
              <ul className="grid gap-1 text-sm">
                {ap.avoid.map((a) => <li key={a} className="text-muted-foreground">• {a}</li>)}
              </ul>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium text-green-600">推荐</p>
              <ul className="grid gap-1 text-sm">
                {ap.recommend.map((r) => <li key={r} className="text-muted-foreground">• {r}</li>)}
              </ul>
            </div>
          </div>
        </PreviewCard>
      ))}

      {/* 通用误区 */}
      <PreviewCard title="通用设计误区" source="5 条" align="start">
        <div className="grid gap-3">
          {universalMistakes.map((m) => (
            <div key={m.mistake} className="rounded-lg border p-3">
              <p className="text-sm font-medium text-destructive">❌ {m.mistake}</p>
              <p className="mt-1 text-xs text-muted-foreground">{m.problem}</p>
              <p className="mt-1 text-sm text-green-600">✅ {m.fix}</p>
            </div>
          ))}
        </div>
      </PreviewCard>
    </GalleryPage>
  )
}

export function MotionSpecPage() {
  return (
    <GalleryPage
      id="motion-spec"
      kicker="设计"
      title="动效规范"
      note="按性格给参数，不按感觉。三种性格（Playful/Premium/Corporate）的按压、hover、成功、错误、环境动效全配方。"
    >
      {/* 按钮按压 */}
      <PreviewCard title="按钮按压" source="三种性格" align="start">
        <div className="grid gap-2">
          {motionPersonalities.map((p) => (
            <div key={p.name} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{p.name} <span className="text-xs text-muted-foreground">{p.note}</span></p>
              <p className="mt-1 text-xs text-muted-foreground">按下：{p.press}</p>
              <p className="text-xs text-muted-foreground">松开：{p.release}</p>
              <p className="text-xs text-muted-foreground">总时长：{p.total}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* Hover */}
      <PreviewCard title="Hover 状态" source="进入 <100ms，退出 150-200ms" align="start">
        <div className="grid gap-1">
          {hoverSpecs.map((h) => (
            <div key={h.element} className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
              <span>{h.element}</span>
              <span className="text-muted-foreground">{h.effect}</span>
              <span className="text-xs text-muted-foreground">{h.duration}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">退出比进入慢 = 更精致</p>
      </PreviewCard>

      {/* 时长五档 */}
      <PreviewCard title="动效时长五档" source="全部用 token，禁止硬编码" align="start">
        <div className="grid gap-1">
          {motionDurations.map((d) => (
            <div key={d.tier} className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
              <span className="font-mono">{d.tier}</span>
              <span className="font-mono text-muted-foreground">{d.ms}</span>
              <span className="text-muted-foreground">{d.use}</span>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 缓动 */}
      <PreviewCard title="缓动系统" source="5 个 token" align="start">
        <div className="grid gap-1">
          {easingTokens.map((e) => (
            <div key={e.name} className="rounded-lg border px-3 py-2">
              <p className="text-sm font-medium">{e.name} <span className="text-xs text-muted-foreground">{e.feel}</span></p>
              <p className="font-mono text-xs text-muted-foreground">{e.value}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 环境动效 */}
      <PreviewCard title="环境动效" source="幅度只有主动效的 10-20%" align="start">
        <div className="grid gap-1">
          {ambientMotions.map((a) => (
            <div key={a.type} className="rounded-lg border px-3 py-2">
              <p className="text-sm font-medium">{a.type}</p>
              <p className="text-xs text-muted-foreground">{a.params}</p>
              <p className="text-xs text-muted-foreground">{a.note}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 微交互 */}
      <PreviewCard title="按钮微交互" source="6 种" align="start">
        <div className="grid gap-1 sm:grid-cols-2">
          {buttonMicroInteractions.map((m) => (
            <div key={m.name} className="rounded-lg border p-2">
              <p className="text-sm font-medium">{m.name}</p>
              <p className="text-xs text-muted-foreground">{m.effect}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{m.technique}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="卡片微交互" source="6 种" align="start">
        <div className="grid gap-1 sm:grid-cols-2">
          {cardMicroInteractions.map((m) => (
            <div key={m.name} className="rounded-lg border p-2">
              <p className="text-sm font-medium">{m.name}</p>
              <p className="text-xs text-muted-foreground">{m.effect}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{m.technique}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="输入框微交互" source="4 种" align="start">
        <div className="grid gap-1 sm:grid-cols-2">
          {inputMicroInteractions.map((m) => (
            <div key={m.name} className="rounded-lg border p-2">
              <p className="text-sm font-medium">{m.name}</p>
              <p className="text-xs text-muted-foreground">{m.effect}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{m.technique}</p>
            </div>
          ))}
        </div>
      </PreviewCard>
    </GalleryPage>
  )
}

export function DesignSpecPage() {
  return (
    <GalleryPage
      id="design-spec"
      kicker="设计"
      title="设计规范"
      note="Nexus 的完整规范：五档字号、七级圆角、四层 token、组件规则。每条规则都有「禁止什么」。"
    >
      {/* 字号五档 */}
      <PreviewCard title="字号五档" source="锁死，不加档" align="start">
        <div className="grid gap-1">
          {fontSizeTiers.map((f) => (
            <div key={f.px} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="font-mono text-sm font-medium">{f.px}</span>
              <span className="text-sm text-muted-foreground">{f.role}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">字重只有两档：400（正文/控件）和 600（标题/强调）</p>
      </PreviewCard>

      {/* 圆角七级 */}
      <PreviewCard title="圆角七级" source="禁止 rounded-[Npx] 任意值" align="start">
        <div className="grid gap-1">
          {radiusTiers.map((r) => (
            <div key={r.px} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="font-mono text-sm font-medium">{r.px}</span>
              <span className="font-mono text-xs text-muted-foreground">{r.name}</span>
              <span className="text-sm text-muted-foreground">{r.use}</span>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* Token 四层 */}
      <PreviewCard title="Token 四层架构" source="业务代码只能消费语义层" align="start">
        <div className="grid gap-1">
          {tokenLayers.map((t) => (
            <div key={t.layer} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{t.layer}</p>
              <p className="font-mono text-xs text-muted-foreground">{t.examples}</p>
              <p className="text-xs text-muted-foreground">{t.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">不得复制 raw color、渐变、阴影或 rounded-* 近似值</p>
      </PreviewCard>

      {/* 蓝色使用规则 */}
      <PreviewCard title="蓝色使用规则" source="Nexus 核心约束" align="start">
        <div className="grid gap-2 text-sm">
          <p className="font-medium">--primary 就是行动蓝，不是导航选中色</p>
          <p className="text-muted-foreground">蓝色只给：主操作、表单勾选、focus ring、链接、进度、运行状态点</p>
          <p className="text-destructive">禁止大面积铺蓝到 rail、页面背景、普通卡片或所有按钮</p>
          <p className="text-muted-foreground">导航选中用中性灰底，不用蓝色</p>
        </div>
      </PreviewCard>

      {/* 聚焦规则 */}
      <PreviewCard title="输入框聚焦规则" source="反直觉但极其干净" align="start">
        <div className="grid gap-2 text-sm">
          <p className="font-medium">聚焦不加任何激活态</p>
          <p className="text-muted-foreground">不变边框色、不加 ring/glow/outline、不换底色</p>
          <p className="text-muted-foreground">光标本身就是焦点</p>
          <p className="text-muted-foreground">placeholder 对比度 ≥ 4.5:1</p>
        </div>
      </PreviewCard>

      {/* 正文排版 */}
      <PreviewCard title="正文排版" source="AI 回复的直接呈现" align="start">
        <div className="grid gap-2 text-sm">
          <p className="font-medium">无 bubble、无边框、无卡片</p>
          <p className="text-muted-foreground">直接落在工作平面上</p>
          <p className="text-muted-foreground">14px / 1.6 / 400，正文色 65/35 混合</p>
          <p className="text-muted-foreground">只有用户消息、代码块、表格、产物才上浮</p>
        </div>
      </PreviewCard>

      {/* 按钮契约 */}
      <PreviewCard title="按钮契约" source="三种药丸，Cindy §4" align="start">
        <div className="grid gap-3">
          {buttonContracts.map((b) => (
            <div key={b.variant} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{b.variant}</p>
              <div className="mt-1 grid gap-0.5 text-xs text-muted-foreground">
                <p>填充：{b.fill}</p>
                <p>文字：{b.text}</p>
                <p>边框：{b.border}</p>
                <p>圆角：{b.radius} · 高度：{b.height}</p>
                <p>hover：{b.hover}</p>
                <p>pressed：{b.pressed}</p>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{b.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-destructive">hover/pressed 是推导不是别名——从自己的静息填充向自己的前景混色</p>
      </PreviewCard>

      {/* 圆角三级 */}
      <PreviewCard title="圆角三级" source="只有三级，4px 禁止" align="start">
        <div className="grid gap-1">
          {radiusTiersStrict.map((r) => (
            <div key={r.tier} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="font-mono text-sm font-medium">{r.value}</span>
              <span className="text-sm">{r.tier}</span>
              <span className="text-xs text-muted-foreground">{r.use}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-destructive">没有 4px 这一级——现有 30 处是登记债务，新代码禁止引入</p>
      </PreviewCard>

      {/* 登录几何 */}
      <PreviewCard title="登录几何" source="Cindy §16，逐像素" align="start">
        <div className="grid gap-1">
          {loginGeometry.map((g) => (
            <div key={g.element} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="text-sm">{g.element}</span>
              <span className="font-mono text-xs text-muted-foreground">{g.value}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">面板高度对全步骤恒定——步骤间不得跳变</p>
      </PreviewCard>

      {/* 登录黑白反色 */}
      <PreviewCard title="登录黑白反色" source="亮/暗镜像同构" align="start">
        <div className="grid gap-1">
          {loginColors.map((c) => (
            <div key={c.token} className="flex items-center gap-3 rounded-lg border px-3 py-2">
              <span className="w-20 text-sm">{c.token}</span>
              <span className="inline-block size-5 rounded border" style={{ background: c.light }} />
              <span className="font-mono text-xs">{c.light}</span>
              <span className="inline-block size-5 rounded border" style={{ background: c.dark }} />
              <span className="font-mono text-xs">{c.dark}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">两模式都不出现纯黑 #000 或纯白 #fff（细描边例外）</p>
      </PreviewCard>

      {/* 微交互时长法典 */}
      <PreviewCard title="微交互时长法典" source="5 档，不发明新的" align="start">
        <div className="grid gap-1">
          {microTimings.map((t) => (
            <div key={t.bucket} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="font-mono text-sm font-medium">{t.bucket}</span>
              <span className="text-sm text-muted-foreground">{t.use}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">退出时长 = 入场的 60-75%</p>
      </PreviewCard>

      {/* 弹簧配置 */}
      <PreviewCard title="弹簧配置" source="只用于物理交互" align="start">
        <div className="grid gap-1">
          {springConfigs.map((s) => (
            <div key={s.stiffness} className="rounded-lg border px-3 py-2">
              <p className="text-sm font-medium">stiffness {s.stiffness} / damping {s.damping} <span className="text-xs text-muted-foreground">{s.feel}</span></p>
              <p className="text-xs text-muted-foreground">{s.use}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 20 个 Slop 信号 */}
      <PreviewCard title="20 个 Slop 信号" source="AI 生成代码的签名" align="start">
        <div className="grid gap-1">
          {slopSignals.map((s) => (
            <div key={s.signal} className="rounded-lg border border-destructive/30 px-3 py-2">
              <p className="text-sm font-medium text-destructive">❌ {s.signal}</p>
              <p className="text-xs text-muted-foreground">{s.why}</p>
            </div>
          ))}
        </div>
      </PreviewCard>
    </GalleryPage>
  )
}

export function BrandRefPage() {
  return (
    <GalleryPage
      id="brand-ref"
      kicker="设计"
      title="品牌参考"
      note="84 个真实品牌的设计系统，按 7 类分组。每个都带氛围描述、色板、字体、组件风格。"
    >
      {brandRefs.map((b) => (
        <PreviewCard key={b.name} title={b.name} source={b.category} align="start">
          <div className="grid gap-2">
            <div className="flex items-center gap-3">
              <span className="inline-block size-10 rounded-lg border" style={{ background: b.primaryColor }} />
              <div>
                <p className="text-sm font-medium">{b.style}</p>
                <p className="font-mono text-xs text-muted-foreground">{b.primaryColor}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">字体：{b.font}</p>
          </div>
        </PreviewCard>
      ))}
    </GalleryPage>
  )
}

export function BrandGuidePage() {
  return (
    <GalleryPage
      id="brand-guide"
      kicker="设计"
      title="品牌指南"
      note="Logo 变体网格 + 色彩四通道 + 对比度矩阵 + Itten 七对比 + Delight 文案。品牌身份的完整方法论。"
    >
      {/* Logo 变体 */}
      <PreviewCard title="Logo 变体网格" source="4 种变体" align="start">
        <div className="grid gap-2">
          {logoVariants.map((v) => (
            <div key={v.name} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{v.name}</p>
              <p className="text-xs text-muted-foreground">{v.form}</p>
              <p className="text-xs text-muted-foreground">{v.use}</p>
              <p className="text-xs text-muted-foreground">数字最小：{v.digitalMin} · 印刷最小：{v.printMin}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">留白 = 字标的大写高度，四周相等。先做单色版——单色下死了就太脆弱。</p>
      </PreviewCard>

      {/* 色彩四通道 */}
      <PreviewCard title="色彩四通道" source="每个颜色必须带" align="start">
        <div className="grid gap-1">
          {colorChannels.map((c) => (
            <div key={c.channel} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="font-mono text-sm font-medium">{c.channel}</span>
              <span className="text-sm text-muted-foreground">{c.purpose}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-destructive">只写 HEX 会在印刷（没有 CMYK）和广色域屏（没有 OKLCH）静默崩掉</p>
      </PreviewCard>

      {/* 对比度矩阵 */}
      <PreviewCard title="对比度配对矩阵" source="WCAG 2 AA" align="start">
        <div className="grid gap-1">
          {contrastPairs.map((p) => (
            <div key={`${p.fg}-${p.bg}`} className="flex items-center gap-3 rounded-lg border px-3 py-2">
              <span className="inline-block size-5 rounded border" style={{ background: p.fg }} />
              <span className="text-xs">on</span>
              <span className="inline-block size-5 rounded border" style={{ background: p.bg }} />
              <span className="font-mono text-xs">{p.ratio}</span>
              <span className={`text-xs ${p.normalAA ? "text-green-600" : "text-destructive"}`}>
                {p.normalAA ? "✓ 正文" : "✗ 正文"}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">强调色在白底上必然失败——它的饱和度是用来「被文字压在上面」的</p>
      </PreviewCard>

      {/* Itten 七对比 */}
      <PreviewCard title="Itten 七对比" source="先决定用哪种对比，再选颜色" align="start">
        <div className="grid gap-1">
          {ittenContrasts.map((c) => (
            <div key={c.name} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{c.name}</p>
              <p className="text-xs text-muted-foreground">{c.effect}</p>
              <p className="text-xs text-muted-foreground">{c.use}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">明暗对比是最强的层级工具，比色相对比可靠。设计时先决定用哪种对比，再选具体颜色。</p>
      </PreviewCard>

      {/* 限制调色板 */}
      <PreviewCard title="限制调色板" source="5-8 色就够" align="start">
        <div className="grid gap-2 text-sm">
          <p className="font-medium">一个完整设计系统 5-8 色就够</p>
          <ul className="grid gap-1 text-muted-foreground">
            <li>• 1 个 bg（暖奶油 / 冷灰 / 纯白，3 选 1）</li>
            <li>• 1 个 ink 家族（3-4 个明度的 warm gray）</li>
            <li>• 1 个 accent（primary action）</li>
            <li>• 1-2 个 semantic（success / warn / error）</li>
            <li>• 1 个 line / divider（浅一档的 ink）</li>
          </ul>
          <p className="text-destructive">Material Design 默认 17 色——给业余「够用」，给好设计师太多</p>
        </div>
      </PreviewCard>

      {/* 暖中性 vs 冷中性 */}
      <PreviewCard title="暖中性 vs 冷中性" source="依据语境选，不是个人偏好" align="start">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border p-3">
            <p className="text-sm font-medium">暖中性灰</p>
            <p className="text-xs text-muted-foreground">米底、ink 偏红/黄</p>
            <p className="text-xs text-muted-foreground">怀旧 / 手工 / 温暖 / Notion / MUJI / 中式书卷</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-sm font-medium">冷中性灰</p>
            <p className="text-xs text-muted-foreground">冷底、ink 偏蓝/灰</p>
            <p className="text-xs text-muted-foreground">工业 / 科技 / 干净 / Apple / Linear / 工具</p>
          </div>
        </div>
      </PreviewCard>

      {/* Delight */}
      <PreviewCard title="Delight 微交互" source="什么时候加、怎么加" align="start">
        <div className="grid gap-2">
          {delightMoments.map((d) => (
            <div key={d.moment} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{d.moment}</p>
              <p className="text-xs text-muted-foreground">{d.technique}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{d.example}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="Delight 绝对不能做" source="6 条红线" align="start">
        <div className="grid gap-1">
          {delightDonts.map((d) => (
            <div key={d.rule} className="rounded-lg border border-destructive/30 px-3 py-2 text-sm text-destructive">
              ❌ {d.rule}
            </div>
          ))}
        </div>
      </PreviewCard>
    </GalleryPage>
  )
}

// ── 计算美学页面 ──────────────────────────────────────

import {
  gpuCanvasFeatures,
  dwitterExamples,
  ditherLessons,
  generativeUIModels,
  retromorphismPrinciples,
  cathodeTokens,
  neubrutalismTraits,
  spatialConcepts,
} from "@/gallery/design-knowledge"

export function GpuCanvasPage() {
  return (
    <GalleryPage
      id="gpu-canvas"
      kicker="计算美学"
      title="GPU 画布"
      note="5000 个活的 React 组件画在 WebGPU 无限画布上。GPU 绘制，DOM 仍然可交互。Agent 视图让 AI 看到和人一样的画布。"
    >
      {gpuCanvasFeatures.map((f) => (
        <PreviewCard key={f.name} title={f.name} source={f.capability} align="start">
          <p className="text-sm text-muted-foreground">{f.detail}</p>
        </PreviewCard>
      ))}

      <PreviewCard title="Agent 视图" source="AI 读画布的 JSON 格式" align="start">
        <pre className="overflow-x-auto rounded-lg bg-muted p-3 text-xs">{`const view = createAgentView(canvas);
view.describe();
// [{ id: 'e35', tag: 'div', rect: {...}, children: [
//   { id: 'e6', tag: 'h1', role: 'heading', text: 'Welcome back' },
//   { id: 'e25', tag: 'button', role: 'button', text: 'Sign in' }] }]

view.element('e25');        // 取 id 对应的元素
await view.capture('e6');   // 截图`}</pre>
        <p className="mt-2 text-xs text-muted-foreground">35 个条目 / 3.5KB / 3ms——AI 看到的画布和人看到的一样</p>
      </PreviewCard>

      <PreviewCard title="着色器效果" source="WGSL 跑在活组件上" align="start">
        <div className="grid gap-1 sm:grid-cols-2">
          {["玻璃透镜", "霜冻", "冲击波", "故障", "VHS"].map((e) => (
            <div key={e} className="rounded-lg border px-3 py-2 text-sm">{e}</div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">任何效果以 progress 为首参数就能做 transitions：溶解/擦除/淡入淡出</p>
      </PreviewCard>
    </GalleryPage>
  )
}

export function CodeArtPage() {
  return (
    <GalleryPage
      id="code-art"
      kicker="计算美学"
      title="代码艺术"
      note="140 字符生成整个宇宙。极限约束产生极限创意。Dwitter / Nima / 1-bit 抖动。"
    >
      <PreviewCard title="Dwitter" source="140 字符 JavaScript" align="start">
        <pre className="overflow-x-auto rounded-lg bg-muted p-3 text-xs">{`function u(t) {
  // 140 字符以内
  // t = 经过秒数
  // S=sin  C=cos  T=tan
  // c = 1920x1080 画布
  // x = 2D 上下文
}`}</pre>
        <p className="mt-2 text-xs text-muted-foreground">u(t) 每秒调用 60 次。t 是唯一输入，一切从时间推导</p>
      </PreviewCard>

      {dwitterExamples.map((d) => (
        <PreviewCard key={d.name} title={d.name} source={d.size} align="start">
          <p className="text-sm">{d.effect}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{d.technique}</p>
        </PreviewCard>
      ))}

      <PreviewCard title="Nima 1-bit 抖动" source="WebGL 蓝噪声管线" align="start">
        <div className="grid gap-2">
          {ditherLessons.map((l) => (
            <div key={l.rule} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{l.rule}</p>
              <p className="text-xs text-muted-foreground">{l.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-destructive">BLINK FIX：抖动网格必须固定在屏幕上，加每帧偏移会导致闪烁</p>
      </PreviewCard>
    </GalleryPage>
  )
}

export function ExperimentalPage() {
  return (
    <GalleryPage
      id="experimental"
      kicker="计算美学"
      title="实验美学"
      note="Retromorphism 仪器美学 / Cathode 终端美学 / Neobrutalism 粗野主义 / 空间 OS / 生成式 UI。和现有库完全不同的设计语言。"
    >
      <PreviewCard title="Retromorphism 四原则" source="UI 像设备不像纸张" align="start">
        <div className="grid gap-2">
          {retromorphismPrinciples.map((p) => (
            <div key={p.name} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.principle}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{p.example}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">外壳浅色 + 屏幕深色——搞反了就是完全不同的语言</p>
      </PreviewCard>

      <PreviewCard title="Retromorphism 关键规则" source="17 条中的精华" align="start">
        <div className="grid gap-2 text-sm">
          <div className="rounded-lg border p-3">
            <p className="font-medium">规则 9：主色永远不是文字色</p>
            <p className="text-xs text-muted-foreground">保持色相和饱和度，只降明度。测最深真实表面，不测白底</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="font-medium">规则 12：一个接缝一条线</p>
            <p className="text-xs text-muted-foreground">另一条用 width: 0 取消，不是 border: none</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="font-medium">规则 17：太矮的盒子不能继承家族圆角</p>
            <p className="text-xs text-muted-foreground">4px 高的条给 22px 圆角 → 浏览器压缩成 ~4px，两端溢出</p>
          </div>
        </div>
      </PreviewCard>

      <PreviewCard title="Cathode UI Token" source="终端美学 + AI 原生" align="start">
        <div className="grid gap-2">
          {cathodeTokens.map((t) => (
            <div key={t.category} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{t.category}</p>
              <p className="font-mono text-xs text-muted-foreground">{t.tokens}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">45 个组件 + MCP server + 机器可读 manifest + AI-enabled 组件</p>
      </PreviewCard>

      <PreviewCard title="Neobrutalism" source="新粗野主义" align="start">
        <div className="grid gap-1">
          {neubrutalismTraits.map((t) => (
            <div key={t.trait} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="text-sm font-medium">{t.trait}</span>
              <span className="text-xs text-muted-foreground">{t.detail}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">20+ 组件：Accordion / Alert / Button / Card / Dialog / Input / Tabs / Toast…</p>
      </PreviewCard>

      {spatialConcepts.map((s) => (
        <PreviewCard key={s.name} title={s.name} source={s.source} align="start">
          <p className="text-sm text-muted-foreground">{s.concept}</p>
        </PreviewCard>
      ))}

      <PreviewCard title="生成式 UI" source="不是生成文本，是生成界面" align="start">
        <div className="grid gap-2">
          {generativeUIModels.map((m) => (
            <div key={m.name} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{m.name} <span className="text-xs text-muted-foreground">{m.source}</span></p>
              <p className="text-xs text-muted-foreground">{m.capability}</p>
              <p className="font-mono text-xs text-muted-foreground">{m.score}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 科技感 HUD */}
      <PreviewCard title="HUD 三原则" source="Sci-Fi Interface Design" align="start">
        <div className="grid gap-2">
          {hudPrinciples.map((p) => (
            <div key={p.principle} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{p.principle}</p>
              <p className="text-xs text-muted-foreground">{p.detail}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="HUD 色彩" source="单色 + 警报" align="start">
        <div className="grid gap-1">
          {hudColors.map((c) => (
            <div key={c.role} className="flex items-center gap-3 rounded-lg border px-3 py-2">
              <span className="inline-block size-6 rounded" style={{ background: c.value }} />
              <span className="w-20 text-sm">{c.role}</span>
              <span className="font-mono text-xs">{c.value}</span>
              <span className="text-xs text-muted-foreground">{c.use}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">字体：Share Tech Mono / VT323 / Space Mono——严格等宽，全大写</p>
      </PreviewCard>

      <PreviewCard title="HUD CSS 配方" source="角括号 + 辉光" align="start">
        <pre className="overflow-x-auto rounded-lg bg-muted p-3 text-xs">{`.hud-container {
  border: 1px solid rgba(68, 221, 255, 0.3);
  position: relative; padding: 30px;
}
.hud-container::before {
  content: ''; position: absolute;
  top: -2px; left: -2px;
  width: 20px; height: 20px;
  border-top: 2px solid #4df;
  border-left: 2px solid #4df;
}
.hud-container::after {
  content: ''; position: absolute;
  bottom: -2px; right: -2px;
  width: 20px; height: 20px;
  border-bottom: 2px solid #4df;
  border-right: 2px solid #4df;
}
.hud-value {
  font-size: 3rem;
  text-shadow: 0 0 10px rgba(68, 221, 255, 0.8);
}`}</pre>
      </PreviewCard>

      <PreviewCard title="大屏 7 套主题" source="react-tech-ui" align="start">
        <div className="grid gap-1 sm:grid-cols-2">
          {techThemes.map((t) => (
            <div key={t.name} className="flex items-center gap-3 rounded-lg border px-3 py-2">
              <span className="inline-block size-6 rounded" style={{ background: t.color }} />
              <span className="text-sm">{t.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{t.color}</span>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="大屏组件" source="react-tech-ui，20 个核心" align="start">
        <div className="grid gap-1">
          {techComponents.map((c) => (
            <div key={c.name} className="rounded-lg border px-3 py-2">
              <p className="text-sm font-medium">{c.name}</p>
              <p className="text-xs text-muted-foreground">{c.purpose}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="phoria2 业务 3D" source="90KB gzipped" align="start">
        <div className="grid gap-1">
          {phoriaFeatures.map((f) => (
            <div key={f.feature} className="rounded-lg border px-3 py-2">
              <p className="text-sm font-medium">{f.feature}</p>
              <p className="text-xs text-muted-foreground">{f.detail}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      {/* 3D 可视化 */}
      <PreviewCard title="Observatory 场景元素" source="RuView，Three.js r160" align="start">
        <div className="grid gap-2">
          {observatoryElements.map((e) => (
            <div key={e.element} className="rounded-lg border p-3">
              <p className="text-sm font-medium">{e.element}</p>
              <p className="text-xs text-muted-foreground">{e.implementation}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{e.dataSource}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="后处理管线" source="EffectComposer 链" align="start">
        <div className="grid gap-1">
          {postProcessing.map((p) => (
            <div key={p.pass} className="rounded-lg border px-3 py-2">
              <p className="text-sm font-medium">{p.pass}</p>
              <p className="text-xs text-muted-foreground">{p.params}</p>
            </div>
          ))}
        </div>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-muted p-2 text-xs">RenderPass → UnrealBloomPass → VignetteShader</pre>
      </PreviewCard>

      <PreviewCard title="4 个演示场景" source="自动循环 + 2s 余弦交叉淡入" align="start">
        <div className="grid gap-1">
          {demoScenarios.map((s) => (
            <div key={s.name} className="rounded-lg border px-3 py-2">
              <p className="font-mono text-sm font-medium">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </PreviewCard>

      <PreviewCard title="d3 → 3D 映射" source="18 图，布局保留 DOM 替换" align="start">
        <div className="grid gap-1">
          {d3To3d.map((d) => (
            <div key={d.chart2d} className="flex items-center justify-between rounded-lg border px-3 py-2">
              <span className="text-sm">{d.chart2d}</span>
              <span className="text-xs text-muted-foreground">→ {d.chart3d}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">第三个轴有帮助就升到 3D，没帮助就扁平画在 3D 世界里但仍然可以轨道旋转</p>
      </PreviewCard>

      <PreviewCard title="phoria2 图表" source="mark + data + channels" align="start">
        <pre className="overflow-x-auto rounded-lg bg-muted p-3 text-xs">{`import { chart } from 'phoria2/charts'

chart({
  mark: 'bar',           // bar | point | line | area
                         // surface | curve | vector | network
  data: rows,
  x: 'month', z: 'region', y: 'sales',
  color: 'region',
  tooltip: true,
})`}</pre>
        <p className="mt-2 text-xs text-muted-foreground">支持函数绘图——曲面、参数形状、曲线、向量场，四种坐标系</p>
      </PreviewCard>
    </GalleryPage>
  )
}

