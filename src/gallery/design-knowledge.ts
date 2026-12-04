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
