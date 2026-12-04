/**
 * 设计知识库 — 七轮调研的结构化结果
 * 页面从这里读数据，不硬编码
 */

// ── 配色方案 ──────────────────────────────────────────

export type ColorSet = {
  name: string
  scenario: string
  accent: string
  accentHex: string
  page: string
  bg: string
  ink1: string
  ink2: string
  ink3: string
  up: string
  down: string
  warn: string
  note: string
}

export const colorSets: ColorSet[] = [
  {
    name: "Sage Ledger",
    scenario: "金融 / 采购 / 供应链",
    accent: "森林绿",
    accentHex: "#2F6B4F",
    page: "#eef0ec",
    bg: "#ffffff",
    ink1: "#14201a",
    ink2: "#3c4a43",
    ink3: "#6d7d74",
    up: "#2C7A8C",
    down: "#C0453C",
    warn: "#B77A16",
    note: "非蓝的 Trust-SaaS 答案。绿色为主时 --up 移到蓝绿。",
  },
  {
    name: "Amber Ops",
    scenario: "商家后台 / 电商 / 物流",
    accent: "焦橙",
    accentHex: "#D9642A",
    page: "#f4f0e9",
    bg: "#ffffff",
    ink1: "#1f1710",
    ink2: "#4a3f34",
    ink3: "#82715f",
    up: "#2F7A55",
    down: "#C0453C",
    warn: "#B77A16",
    note: "暖色调的运营感，商家管理后台的最强默认。",
  },
  {
    name: "Rose Clay",
    scenario: "美妆 / 时尚 / 创作者",
    accent: "玫瑰",
    accentHex: "#B4485E",
    page: "#f5eeee",
    bg: "#ffffff",
    ink1: "#231519",
    ink2: "#4d3a3e",
    ink3: "#87696f",
    up: "#3B7D5C",
    down: "#BE4238",
    warn: "#B77A16",
    note: "玫瑰+暖金在腮红纸上，成熟的粉不是廉价粉。",
  },
  {
    name: "Teal & Clay",
    scenario: "CRM / 项目管理 / SaaS 中台",
    accent: "青绿 + 陶土",
    accentHex: "#176C6B",
    page: "#e9eeed",
    bg: "#ffffff",
    ink1: "#0f2322",
    ink2: "#3a4b4a",
    ink3: "#6b7d7c",
    up: "#2C7A62",
    down: "#C0453C",
    warn: "#B77A16",
    note: "冷青+暖陶土，图表永远不需要第三种色。",
  },
  {
    name: "Violet Console",
    scenario: "AI 平台 / ML 工具 / 自动化",
    accent: "紫",
    accentHex: "#5B4BD1",
    page: "#eeecf7",
    bg: "#ffffff",
    ink1: "#171334",
    ink2: "#403a63",
    ink3: "#6f6890",
    up: "#2F7A55",
    down: "#C0453C",
    warn: "#B77A16",
    note: "紫色作为扁平产品强调色，不是 AI 紫光晕。",
  },
  {
    name: "Mint & Lavender",
    scenario: "医疗 / 健康 / 教育 / HR",
    accent: "薄荷 + 薰衣草",
    accentHex: "#2E9E7B",
    page: "#e9f0ec",
    bg: "#ffffff",
    ink1: "#132420",
    ink2: "#3c4e48",
    ink3: "#6c7f78",
    up: "#2C7A8C",
    down: "#C24C42",
    warn: "#B77A16",
    note: "平静低唤醒，青+绿的替代品。",
  },
]

export type NeutralRamp = {
  name: string
  forAccents: string
  stops: Record<string, string>
}

export const neutralRamps: NeutralRamp[] = [
  {
    name: "Cool Slate",
    forAccents: "蓝 / 靛 / 紫 / 天蓝",
    stops: { "50": "#f6f7f9", "100": "#eceff3", "200": "#dde2e9", "300": "#c4ccd8", "400": "#97a2b3", "500": "#6f7c91", "600": "#566175", "700": "#454e5e", "800": "#333a46", "900": "#23272f", "950": "#14171c" },
  },
  {
    name: "True Neutral",
    forAccents: "任何（品牌色响时安全）",
    stops: { "50": "#f7f7f6", "100": "#efefee", "200": "#e2e2e0", "300": "#cbcbc8", "400": "#9d9d99", "500": "#777773", "600": "#5c5c59", "700": "#4a4a47", "800": "#373736", "900": "#262625", "950": "#171716" },
  },
  {
    name: "Warm Stone",
    forAccents: "橙 / 琥珀 / 砖红 / 金",
    stops: { "50": "#f8f6f2", "100": "#f0ece5", "200": "#e3ddd2", "300": "#cec5b5", "400": "#a39885", "500": "#7f7462", "600": "#63594b", "700": "#4f473c", "800": "#3b352d", "900": "#29241e", "950": "#191612" },
  },
  {
    name: "Sage",
    forAccents: "绿 / 翡翠 / 青柠",
    stops: { "50": "#f2f5f2", "100": "#e7ece7", "200": "#d6ded6", "300": "#bcc8bc", "400": "#8fa192", "500": "#6a7d6e", "600": "#536357", "700": "#435046", "800": "#333d36", "900": "#232a25", "950": "#141815" },
  },
  {
    name: "Lilac",
    forAccents: "紫 / 品红",
    stops: { "50": "#f6f5fa", "100": "#eeecf5", "200": "#e0dcee", "300": "#c8c2de", "400": "#9d95bb", "500": "#776f96", "600": "#5d5678", "700": "#4b4561", "800": "#393449", "900": "#282433", "950": "#17141e" },
  },
]

export type AccentColor = {
  name: string
  light: string
  dark: string
  soft: string
  onAccent: string
  note: string
}

export const accentColors: AccentColor[] = [
  { name: "Indigo", light: "#4A46C9", dark: "#7B77F0", soft: "rgba(74,70,201,.10)", onAccent: "#fff", note: "SaaS 主力。配珊瑚不配绿。" },
  { name: "Violet", light: "#5B4BD1", dark: "#9B85FF", soft: "rgba(91,75,209,.10)", onAccent: "#fff", note: "扁平紫 ≠ AI 紫光晕。" },
  { name: "Purple", light: "#7C3F9E", dark: "#B57BD8", soft: "rgba(124,63,158,.10)", onAccent: "#fff", note: "比 Violet 更深更编辑感。" },
  { name: "Cobalt", light: "#2D5BD8", dark: "#5E8CFF", soft: "rgba(45,91,216,.10)", onAccent: "#fff", note: "有意的平台蓝。" },
  { name: "Sky", light: "#0E7FA8", dark: "#3FC5E8", soft: "rgba(14,127,168,.11)", onAccent: "#fff", note: "比 Cobalt 更轻更友好。" },
  { name: "Teal", light: "#176C6B", dark: "#2FD3C5", soft: "rgba(23,108,107,.10)", onAccent: "#fff", note: "最好的「非蓝」选择。" },
  { name: "Emerald", light: "#1E8A5F", dark: "#3FCB86", soft: "rgba(30,138,95,.11)", onAccent: "#fff", note: "⚠ 和 --up 撞，--up 移到蓝绿。" },
  { name: "Forest", light: "#2F6B4F", dark: "#63C795", soft: "rgba(47,107,79,.10)", onAccent: "#fff", note: "比 Emerald 更「机构感」。" },
  { name: "Lime", light: "#6F8F0F", dark: "#B6E018", soft: "rgba(111,143,15,.13)", onAccent: "#1a1a1a", note: "白字在青柠上对比度不够，用近黑。" },
  { name: "Amber", light: "#B77A16", dark: "#E8A33D", soft: "rgba(183,122,22,.12)", onAccent: "#1a1a1a", note: "白字在琥珀上对比度不够。" },
  { name: "Orange", light: "#D9642A", dark: "#FF8A4C", soft: "rgba(217,100,42,.11)", onAccent: "#fff", note: "焦橙不是安全锥。商家默认。" },
  { name: "Brick", light: "#A8402C", dark: "#E0705A", soft: "rgba(168,64,44,.10)", onAccent: "#fff", note: "⚠ 和 --down 撞。" },
  { name: "Coral", light: "#DB4B3E", dark: "#FF6B5A", soft: "rgba(219,75,62,.10)", onAccent: "#fff", note: "最好做 --accent-2 不做 --accent。" },
  { name: "Rose", light: "#B4485E", dark: "#F07C93", soft: "rgba(180,72,94,.10)", onAccent: "#fff", note: "成熟粉，不是廉价粉。" },
  { name: "Magenta", light: "#A93D80", dark: "#E87BC0", soft: "rgba(169,61,128,.10)", onAccent: "#fff", note: "产品 UI 里罕见——这正是它的价值。" },
  { name: "Mono", light: "#2B3039", dark: "#D7DAE0", soft: "rgba(43,48,57,.08)", onAccent: "#fff", note: "无强调色。按钮就是墨色，页面上唯一的颜色是语义色。" },
]

// ── 选型指南 ──────────────────────────────────────────

export type ScenarioStack = {
  name: string
  framework: string
  components: string
  colors: string
  font: string
  style: string
  antiPattern: string
}

export const scenarioStacks: ScenarioStack[] = [
  { name: "现代 SaaS", framework: "Next.js 15+ / shadcn/ui / Tailwind v4", components: "shadcn/ui + Base UI", colors: "科技蓝 #2563EB #1E293B #10B981", font: "Inter", style: "Glassmorphism + Minimalism", antiPattern: "❌ 过度动画、AI 紫粉渐变" },
  { name: "传统企业 SaaS", framework: "React + TypeScript", components: "Ant Design", colors: "专业蓝 #0052CC #172B4D", font: "Roboto", style: "稳重、层级清晰", antiPattern: "❌ 花哨、炫技式动画" },
  { name: "时尚电商", framework: "Next.js", components: "Headless UI + Tailwind", colors: "黑金 #1A1A1A #D4AF37", font: "Playfair Display + Source Sans Pro", style: "大图、留白、优雅", antiPattern: "❌ 拥挤布局、廉价感配色" },
  { name: "快消电商", framework: "Vue 3 + Nuxt", components: "DaisyUI", colors: "红橙 #E74C3C #F39C12", font: "Poppins + Roboto", style: "卡片式、促销标签、CTA 突出", antiPattern: "❌ 加载>3s、弹窗过多" },
  { name: "医院/诊所", framework: "React", components: "Material-UI", colors: "医疗蓝 #4A90E2 #F0F4F8", font: "Open Sans", style: "清晰、专业、高对比度", antiPattern: "❌ 过度装饰、复杂动效" },
  { name: "养生/Spa", framework: "Next.js", components: "Chakra UI", colors: "绿粉 #A8D5BA #E8B4B8", font: "Cormorant Garamond + Montserrat", style: "Soft UI、圆角、柔和阴影", antiPattern: "❌ 鲜艳色彩、尖锐边角" },
  { name: "传统金融", framework: "Angular", components: "Fluent UI", colors: "蓝灰 #475569 #1E293B #3B82F6", font: "IBM Plex Sans", style: "专业、稳重、数据可视化", antiPattern: "❌ 深色默认、AI 渐变" },
  { name: "加密/Web3", framework: "Next.js", components: "Radix UI + Tailwind", colors: "紫渐变 #667EEA #0F172A", font: "Space Grotesk", style: "科技感、Glassmorphism", antiPattern: "❌ 过于传统、过度复杂" },
  { name: "AI 产品", framework: "Next.js 15+", components: "shadcn/ui + Base UI", colors: "紫蓝渐变 + 深底", font: "Inter + JetBrains Mono", style: "对话式、流式输出、卡片化", antiPattern: "❌ 传统表单式交互" },
  { name: "创意/Portfolio", framework: "Astro / Next.js", components: "自定义 + Tailwind", colors: "大胆高对比", font: "独特组合", style: "Brutalism / Y2K / 实验性", antiPattern: "❌ 通用模板感" },
]

export type MoodColor = {
  mood: string
  primary: string
  primaryHex: string
  secondary: string
  secondaryHex: string
}

export const moodColors: MoodColor[] = [
  { mood: "专业 / 信任", primary: "蓝", primaryHex: "#2563EB", secondary: "深蓝", secondaryHex: "#1E40AF" },
  { mood: "活力 / 热情", primary: "橙红", primaryHex: "#F97316", secondary: "深红", secondaryHex: "#DC2626" },
  { mood: "平静 / 舒适", primary: "绿", primaryHex: "#10B981", secondary: "深绿", secondaryHex: "#059669" },
  { mood: "奢华 / 高端", primary: "深灰", primaryHex: "#1F2937", secondary: "金", secondaryHex: "#F59E0B" },
  { mood: "创意 / 年轻", primary: "渐变", primaryHex: "#667EEA", secondary: "紫", secondaryHex: "#764BA2" },
]

export type DesignAntiPattern = {
  category: string
  avoid: string[]
  recommend: string[]
}

export const designAntiPatterns: DesignAntiPattern[] = [
  {
    category: "金融 / 银行",
    avoid: ["深色模式作为默认（信任感不足）", "AI 紫粉渐变（太时尚不稳）", "过度动画（不靠谱感）", "低对比度（专业度不足）"],
    recommend: ["浅色模式默认，提供深色切换", "蓝色系为主，稳重配色", "清晰的层级和信息架构", "数据加密标识清晰可见"],
  },
  {
    category: "医疗 / 健康",
    avoid: ["鲜艳的红色（引发焦虑）", "复杂动效（患者可能身体不适）", "纯黑背景（压抑感）", "过小的文字（老年人难阅读）"],
    recommend: ["柔和的蓝绿色系（平静、信任）", "大字号、高对比度（可访问性）", "简洁明了的信息层级", "清晰的操作反馈"],
  },
  {
    category: "电商",
    avoid: ["加载时间 > 3 秒（用户流失）", "弹窗过多（影响体验）", "结账流程过长（> 3 步）", "不清晰的退换货政策"],
    recommend: ["快速加载、骨架屏", "最少弹窗", "结账 ≤ 3 步", "退换政策清晰可见"],
  },
]

export type UniversalMistake = {
  mistake: string
  problem: string
  fix: string
}

export const universalMistakes: UniversalMistake[] = [
  { mistake: "过度使用动画", problem: "每个元素都加动画，用户眩晕", fix: "只在关键交互点加；150-300ms 快速 / 300-500ms 正常" },
  { mistake: "对比度不足", problem: "文字与背景对比度低于 4.5:1", fix: "正文 ≥ 4.5:1，大标题 ≥ 3:1" },
  { mistake: "字体过多", problem: "一个页面使用 3 种以上字体", fix: "标题+正文最多 2 种，靠字重区分层级" },
  { mistake: "颜色传递唯一信息", problem: "只用颜色区分状态（色盲用户无法识别）", fix: "颜色 + 图标 / 文字 / 形状" },
  { mistake: "点击目标过小", problem: "按钮/链接小于 44×44px", fix: "移动端 ≥ 44×44px，桌面 ≥ 32×32px，间距 ≥ 8px" },
]

// ── 动效规范 ──────────────────────────────────────────

export type MotionPersonality = {
  name: string
  press: string
  release: string
  total: string
  note: string
}

export const motionPersonalities: MotionPersonality[] = [
  { name: "Playful", press: "scale 0.95 (60ms, ease-out)", release: "overshoot 1.05 (80ms) + settle 1.0 (120ms, spring)", total: "~260ms", note: "弹簧过冲，有趣" },
  { name: "Premium", press: "scale 0.98 (80ms)", release: "1.0 (150ms, 无过冲)", total: "~230ms", note: "无过冲，精致" },
  { name: "Corporate", press: "scale 0.97 (60ms)", release: "1.0 (100ms)", total: "~160ms", note: "快速、克制" },
]

export type HoverSpec = {
  element: string
  effect: string
  duration: string
}

export const hoverSpecs: HoverSpec[] = [
  { element: "按钮", effect: "scale 1.02-1.05", duration: "<100ms" },
  { element: "卡片", effect: "scale 1.01-1.02 + 阴影上浮", duration: "<100ms" },
  { element: "链接", effect: "颜色变化 + 下划线", duration: "<100ms" },
  { element: "图标", effect: "scale 1.1 + 旋转 2-5°", duration: "<100ms" },
  { element: "图片", effect: "scale 1.03（overflow hidden）", duration: "150ms" },
]

export type MotionDuration = {
  tier: string
  ms: string
  use: string
}

export const motionDurations: MotionDuration[] = [
  { tier: "instant", ms: "60ms", use: "按压瞬态" },
  { tier: "snap", ms: "120ms", use: "箭头翻转、标签、关闭按钮" },
  { tier: "fast", ms: "160ms", use: "hover / focus" },
  { tier: "normal", ms: "220ms", use: "面板、overlay" },
  { tier: "layout", ms: "300ms", use: "侧栏宽度变化" },
]

export type EasingToken = {
  name: string
  value: string
  feel: string
}

export const easingTokens: EasingToken[] = [
  { name: "ease-out-expo", value: "cubic-bezier(0.16, 1, 0.3, 1)", feel: "戏剧性减速" },
  { name: "ease-out-quart", value: "cubic-bezier(0.25, 1, 0.5, 1)", feel: "平滑减速" },
  { name: "ease-spring", value: "cubic-bezier(0.23, 1, 0.32, 1)", feel: "弹簧过冲" },
  { name: "ease-smooth", value: "cubic-bezier(0.4, 0, 0.2, 1)", feel: "Material 标准" },
  { name: "ease-bounce", value: "cubic-bezier(0.34, 1.56, 0.64, 1)", feel: "弹性回弹" },
]

export type AmbientMotion = {
  type: string
  params: string
  note: string
}

export const ambientMotions: AmbientMotion[] = [
  { type: "呼吸", params: "scale 0.98-1.02，sine，2000-4000ms/周期", note: "幅度只有主动效的 10-20%" },
  { type: "浮动", params: "Y ±5-15px，3000-5000ms", note: "多层用不同时长防同步" },
  { type: "渐变漂移", params: "8000-20000ms/周期，±10-20% 位置", note: "一眼看不出来的慢" },
  { type: "视差", params: "前景 1.0x / 中景 0.5x / 背景 0.2x", note: "总位移 <100px" },
  { type: "闪烁", params: "1500-2500ms 扫过，间隔 2000-5000ms", note: "骨架屏、高级点缀" },
]

export type MicroInteraction = {
  name: string
  effect: string
  technique: string
}

export const buttonMicroInteractions: MicroInteraction[] = [
  { name: "Aurora Glow", effect: "渐变流光 + 光泽扫过", technique: "background-size: 200% + animate-shimmer" },
  { name: "Neon Border", effect: "旋转彩虹边框", technique: "conic-gradient + animate-spin" },
  { name: "Magnetic Pull", effect: "鼠标靠近吸附位移", technique: "mousemove + 强度 0.3" },
  { name: "Ripple", effect: "水波纹扩散", technique: "动态 <span> + scale(0→4)" },
  { name: "Morphing", effect: "提交→加载→完成", technique: "data-state 状态机" },
  { name: "Spotlight", effect: "鼠标追踪聚光", technique: "mousemove + 径向渐变" },
]

export const cardMicroInteractions: MicroInteraction[] = [
  { name: "3D Tilt", effect: "悬浮视差深度", technique: "perspective: 800px + rotateX/Y" },
  { name: "Glow Border", effect: "悬浮渐变边框", technique: "1.5px 内偏移 + opacity" },
  { name: "Glassmorphism", effect: "磨砂玻璃", technique: "backdrop-filter: blur(xl) + bg-white/30" },
  { name: "Reveal Card", effect: "底部滑入内容", technique: "translate-y-full→0 + 弹簧" },
  { name: "Stacked Layers", effect: "多层悬浮展开", technique: "3 层 + 阶梯 translate-y" },
  { name: "Spotlight Card", effect: "鼠标追踪柔光", technique: "300px 径向渐变跟随" },
]

export const inputMicroInteractions: MicroInteraction[] = [
  { name: "Focus Glow", effect: "聚焦外发光渐变边框", technique: "blur(2px) 叠加 + :focus-within" },
  { name: "Float Label", effect: "输入时标签上浮", technique: "CSS peer + top 过渡" },
  { name: "Validation", effect: "实时邮箱检查", technique: "正则 + 300ms 防抖" },
  { name: "Command Search", effect: "Vercel 风格搜索框", technique: "Cmd+K + 图标变色" },
]

// ── 设计规范 ──────────────────────────────────────────

export type FontSizeTier = {
  px: string
  role: string
}

export const fontSizeTiers: FontSizeTier[] = [
  { px: "12px", role: "metadata、计数、次级短标签" },
  { px: "13px", role: "辅助说明、紧凑控件" },
  { px: "14px", role: "正文、默认控件" },
  { px: "16px", role: "页面标题、对象标题" },
  { px: "20px", role: "品牌、欢迎、特性主标题" },
]

export type RadiusTier = {
  px: string
  name: string
  use: string
}

export const radiusTiers: RadiusTier[] = [
  { px: "4px", name: "micro", use: "kbd、极小承载体" },
  { px: "6px", name: "control-sm", use: "紧凑控件" },
  { px: "8px", name: "control-md", use: "默认字段/按钮、菜单行" },
  { px: "10px", name: "control-lg", use: "大控件、独立内容面" },
  { px: "12px", name: "surface-lg", use: "popover、dialog、Composer" },
  { px: "16px", name: "shell", use: "认证/故障等独立壳" },
  { px: "999px", name: "full", use: "状态点、真实 pill" },
]

export type TokenLayer = {
  layer: string
  examples: string
  note: string
}

export const tokenLayers: TokenLayer[] = [
  { layer: "主题基础", examples: "--primary、--border、状态色", note: "颜色、阴影、圆角" },
  { layer: "语义表面", examples: "--surface-*、--modal-*、--button-*", note: "面板、弹窗、按钮" },
  { layer: "交互状态", examples: "--interaction-*、--text-*、--icon-*", note: "hover、active、focus" },
  { layer: "组件配方", examples: "theme-recipes.css", note: "具体组件的样式组合" },
]

// ── 品牌参考 ──────────────────────────────────────────

export type BrandRef = {
  name: string
  category: string
  style: string
  primaryColor: string
  font: string
}

export const brandRefs: BrandRef[] = [
  { name: "Claude", category: "AI/ML", style: "暖奶油底 + 珊瑚色 CTA + 衬线标题", primaryColor: "#cc785c", font: "Copernicus / Tiempos Headline" },
  { name: "OpenAI", category: "AI/ML", style: "黑白极简单色", primaryColor: "#000000", font: "Söhne" },
  { name: "Gemini", category: "AI/ML", style: "暖白聊天壳 + 浮动提示药丸", primaryColor: "#1a73e8", font: "Google Sans" },
  { name: "Midjourney", category: "AI/ML", style: "午夜靛蓝 + JetBrains Mono", primaryColor: "#ffffff", font: "JetBrains Mono" },
  { name: "xAI", category: "AI/ML", style: "黑白极简未来主义", primaryColor: "#000000", font: "—" },
  { name: "Mistral AI", category: "AI/ML", style: "法式极简 + 紫色调", primaryColor: "#7c3aed", font: "—" },
  { name: "Vercel", category: "开发者工具", style: "黑白精准 + Geist", primaryColor: "#000000", font: "Geist" },
  { name: "Linear", category: "开发者工具", style: "深底紫辉", primaryColor: "#5e6ad2", font: "Inter" },
  { name: "Raycast", category: "开发者工具", style: "深色镀铬 + 渐变点缀", primaryColor: "#ff6363", font: "—" },
  { name: "GitHub", category: "开发者工具", style: "图表纸网格 + Mona Sans", primaryColor: "#1f883d", font: "Mona Sans" },
  { name: "Stripe", category: "基础设施", style: "暖靛渐变 + 权重300", primaryColor: "#635bff", font: "sohne" },
  { name: "Docker", category: "基础设施", style: "暖白 + 电蓝块", primaryColor: "#1d63ed", font: "GT Planar" },
  { name: "Figma", category: "设计/生产力", style: "单色 + 多彩色块", primaryColor: "#a259ff", font: "—" },
  { name: "Notion", category: "设计/生产力", style: "暖底衬线", primaryColor: "#000000", font: "—" },
  { name: "Coinbase", category: "金融", style: "机构蓝 + 扁平卡片", primaryColor: "#0052ff", font: "—" },
  { name: "Apple", category: "企业/消费", style: "电影级黑", primaryColor: "#000000", font: "SF Pro" },
  { name: "Spotify", category: "企业/消费", style: "深底绿", primaryColor: "#1db954", font: "—" },
  { name: "BMW", category: "汽车", style: "冷蓝灰编辑档", primaryColor: "#1c69d4", font: "—" },
  { name: "Ferrari", category: "汽车", style: "黑底红", primaryColor: "#ff2800", font: "—" },
  { name: "Tesla", category: "汽车", style: "黑白主从", primaryColor: "#e82127", font: "—" },
]

// ── 品牌指南（Logo + 色彩四通道） ──────────────────────

export type LogoVariant = {
  name: string
  form: string
  use: string
  digitalMin: string
  printMin: string
}

export const logoVariants: LogoVariant[] = [
  { name: "Primary", form: "横版（图形+文字）", use: "默认——页头、文档、大部分数字场景", digitalMin: "24px 宽", printMin: "10mm 宽" },
  { name: "Stacked", form: "竖版（图形在上文字在下）", use: "方形/紧凑位、社交头像、周边", digitalMin: "32px 宽", printMin: "12mm 宽" },
  { name: "Mark-only", form: "纯图形符号", use: "favicon、App 图标、水印、≤32px", digitalMin: "16px 宽", printMin: "6mm 宽" },
  { name: "Monochrome", form: "单色（黑或白反白）", use: "单色印刷、深色/照片背景、烫印", digitalMin: "—", printMin: "—" },
]

export type ColorChannel = {
  channel: string
  purpose: string
}

export const colorChannels: ColorChannel[] = [
  { channel: "HEX", purpose: "Web" },
  { channel: "RGB", purpose: "屏幕数学" },
  { channel: "CMYK", purpose: "印刷" },
  { channel: "OKLCH", purpose: "感知均匀 + 广色域" },
]

export type ContrastPair = {
  fg: string
  bg: string
  ratio: string
  normalAA: boolean
  largeAA: boolean
}

export const contrastPairs: ContrastPair[] = [
  { fg: "#1f2430", bg: "#fcfcfc", ratio: "~12.4:1", normalAA: true, largeAA: true },
  { fg: "#3b5bdb", bg: "#fcfcfc", ratio: "~5.0:1", normalAA: true, largeAA: true },
  { fg: "#ffffff", bg: "#3b5bdb", ratio: "~4.9:1", normalAA: true, largeAA: true },
  { fg: "#f08c00", bg: "#fcfcfc", ratio: "~2.1:1", normalAA: false, largeAA: false },
  { fg: "#e9ebf0", bg: "#15171c", ratio: "~13.6:1", normalAA: true, largeAA: true },
]

export type IttenContrast = {
  name: string
  effect: string
  use: string
}

export const ittenContrasts: IttenContrast[] = [
  { name: "色相对比", effect: "不同色相并置", use: "蒙德里安红黄蓝" },
  { name: "明暗对比", effect: "深浅并置", use: "最强的层级工具，比色相对比可靠" },
  { name: "冷暖对比", effect: "蓝绿紫 vs 红橙黄", use: "Vermeer 的窗光" },
  { name: "互补对比", effect: "红绿/蓝橙/黄紫", use: "互相加强饱和度，易俗" },
  { name: "同时对比", effect: "互补色在边缘互相诱发", use: "看红边时眼睛产生绿微光" },
  { name: "饱和度对比", effect: "高饱跳出来", use: "大面积低饱 + 一点高饱" },
  { name: "面积对比", effect: "少=跳，多=沉", use: "95% 中性 + 5% 强色" },
]

export type DelightMoment = {
  moment: string
  technique: string
  example: string
}

export const delightMoments: DelightMoment[] = [
  { moment: "成功", technique: "对勾绘制、彩带、缩放+淡出", example: "Checkmark draw + confetti" },
  { moment: "空状态", technique: "个性化插画、鼓励文案", example: "\"Your canvas awaits\"" },
  { moment: "加载", technique: "旋转文案、进度条、小知识", example: "\"Crunching your latest numbers...\"" },
  { moment: "交互", technique: "悬停图标动画、颜色偏移、自定义光标", example: "Icon animates on hover" },
  { moment: "错误", technique: "软化挫败感", example: "\"Looks like the internet took a coffee break\"" },
  { moment: "彩蛋", technique: "Konami 码、隐藏快捷键", example: "Console message for developers" },
]

export type DelightDont = {
  rule: string
}

export const delightDonts: DelightDont[] = [
  { rule: "为了愉悦感延迟核心功能" },
  { rule: "强制用户看完（要可跳过）" },
  { rule: "用愉悦感掩盖糟糕的 UX" },
  { rule: "每个交互都加（特殊时刻才特殊）" },
  { rule: "牺牲性能" },
  { rule: "不看场合（银行不能搞怪）" },
]

// ── 计算美学（第九轮） ────────────────────────────────

export type GpuCanvasFeature = {
  name: string
  capability: string
  detail: string
}

export const gpuCanvasFeatures: GpuCanvasFeature[] = [
  { name: "GPU 绘制活 DOM", capability: "WebGPU 单次实例化", detail: "平移缩放不碰 DOM，点击/输入/状态仍然到达真实元素" },
  { name: "编辑器", capability: "选中/深入/拖拽/吸附", detail: "点击选中、双击深入图层、拖拽移动、吸附参考线" },
  { name: "着色器效果", capability: "WGSL 跑在活组件上", detail: "玻璃透镜、霜冻、冲击波、故障、VHS" },
  { name: "快照", capability: "节点导出图片", detail: "版本间像素 diff、历史胶片带" },
  { name: "Agent 视图", capability: "画布内容 JSON 树", detail: "35 条目 / 3.5KB / 3ms，AI 可读可指" },
  { name: "过渡", capability: "GPU 溶解/擦除/淡入淡出", detail: "两个节点都保持活的" },
  { name: "标记", capability: "箭头/评论钉/笔记/活光标", detail: "跟随相机的实时标记" },
]

export type DwitterExample = {
  name: string
  size: string
  effect: string
  technique: string
}

export const dwitterExamples: DwitterExample[] = [
  { name: "Ants!", size: "140 字符", effect: "蚁群模拟", technique: "eval(unescape(escape(...))) 极限压缩" },
  { name: "Stargate", size: "140 字符", effect: "星际之门事件视界", technique: "正交射线步进，意外发现的反射流体效果" },
  { name: "Solar Orbit", size: "140 字符", effect: "整个太阳系", technique: "数个字节表达行星轨道" },
  { name: "Parallax Forest", size: "140 字符", effect: "视差滚动森林", technique: "多层深度 + 时间驱动" },
  { name: "Mini Maze", size: "64 字节", effect: "迷宫", technique: "极限压缩的迷宫生成" },
  { name: "1Keys", size: "1KB", effect: "完整钢琴", technique: "emoji 字符串转数组 + map 遍历 + 谐波正弦波" },
]

export type DitherLesson = {
  rule: string
  detail: string
}

export const ditherLessons: DitherLesson[] = [
  { rule: "抖动网格必须固定在屏幕上", detail: "BLINK FIX — 加每帧偏移（u_offset, grain breathing）会导致闪烁，永远不要加" },
  { rule: "管线：高斯模糊 + 蓝噪声阈值", detail: "Canvas2D → GPU 模糊 → 蓝噪声阈值 → 1-bit/像素" },
  { rule: "三色循环", detail: "黑/灰/红，每次点击循环" },
  { rule: "声音序列", detail: "正弦波钟声 2×6 序列 + 环境雨声" },
  { rule: "倒带", detail: "结束时溶解回起点" },
]

export type GenerativeUIModel = {
  name: string
  source: string
  capability: string
  score: string
}

export const generativeUIModels: GenerativeUIModel[] = [
  { name: "Macaron-A2UI", source: "arXiv 2605.24830", capability: "个人 agent 的生成式 UI——不是生成文本，是生成界面", score: "A2UI 75.6" },
  { name: "GemDesign", source: "gemcoder.com", capability: "MCP server 连接设计稿和 AI 编程助手，设计→代码", score: "—" },
  { name: "GenUI", source: "ACL 2026 Findings", capability: "LLM 为每条查询生成可交互界面，交互流图 + FSM 脚手架", score: "5 轮循环" },
]

export type AestheticPrinciple = {
  name: string
  principle: string
  example: string
}

export const retromorphismPrinciples: AestheticPrinciple[] = [
  { name: "Matter over shadow", principle: "深度来自表面层级 + 1px 边框 + 内凹，不是投影", example: "两个表面微差明度 + 1px 框 = 两个层级" },
  { name: "Registers of type", principle: "无衬线体阅读 + 小号大写等宽体标注", example: "grotesque 读，small-caps monospace 标注" },
  { name: "Radii by position", principle: "左侧模块和右侧模块的圆角不同——按位置 moulded", example: "999px 999px 14px 999px 不对称" },
  { name: "Status before text", principle: "二极管先读，标签只是解释", example: "12px 圆点 + 同色辉光，先读颜色再读文字" },
]

export type CathodeToken = {
  category: string
  tokens: string
}

export const cathodeTokens: CathodeToken[] = [
  { category: "色彩（深色）", tokens: "bg #000 / panel #121212 / border #2E2E2E / text #EAEAEA / accent #EB73C7 / teal #3AD6C7" },
  { category: "字体（6 级等宽）", tokens: "caption 9 / readout 11 / label 13 / number 16 / display 24 / hero 36" },
  { category: "动效（4 档）", tokens: "instant 80ms / quick 150ms / settled 300ms / slow 500ms" },
  { category: "缓动（3 种）", tokens: "snap cubic-bezier(0.4,0,0.2,1) / gentle cubic-bezier(0.25,0.1,0.25,1) / overshoot cubic-bezier(0.34,1.56,0.64,1)" },
  { category: "缩放", tokens: "press 0.97 / pop 1.03" },
]

export type NeubrutalismTrait = {
  trait: string
  detail: string
}

export const neubrutalismTraits: NeubrutalismTrait[] = [
  { trait: "粗黑边框", detail: "2-4px 实线，不是 1px 细线" },
  { trait: "硬阴影", detail: "box-shadow: 4px 4px 0 #000，无模糊" },
  { trait: "高饱和原色", detail: "红/黄/蓝直接上，不调和" },
  { trait: "无圆角或极大圆角", detail: "要么 0 要么 pill，没有中间态" },
  { trait: "原始视觉张力", detail: "反极简，故意「未修饰」" },
]

export type SpatialConcept = {
  name: string
  source: string
  concept: string
}

export const spatialConcepts: SpatialConcept[] = [
  { name: "Aurora", source: "sxuff/aurora", concept: "2040 年空间 OS：可拖拽玻璃面板编织在一起、命令透镜 ⌘K、程序化摄影、生成音频、响应式环境天空" },
  { name: "F.W.D", source: "vignesh2027/F.W.D", concept: "电影级 3D 界面：液态铬球 GLSL 噪声、五个空间领域、GSAP ScrollTrigger + Lenis 惯性滚动、真 3D 卡片倾斜 + 磁吸光标" },
]

// ── 产品契约（第十轮） ────────────────────────────────

export type ButtonContract = {
  variant: string
  fill: string
  text: string
  border: string
  radius: string
  height: string
  hover: string
  pressed: string
  note: string
}

export const buttonContracts: ButtonContract[] = [
  {
    variant: "Primary (Gray Pill)",
    fill: "#e5e5e5 / #3c3c3a",
    text: "#262626 / #d4d4d4",
    border: "同填充",
    radius: "9999px",
    height: "32px (md) / 36px (lg)",
    hover: "静息填充向文字色混 8%（换色不用透明度）",
    pressed: "hover 再向文字色混 10%",
    note: "低调、灰阶、永远是药丸",
  },
  {
    variant: "Secondary (White Pill)",
    fill: "#ffffff / #2c2c2a",
    text: "#262626 / #d4d4d4",
    border: "#d7d7d4 / #3c3c3a",
    radius: "9999px",
    height: "32px (md) / 36px (lg)",
    hover: "静息填充向文字色混 8%",
    pressed: "hover 再向文字色混 10%",
    note: "视觉上比 primary 轻",
  },
  {
    variant: "CTA (Black Pill)",
    fill: "#000000 / #ffffff",
    text: "#ffffff / #000000",
    border: "—",
    radius: "9999px",
    height: "32px (md) / 36px (lg)",
    hover: "换色，不用透明度",
    pressed: "hover 再混 10%",
    note: "纯黑配白（深色反相），每屏最多一个",
  },
]

export type RadiusTierStrict = {
  tier: string
  value: string
  use: string
  note: string
}

export const radiusTiersStrict: RadiusTierStrict[] = [
  { tier: "Pill", value: "9999px", use: "按钮、标签页、单行输入、标签、徽章", note: "每个按钮都是药丸，唯一豁免是登记的裸文字按钮" },
  { tier: "Container", value: "12px", use: "代码块、卡片、面板、对话框", note: "Tailwind rounded-xl" },
  { tier: "Inner control", value: "8px", use: "多行输入、下拉行高亮、嵌套小块", note: "Tailwind rounded-lg，必须小于容器才能嵌套" },
]

export type SlopSignal = {
  signal: string
  why: string
}

export const slopSignals: SlopSignal[] = [
  { signal: "transition-all", why: "所有属性都动，包括不该动的（visibility、display、focus ring）" },
  { signal: "万能 hover:scale-105", why: "每个卡片都浮起，没阴影变化，没缓动，没目的" },
  { signal: "弹性过冲缓动", why: "cubic-bezier(0.34,1.56,0.64,1) 在 UI 元素上，2018 年风格" },
  { signal: "多重 hover 效果", why: "卡片同时位移+缩放+阴影+变色+旋转" },
  { signal: "hover 渐变背景", why: "渐变色在色空间滑动，分散注意力" },
  { signal: "文字辉光", why: "重 text-shadow 做「霓虹」，毁对比度" },
  { signal: "光标跟随点", why: "滞后于指针的拖尾点，触发眩晕" },
  { signal: "自动轮播无控件", why: "WCAG 2.2.2 违规" },
  { signal: "滚动视差", why: "不同层不同速度，眩晕触发器" },
  { signal: "transition 用在布局属性", why: "width/height/padding/margin，每帧触发重排" },
  { signal: "万能滚动渐入", why: "每个 section 都 fade-up-stagger，页面永远不安定" },
  { signal: "庆祝式成功 toast", why: "「Done!」当用户刚保存了一个看得见的东西" },
  { signal: "可逆操作的确认对话框", why: "「确定要删除吗？」换成乐观删除+撤销" },
  { signal: "没有最小显示时间的 spinner", why: "80ms 就完成的操作闪一下 spinner" },
  { signal: "hover 和 focus 同样延迟", why: "hover 该延迟 800-1000ms，focus 该立即" },
  { signal: "聚焦环动画入场", why: "键盘用户在动画开始时就没了指示器" },
  { signal: "只用颜色传达状态", why: "字段变红但没图标/文字/边框变化" },
  { signal: "toast 推移现有内容", why: "新 toast 把页面往下推" },
  { signal: "触摸端不可达的 hover", why: "触摸用户永远到不了 :hover" },
  { signal: "自定义光标", why: "和 OS 约定冲突，用户学不到什么可点" },
]

export type MicroTiming = {
  bucket: string
  use: string
}

export const microTimings: MicroTiming[] = [
  { bucket: "80-120ms", use: "即时反馈（按压、勾选、按键回显）" },
  { bucket: "150-200ms", use: "hover 过渡、聚焦环、单属性淡入" },
  { bucket: "250-300ms", use: "弹窗/下拉/面板打开、内容淡入" },
  { bucket: "400-500ms", use: "toast 滑入、页面加载揭示" },
  { bucket: "0ms", use: "正确答案出现得惊人的频繁——聚焦、键盘导航、错误出现" },
]

export type SpringConfig = {
  stiffness: string
  damping: string
  feel: string
  use: string
}

export const springConfigs: SpringConfig[] = [
  { stiffness: "50", damping: "20", feel: "温和无过冲", use: "平静揭示；几乎是一个缓动" },
  { stiffness: "180", damping: "22", feel: "利落微过冲", use: "拖拽释放；开关手柄" },
  { stiffness: "280", damping: "26", feel: "硬微弹", use: "选择器吸附；触觉式按钮按压" },
  { stiffness: "400", damping: "40", feel: "很硬无弹", use: "位置修正；不算弹簧" },
]

export type LoginGeometry = {
  element: string
  value: string
}

export const loginGeometry: LoginGeometry[] = [
  { element: "面板", value: "680×500，r36" },
  { element: "输入框/主按钮", value: "540×80，r40" },
  { element: "方式行", value: "540×100，r60" },
  { element: "返回钮", value: "60×60，r40" },
  { element: "第三方圆钮", value: "80×80，r50，icon 48，gap 70" },
  { element: "协议行", value: "680×40" },
  { element: "标题", value: "32px Bold，y=31" },
  { element: "副标题", value: "20px Regular，x=70 w=540，≤2 行顶对齐" },
]

export type LoginColorPair = {
  token: string
  light: string
  dark: string
}

export const loginColors: LoginColorPair[] = [
  { token: "面板底", light: "#FBFBFB", dark: "#312F2F" },
  { token: "控件底", light: "#EEEEEE", dark: "#2C2A2A" },
  { token: "主按钮底", light: "#2A2828", dark: "#EEEEEE" },
  { token: "主按钮字", light: "#D4D4D4", dark: "#2A2828" },
  { token: "品牌红", light: "#DF0C27", dark: "#DF0C27" },
  { token: "错误红", light: "#D91F37", dark: "#D91F37" },
  { token: "占位符", light: "#D4D4D4", dark: "#6F6F6F" },
  { token: "标题字", light: "#252222", dark: "#D4D4D4" },
]

// ── 科技感 / 3D / 大屏（第十一轮） ─────────────────────

export type HudPrinciple = {
  principle: string
  detail: string
}

export const hudPrinciples: HudPrinciple[] = [
  { principle: "Wireframe and Outlines", detail: "界面几乎全部由细线构成，不是实心填充框" },
  { principle: "Circular Arrays & Radars", detail: "大量同心圆、雷达扫描、弧形进度条" },
  { principle: "Monochrome + Warning", detail: "通常单色（纯青/纯绿/纯琥珀），红色只用于警报" },
]

export type HudColor = {
  role: string
  value: string
  use: string
}

export const hudColors: HudColor[] = [
  { role: "背景", value: "#000b18", use: "深空海军蓝，页面底" },
  { role: "UI 主色", value: "#4df", use: "全息青，线框/文字/数值" },
  { role: "警报", value: "#ff3333", use: "只用于警报" },
  { role: "备选-翠绿", value: "#0affb0", use: "单色主题（像经典单色显示器）" },
  { role: "备选-琥珀", value: "#ffb020", use: "单色主题" },
]

export type ObservatoryElement = {
  element: string
  implementation: string
  dataSource: string
}

export const observatoryElements: ObservatoryElement[] = [
  { element: "人体线框", implementation: "COCO 17 关键点骨架，CylinderGeometry 管状骨骼 + SphereGeometry 关节 + 辉光晕", dataSource: "persons[].position" },
  { element: "点阵雾", implementation: "800 Points + 逐粒子 alpha ShaderMaterial，身体形状分布", dataSource: "persons[].motion_score" },
  { element: "粒子轨迹", implementation: "200 Points + 年龄衰减，从移动人体发射", dataSource: "persons[].position" },
  { element: "信号场", implementation: "400 地板级 Points + 绿→琥珀色渐变", dataSource: "signal_field.values（20×20 网格）" },
  { element: "WiFi 波", implementation: "5 个线框球壳，AdditiveBlending，脉冲向外", dataSource: "路由器位置" },
  { element: "路由器", implementation: "BoxGeometry 主体 + 3 个天线 + 脉冲 LED + PointLight", dataSource: "静态场景" },
]

export type PostProcess = {
  pass: string
  params: string
}

export const postProcessing: PostProcess[] = [
  { pass: "UnrealBloom", params: "强度 1.0，半径 0.5，阈值 0.25" },
  { pass: "VignetteShader", params: "暖色阴影偏移 + 边缘色差 + 胶片颗粒" },
  { pass: "自适应质量", params: "FPS <25 自动降级，FPS >55 恢复" },
]

export type D3To3D = {
  chart2d: string
  chart3d: string
}

export const d3To3d: D3To3D[] = [
  { chart2d: "cluster dendrogram", chart3d: "锥形树" },
  { chart2d: "tidy tree", chart3d: "放射扇形平面" },
  { chart2d: "edge bundling", chart3d: "球面" },
  { chart2d: "force-directed graph", chart3d: "d3-force-3d" },
  { chart2d: "circle packing", chart3d: "球体堆积" },
  { chart2d: "sunburst", chart3d: "扁平（可轨道旋转）" },
  { chart2d: "treemap", chart3d: "扁平" },
  { chart2d: "tree of life", chart3d: "圆柱" },
  { chart2d: "chord diagram", chart3d: "扁平" },
  { chart2d: "scatterplot matrix", chart3d: "一个 3D 散点" },
  { chart2d: "grouped bar chart", chart3d: "条形矩阵" },
  { chart2d: "spike map", chart3d: "尖刺站立" },
  { chart2d: "radial stacked bars", chart3d: "堆叠提升" },
  { chart2d: "ridgeline plot", chart3d: "系列沿 z 轴" },
  { chart2d: "sankey", chart3d: "扁平" },
  { chart2d: "world choropleth", chart3d: "地球" },
]

export type TechTheme = {
  name: string
  color: string
}

export const techThemes: TechTheme[] = [
  { name: "赛博蓝", color: "#00d4ff" },
  { name: "霓虹绿", color: "#0affb0" },
  { name: "极光紫", color: "#a855f7" },
  { name: "落日橙", color: "#ff6b35" },
  { name: "赤焰红", color: "#ff4757" },
  { name: "暗黑深渊", color: "#64748b" },
]

export type TechComponent = {
  name: string
  purpose: string
}

export const techComponents: TechComponent[] = [
  { name: "ScreenAdapter", purpose: "大屏适配器：等比缩放/宽度缩放/全屏，1920×1080 设计稿" },
  { name: "DataCard", purpose: "数据卡片" },
  { name: "DigitalNumber", purpose: "数字翻牌" },
  { name: "TechBorder", purpose: "科技边框（corner 角括号变体）" },
  { name: "FlowLight", purpose: "流光背景：aurora/grid/particle/wave 四种变体" },
]

export type PhoriaFeature = {
  feature: string
  detail: string
}

export const phoriaFeatures: PhoriaFeature[] = [
  { feature: "按需加载", detail: "阴影/HDR 环境/面光源/玻璃/高级材质/标签/bloom/GPU 拾取——只在场景使用时加载" },
  { feature: "内置交互", detail: "tooltip、hover 高亮、点击拖拽——每个都是选项不是层" },
  { feature: "空闲不绘制", detail: "只有变化时才绘制，仪表盘多视图只更新需要的" },
  { feature: "多视图", detail: "前 4 个 WebGL 上下文各自独立，其余共享一个上下文" },
  { feature: "错误提示", detail: "传 colour 会报 Material: use 'color'——为 AI agent 写的" },
  { feature: "着色器钩子", detail: "material.shader 里一两行 GLSL 就能让旗帜波动/部件溶解/线条脉冲" },
  { feature: "产品查看器", detail: "ambientOcclusion 遮蔽褶皱、groundShadow 软阴影、fxaa 平滑边缘" },
  { feature: "工作室质量", detail: "折射玻璃、色散、彩色阴影、焦散、clearcoat、sheen、虹彩、拉丝金属、半透明、面光源软阴影、HDR 环境、bloom、雾" },
]

export type DemoScenario = {
  name: string
  description: string
}

export const demoScenarios: DemoScenario[] = [
  { name: "empty_room", description: "低方差，无存在，平坦振幅" },
  { name: "single_breathing", description: "1 人，呼吸 16 BPM，心率 72 BPM，正弦子载波调制" },
  { name: "two_walking", description: "2 人，高运动，多普勒频移，移动信号场峰值" },
  { name: "fall_event", description: "t=5s 方差尖峰 2s，然后静止，跌倒标志" },
]
