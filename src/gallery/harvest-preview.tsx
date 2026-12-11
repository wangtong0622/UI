import { CheckIcon, CircleDotIcon, UserIcon } from "lucide-react"
import hero from "@/assets/hero.png"

/**
 * 组件在预览台里怎么摆：
 * - child: 往组件里塞一段内容（文字或卡片），看它包不包得住
 * - props: 组件要外部数据才能跑，这里补上演示数据。
 *         可以写成函数，跟着预览区底色走（浅色/深色），
 *         有些组件自带 lightMode、color 这类参数，靠它切配色。
 * - filter: SVG 滤镜类组件，光渲染滤镜定义是看不见的，
 *            这里再画一个用上它的元素
 * - needs: 这个组件只适合某一种底色（比如只画浅色粒子），
 *          打开时自动切到那个底色
 */
export type HarvestPreview = {
  child?: "text" | "box"
  props?: Record<string, unknown> | ((dark: boolean) => Record<string, unknown>)
  filter?: { id: string }
  needs?: "dark" | "light"
}

/** 预览区换底色时，配色跟着反：浅色内容在浅底上看不见，深色内容在深底上看不见 */
function flipColor(value: string, dark: boolean): string {
  if (!/^#[0-9a-fA-F]{3,8}$/.test(value)) return value
  const hex = value.slice(1)
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex.slice(0, 6)
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0")
  if (!dark && lum > 0.55) {
    // 浅底：把浅色按比例压暗，保留色相
    return `#${toHex(r * 0.22)}${toHex(g * 0.22)}${toHex(b * 0.22)}`
  }
  if (dark && lum < 0.35) {
    // 深底：把深色往白色里混一点
    return `#${toHex(r + (255 - r) * 0.78)}${toHex(g + (255 - g) * 0.78)}${toHex(b + (255 - b) * 0.78)}`
  }
  return value
}

function colorProps(spec: Record<string, unknown>) {
  return (dark: boolean) => {
    const out: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(spec)) {
      if (Array.isArray(value)) {
        out[key] = value.map((v) => (typeof v === "string" ? flipColor(v, dark) : v))
      } else if (typeof value === "string") {
        out[key] = flipColor(value, dark)
      } else {
        out[key] = value
      }
    }
    return out
  }
}

export const harvestPreview: Record<string, HarvestPreview> = {
  "fa-drag-elements": { child: "text" },
  "re-scrambledtext": { child: "text" },
  "re-scrollfloat": { child: "text" },
  "re-scrollreveal": { child: "text" },
  "sm-reveal-text": { child: "text" },
  "re-borderglow": { child: "text" },
  "cu-halo-tabs": { child: "text" },
  "cu-halo-field": { child: "text" },
  "sm-typewriter-text": { child: "text" },
  "ko-shadow-text": { child: "text" },

  // 滤镜类：只渲染滤镜定义看不见效果，得配一个用上它的元素
  "fa-pixelate-svg-filter": { filter: { id: "pixelate-filter" } },
  "fa-gooey-svg-filter": { filter: { id: "gooey-filter" } },

  // 少了这些数据就整块报错或什么都不显示
  "re-fuzzytext": { child: "text" },
  "re-shuffle": { props: { text: "洗牌 SHUFFLE", duration: 1.2 } },
  "fa-media-between-text": { props: { firstText: "影像", secondText: "夹字", mediaUrl: hero, mediaType: "image" } },
  "re-scrollexpand": { props: { src: hero, alt: "示例图" } },
  "re-halftonereveal": { props: { src: hero } },
  "re-variableproximity": { props: { label: "示例文字" } },
  "ac-dither-shader": { props: { src: hero } },

  // 自带 lightMode 的组件，跟着预览区底色切配色，这样浅色底和深色底都能看
  "re-crtwarp": { props: (dark) => ({ lightMode: !dark }) },
  "re-dotfield": { props: (dark) => ({ lightMode: !dark }) },
  "re-webthreads": { props: (dark) => ({ lightMode: !dark }) },
  "re-liquidether": { props: (dark) => ({ lightMode: !dark }) },
  "re-gradientwaves": { props: (dark) => ({ lightMode: !dark }) },
  "re-linewaves": { props: (dark) => ({ lightMode: !dark }) },
  "re-particletext": { props: (dark) => ({ highlightMode: dark ? "motion" : "gradient" }) },

  "re-rubbersegment": { props: { items: ["日", "周", "月"], defaultValue: "日" } },
  "fa-box-carousel": { props: { items: [{ id: "a", type: "image", src: hero, alt: "示例一" }, { id: "b", type: "image", src: hero, alt: "示例二" }, { id: "c", type: "image", src: hero, alt: "示例三" }], width: 320, height: 220 } },
  "sm-scrollable-card-stack": { props: { items: [{ id: "a", avatar: hero, handle: "@wangt", href: "#", image: hero, imageAlt: "示例一", name: "示例一" }, { id: "b", avatar: hero, handle: "@wangt", href: "#", image: hero, imageAlt: "示例二", name: "示例二" }, { id: "c", avatar: hero, handle: "@wangt", href: "#", image: hero, imageAlt: "示例三", name: "示例三" }], cardHeight: 280 } },
  "cu-bg-animated-gradient": { props: { gradients: [{ centerX: 28, centerY: 38, stops: [{ color: "#38bdf8", position: 0 }, { color: "#818cf8", position: 100 }] }, { centerX: 72, centerY: 62, stops: [{ color: "#f472b6", position: 0 }, { color: "#fb923c", position: 100 }] }], animationDuration: 8 } },
  "cu-wizard-expandable": { props: { steps: [{ id: "basic", title: "基本信息", description: "先填名字和邮箱。", icon: <CircleDotIcon className="size-4" />, content: <p className="text-sm text-muted-foreground">这一步只是走个样子。</p> }, { id: "account", title: "账号", description: "再选一个登录方式。", icon: <UserIcon className="size-4" />, content: <p className="text-sm text-muted-foreground">这一步也是走个样子。</p> }, { id: "done", title: "完成", description: "最后确认一遍。", icon: <CheckIcon className="size-4" />, content: <p className="text-sm text-muted-foreground">收工。</p> }] } },

  // 浅色底上看不见的组件：配色跟着底色反，没有配色参数的就固定用深底
  "re-springcheck": { needs: "dark", props: colorProps({"color":"#ffffff","fillColor":"#ffffff","checkColor":"#0b0b0f"}) },
  "re-statusmark": { needs: "dark", props: colorProps({"color":"currentColor","doneColor":"#22c55e","errorColor":"#ef4444"}) },
  "re-slingbutton": { needs: "dark", props: colorProps({"padColor":"#f5f5f5","iconColor":"#18181b","accentColor":"#f5f5f5","wellColor":"#27272a","bandColor":"#52525b"}) },
  "re-cometdial": { needs: "dark", props: colorProps({"ink":"#fdfdfd"}) },
  "tw-shimmer-text": { needs: "dark", props: colorProps({"baseColor":"var(--muted-foreground)","shimmerColor":"var(--foreground)"}) },
  "gl-afterimage-type": { needs: "dark", props: colorProps({"color":"#fafafa","echoColor":"#a3e635"}) },
  "re-textcursor": { needs: "dark", props: colorProps({"color":"currentColor"}) },
  "gl-extrude-type": { needs: "dark", props: colorProps({"color":"#ecfccb","depthColor":"#1a2e05"}) },
  "re-warmtooltip": { needs: "dark", props: colorProps({"surfaceColor":"#f5f5f5","inkColor":"#18181b"}), child: "box" },
  "re-swipetoast": { needs: "dark", props: colorProps({"color":"#f5f5f5","fuseColor":"#f5a524"}) },
  "re-staggeredmenu": { needs: "dark", props: colorProps({"colors":["#B497CF","#5227FF"],"menuButtonColor":"#fff","openMenuButtonColor":"#fff","accentColor":"#5227FF"}) },
  "gl-bit-flurry": { needs: "dark", props: colorProps({"color":"#ffffff"}) },
  "gl-blind-light": { needs: "dark", props: colorProps({"color":"#ffe2b8"}) },
  "ac-background-ripple-effect": { needs: "dark", props: colorProps({"borderColor":"var(--cell-border-color)","fillColor":"var(--cell-fill-color)"}) },
  "ac-webcam-pixel-grid": { needs: "dark", props: colorProps({"monochromeColor":"#00ff88","backgroundColor":"#0a0a0a","borderColor":"#ffffff"}) },
  "gl-cobweb": { needs: "dark", props: colorProps({"color":"#a1a1aa","activeColor":"#67e8f9"}) },
  "gl-dot-wave": { needs: "dark", props: colorProps({"color":"#5eead4","farColor":"#818cf8"}) },
  "gl-ember-path": { needs: "dark", props: colorProps({"color":"#c6ff3d"}) },
  "re-dodgefield": { needs: "dark", props: colorProps({"inkColor":"#f5f5f5","contrastColor":"#18181b"}) },
  "gl-god-rays": { needs: "dark", props: colorProps({"color":"#d9f0ff"}) },
  "cu-stripe-bg-guides": { needs: "dark", props: colorProps({"glowColor":"hsl(var(--accent))"}) },
  "gl-mote-field": { needs: "dark", props: colorProps({"color":"#ffffff"}) },
  "gl-moving-lines": { needs: "dark", props: colorProps({"color":"#71717a","highlightColor":"#67e8f9"}) },
  "gl-north-glow": { needs: "dark", props: colorProps({"colors":["#c6ff3d","#22d3ee","#a78bfa"]}) },
  "gl-reasoning-trace": { needs: "dark", props: colorProps({"highlight":"var(--foreground)"}) },
  "re-curvedloop": { needs: "dark", props: colorProps({"color":"currentColor"}) },
  "re-thoughtline": { needs: "dark", props: colorProps({"color":"currentColor","glyphColor":""}) },
  "gl-loader": { needs: "dark", props: colorProps({"color":"currentColor"}) },
  "gl-ascii-text": { needs: "dark", props: colorProps({"color":"#bef264","secondaryColor":"#22d3ee"}) },
  "ko-signature-pad": { needs: "dark" },
  "cu-border-beam-input": { needs: "dark" },
  "fa-circling-elements": { needs: "dark", child: "text" },
  "cu-neumorph-eyebrow": { needs: "dark", child: "text" },
  "sm-wave-text": { needs: "dark", child: "text" },
  "cu-texture-card": { needs: "dark", child: "text" },
  "fa-css-box": { needs: "dark" },
  "cu-three-d-carousel": { needs: "dark" },
  "cu-border-beam-card": { needs: "dark", child: "box" },
  "ko-morph-popover": { needs: "dark" },
  "sm-breakpoint-indicator": { needs: "dark" },
  "local-stripes": { needs: "dark" },
  "mo-progressive-blur": { needs: "dark", child: "text" },
  "el-grid": { needs: "dark" },
  "cu-bg-media": { needs: "dark" },
  "el-map": { needs: "dark" },
  "ac-spotlight-new": { needs: "dark" },
  "gl-edge-fog": { needs: "dark" },
  "cu-distorted-glass": { needs: "dark" },
  "gl-motion-grid": { needs: "dark" },
  "cu-edge-blur": { needs: "dark" },
  "re-infinitespiral": { needs: "dark" },
  "local-pointer": { needs: "dark" },
  "ac-loader": { needs: "dark" },
  "re-imagetrail": { needs: "dark" },

  // ── Motiq：产品级交互组件，内容全由 app 传入，所以要给演示数据 ──
  "motiq-agent-run-timeline": { props: {
      run: { title: "应用数据库迁移", status: "running", currentStepId: "step-2", steps: [
        { id: "step-1", title: "检查依赖", status: "completed", startedAt: Date.now() - 1000 * 60 * 3, endedAt: Date.now() - 1000 * 60 * 2 },
        { id: "step-2", title: "执行迁移脚本", status: "running", startedAt: Date.now() - 1000 * 60 * 2, toolCalls: [{ name: "db.migrate", arguments: { dryRun: false }, result: "12 张表已更新" }] },
        { id: "step-3", title: "校验数据", status: "queued" },
      ] },
    } },
  "motiq-ai-response-stream": { props: {
      state: "complete",
      segments: [
        { type: "text", text: "这个迁移会先把索引拆开重建，" },
        { type: "code", language: "sql", code: "ALTER TABLE orders ADD INDEX idx_status (status);" },
        { type: "text", text: "执行完再合回去，所以不会锁表超过 30 秒。" },
      ],
    } },
  "motiq-api-request-inspector": { props: {
      state: "complete",
      request: { method: "POST", url: "https://api.example.com/v1/orders", environment: "production", headers: { "content-type": "application/json" }, body: { orderId: "A-8842", status: "paid" } },
      response: { status: 201, durationMs: 184, body: { ok: true, id: "A-8842" } },
    } },
  "motiq-approval-workflow": { props: {
      workflow: {
        id: "wf-1", title: "发布 v2.8.0 到生产", description: "包含数据库迁移和两个新接口", requester: { id: "u1", name: "陈工", role: "工程师" },
        status: "in_review", risk: "high", currentStageId: "s2",
        stages: [
          { id: "s1", name: "技术评审", status: "approved", reviewers: [{ id: "u2", name: "李工", role: "架构" }] },
          { id: "s2", name: "安全评审", status: "pending", reviewers: [{ id: "u3", name: "王工", role: "安全", color: "#f59e0b" }] },
          { id: "s3", name: "发布确认", status: "draft", reviewers: [{ id: "u4", name: "赵总", role: "负责人" }] },
        ],
      },
    } },
  "motiq-cart-item-transition": { props: {
      item: { id: "c1", productName: "轻量冲锋衣", variantSummary: "石墨 · 24 L · 再生尼龙", unitPrice: 1280, quantity: 1, lineTotal: 1280, available: true },
    } },
  "motiq-checkout-progress": { props: {
      steps: [
        { id: "s1", label: "购物车", state: "completed", summary: "3 件商品" },
        { id: "s2", label: "配送", state: "current", description: "选择送达时间和地址" },
        { id: "s3", label: "支付", state: "incomplete" },
        { id: "s4", label: "完成", state: "incomplete" },
      ],
      currentStepId: "s2",
    } },
  "motiq-comment-thread": { props: {
      currentUser: { id: "u1", name: "陈工", role: "工程师" },
      comments: [
        { id: "c1", author: { id: "u2", name: "李工", role: "架构" }, body: "这个迁移的锁表时间能压到 30 秒以内吗？", createdAt: Date.now() - 1000 * 60 * 30 },
        { id: "c2", parentId: "c1", author: { id: "u1", name: "陈工", role: "工程师" }, body: "可以，先把索引拆开重建，执行完再合回去。", createdAt: Date.now() - 1000 * 60 * 20 },
        { id: "c3", parentId: "c1", author: { id: "u3", name: "王工", role: "安全", color: "#f59e0b" }, body: "建议先在 staging 跑一遍。", createdAt: Date.now() - 1000 * 60 * 10 },
      ],
    } },
  "motiq-data-quality-status": { props: {
      checks: [
        { id: "q1", label: "邮箱没有空值", state: "pass", summary: "全部 12,840 条都有邮箱" },
        { id: "q2", label: "订单金额为正", state: "warning", summary: "3 条金额为 0", affectedRecords: 3 },
        { id: "q3", label: "手机号格式", state: "failure", summary: "17 条格式不合法", affectedRecords: 17 },
        { id: "q4", label: "国家代码", state: "unknown", summary: "还没跑" },
      ],
    } },
  "motiq-data-refresh-state": { props: { state: "refreshing", lastUpdatedAt: Date.now() - 1000 * 60 * 5 } },
  "motiq-deployment-pipeline": { props: {
      stages: [
        { id: "build", name: "构建", status: "passed", durationMs: 42000, logs: ["安装依赖", "vite build 成功"] },
        { id: "test", name: "测试", status: "passed", durationMs: 96000, logs: ["268 个用例通过"] },
        { id: "deploy", name: "部署", status: "running", logs: ["推送到 production"] },
        { id: "verify", name: "验证", status: "queued" },
      ],
    } },
  "motiq-environment-switcher": { props: {
      environments: [
        { id: "prod", name: "生产", type: "production", status: "active", region: "华东", version: "v2.8.0" },
        { id: "stage", name: "预发", type: "staging", status: "available", region: "华东", version: "v2.8.1-rc" },
        { id: "pr", name: "PR-248 预览", type: "preview", status: "deploying", branch: "feat/new-api" },
        { id: "local", name: "本地", type: "local", status: "available" },
      ],
    } },
  "motiq-file-upload-pipeline": { props: { items: [
      { id: "f1", fileName: "季度报表.xlsx", fileType: "application/vnd.ms-excel", fileSize: 3240000, progress: 100, status: "completed" },
      { id: "f2", fileName: "产品截图.png", fileType: "image/png", fileSize: 1820000, progress: 62, status: "uploading", speed: 1200000, remainingTime: 2 },
      { id: "f3", fileName: "合同.pdf", fileType: "application/pdf", fileSize: 9400000, progress: 0, status: "queued" },
    ] } },
  "motiq-kanban-card-movement": { props: {
      columns: [
        { id: "todo", title: "待办", limit: 4 },
        { id: "doing", title: "进行中", limit: 3 },
        { id: "done", title: "已完成" },
      ],
      cards: [
        { id: "k1", columnId: "todo", title: "整理组件分类", order: 0, meta: "陈工" },
        { id: "k2", columnId: "todo", title: "补全复制按钮", order: 1, meta: "李工" },
        { id: "k3", columnId: "doing", title: "滚动性能优化", order: 0, meta: "王工" },
        { id: "k4", columnId: "done", title: "拆复合卡片", order: 0, meta: "陈工" },
      ],
    } },
  "motiq-live-log-stream": { props: {
      entries: [
        { id: 1, level: "info", message: "收到部署请求 v2.8.0", timestamp: Date.now() - 8000, source: "api" },
        { id: 2, level: "info", message: "开始构建镜像", timestamp: Date.now() - 6000, source: "builder" },
        { id: 3, level: "warn", message: "内存使用接近上限 82%", timestamp: Date.now() - 4000, source: "builder" },
        { id: 4, level: "error", message: "健康检查失败：/healthz 返回 503", timestamp: Date.now() - 2000, source: "deploy" },
      ],
    } },
  "motiq-live-presence-stack": { props: { users: [
      { id: "u1", name: "陈工", status: "active", color: "#38bdf8" },
      { id: "u2", name: "李工", status: "editing", color: "#a78bfa" },
      { id: "u3", name: "王工", status: "idle", color: "#f59e0b" },
      { id: "u4", name: "赵总", status: "viewing", color: "#ef4444" },
    ] } },
  "motiq-message-delivery-states": { props: {
      currentUserId: "u1",
      messages: [
        { id: "m1", body: "迁移脚本写好了，帮忙看一眼。", author: { id: "u1", name: "陈工" }, timestamp: Date.now() - 60000, deliveryState: "read" },
        { id: "m2", body: "我看过了，锁表时间没问题。", author: { id: "u2", name: "李工" }, timestamp: Date.now() - 30000, deliveryState: "delivered" },
        { id: "m3", body: "那我今晚发布。", author: { id: "u1", name: "陈工" }, timestamp: Date.now() - 5000, deliveryState: "sending" },
      ],
    } },
  "motiq-mobile-filter-sheet": { props: {
      groups: [
        { value: "level", label: "级别", children: [
          { value: "critical", label: "严重", count: 3 },
          { value: "warning", label: "警告", count: 12 },
          { value: "info", label: "提示", count: 45 },
        ] },
        { value: "service", label: "服务", children: [
          { value: "pay", label: "支付", count: 8 },
          { value: "auth", label: "登录", count: 22 },
        ] },
      ],
    } },
  "motiq-multi-file-queue": { props: { items: [
      { id: "q1", fileName: "报表.xlsx", fileType: "application/vnd.ms-excel", fileSize: 3200000, priority: "normal", status: "active", progress: 45, speed: 1200000, remainingTime: 3 },
      { id: "q2", fileName: "截图.png", fileType: "image/png", fileSize: 1800000, priority: "high", status: "queued", progress: 0, queuePosition: 1 },
      { id: "q3", fileName: "合同.pdf", fileType: "application/pdf", fileSize: 9400000, priority: "low", status: "failed", progress: 0, error: "文件超过 9MB 上限" },
    ] } },
  "motiq-passkey-setup-flow": { props: { state: "naming" } },
  "motiq-processing-timeline": { props: {
      title: "导入订单数据",
      stages: [
        { id: "p1", label: "校验文件", status: "completed", duration: 8000, progress: 100 },
        { id: "p2", label: "解析 Excel", status: "active", progress: 64 },
        { id: "p3", label: "写数据库", status: "pending" },
      ],
    } },
  "motiq-product-variant-selector": { props: {
      basePrice: 1280,
      groups: [
        { id: "g1", label: "颜色", values: [
          { value: "graphite", label: "石墨", available: true, inventoryState: "in_stock" },
          { value: "sand", label: "沙色", available: false, inventoryState: "out_of_stock" },
        ] },
        { id: "g2", label: "容量", values: [
          { value: "24", label: "24 L", available: true, inventoryState: "low_stock" },
          { value: "32", label: "32 L", available: true, inventoryState: "in_stock" },
        ] },
      ],
    } },
  "motiq-project-timeline": { props: {
      items: [
        { id: "t1", title: "组件分类", type: "task", startDate: "2026-11-20", endDate: "2026-11-26", status: "completed", progress: 100, group: "设计", assignee: "陈工" },
        { id: "t2", title: "卡片拆分", type: "task", startDate: "2026-11-27", endDate: "2026-12-03", status: "active", progress: 80, group: "开发", assignee: "李工" },
        { id: "t3", title: "上线", type: "milestone", startDate: "2026-12-10", endDate: "2026-12-10", status: "active", group: "发布", milestone: true },
      ],
    } },
  "motiq-session-security-center": { props: {
      sessions: [
        { id: "s1", device: "MacBook Pro", browser: "Chrome 128", location: "上海", ip: "10.0.0.8", lastActive: Date.now() - 1000 * 60 * 5, current: true, trusted: true },
        { id: "s2", device: "iPhone 15", browser: "Safari", location: "上海", ip: "10.0.0.21", lastActive: Date.now() - 1000 * 60 * 60 * 3, trusted: true },
        { id: "s3", device: "未知设备", browser: "Firefox", location: "深圳", ip: "203.0.113.9", lastActive: Date.now() - 1000 * 60 * 60 * 30, trusted: false },
      ],
    } },
  "motiq-source-citation-rail": { props: {
      sources: [
        { id: "c1", index: 1, title: "React 19 文档", domain: "react.dev", url: "https://react.dev", type: "docs", excerpt: "Actions 让异步过渡更容易编写。" },
        { id: "c2", index: 2, title: "Tailwind v4 发布说明", domain: "tailwindcss.com", url: "https://tailwindcss.com", type: "release", excerpt: "CSS-first 配置取代了 JS 配置文件。" },
      ],
      children: "这段回答引用了两个来源。",
    } },
  "motiq-swipe-action-row": { props: { children: "向左滑查看操作" } },
  "motiq-task-dependency-map": { props: { tasks: [
      { id: "t1", title: "拆分类", status: "completed", progress: 100, priority: "high", assignee: "陈工", dependencyIds: [] },
      { id: "t2", title: "补按钮", status: "active", progress: 60, priority: "normal", assignee: "李工", dependencyIds: ["t1"] },
      { id: "t3", title: "全量回归", status: "planned", progress: 0, priority: "low", dependencyIds: ["t2"] },
    ] } },
  "motiq-thread-expansion": { props: {
      nodes: [
        { id: "n1", author: { id: "u1", name: "陈工" }, body: "这个锁表时间能压下来吗？", timestamp: Date.now() - 90000, replyCount: 2 },
        { id: "n2", parentId: "n1", author: { id: "u2", name: "李工" }, body: "可以，先拆索引。", timestamp: Date.now() - 60000 },
        { id: "n3", parentId: "n1", author: { id: "u3", name: "王工" }, body: "建议先跑 staging。", timestamp: Date.now() - 30000 },
      ],
    } },
  "motiq-tool-call-activity": { props: {
      calls: [
        { id: "c1", name: "repo.read_file", arguments: { path: "src/App.tsx" }, result: "读取 192 行", status: "completed", durationMs: 120 },
        { id: "c2", name: "db.migrate", arguments: { dryRun: true }, result: "12 张表待更新", status: "running" },
        { id: "c3", name: "shell.run", arguments: { cmd: "npm test" }, status: "error", error: "3 个用例失败" },
      ],
    } },
  "motiq-two-factor-setup-flow": { props: { state: "secret-or-QR-ready", secret: "JBSWY3DPEHPK3PXP" } },
  "motiq-typing-and-presence": { props: {
      participants: [
        { id: "u1", displayName: "陈工", presenceState: "online", typingState: "typing", activeContext: "正在编辑评论", color: "#38bdf8" },
        { id: "u2", displayName: "李工", presenceState: "online", typingState: "idle", color: "#a78bfa" },
        { id: "u3", displayName: "王工", presenceState: "away", typingState: "idle", color: "#f59e0b" },
      ],
    } },
  "motiq-webhook-event-stream": { props: {
      events: [
        { id: 1, event: "order.created", status: "delivered", endpoint: "https://hooks.example.com/orders", statusCode: 200, timestamp: Date.now() - 30000, durationMs: 84 },
        { id: 2, event: "order.paid", status: "retrying", endpoint: "https://hooks.example.com/pay", statusCode: 502, timestamp: Date.now() - 15000, retryCount: 2 },
        { id: 3, event: "user.deleted", status: "failed", endpoint: "https://hooks.example.com/users", statusCode: 500, timestamp: Date.now() - 5000, retryCount: 5 },
      ],
    } },
  "motiq-mention-suggestions": { props: { open: true, query: "", items: [
      { id: "u1", name: "陈工", handle: "chen", role: "工程师", presence: "online" },
      { id: "u2", name: "李工", handle: "li", role: "架构", presence: "online" },
      { id: "u3", name: "王工", handle: "wang", role: "安全", presence: "away" },
    ], onSelect: () => {}, inputRef: { current: null } } },
  "motiq-kinetic-emphasis": { props: { children: "动能强调" } },
  "motiq-proximity-type": { props: { text: "靠近变粗" } },
  "motiq-split-flap": { props: { messages: ["现在登机", "12 号门"] } },
  "motiq-liquid-fill-headline": { props: { children: "液体填充" } },
  "motiq-word-cascade": { props: { children: "词瀑布效果" } },
  "motiq-decrypt-text": { props: { text: "解密这段文字" } },
  "motiq-blur-text": { props: { text: "模糊文字逐字入场" } },
  "motiq-loom-draft": { props: { children: "织机草稿" } },
  "motiq-copperplate-hatch": { props: { children: "铜版刻线" } },
  "motiq-velocity-marquee": { props: { rows: [
      { id: "r1", label: "第一行", items: [{ id: "i1", content: "滚动越快" }, { id: "i2", content: "跑得越猛" }] },
      { id: "r2", label: "第二行", direction: -1, items: [{ id: "i3", content: "停下来" }, { id: "i4", content: "就归位" }] },
    ] } },
  "motiq-gooey-actions": { props: { actions: [
      { id: "a1", label: "分享" }, { id: "a2", label: "收藏" }, { id: "a3", label: "删除" },
      { id: "a4", label: "归档" },
    ] } },
  "motiq-lens-card": { props: { children: "透镜卡片内容" } },
  "motiq-torch-reveal": { props: { children: "用火把照一照" } },
  "motiq-holo-card": { props: { children: "全息卡内容" } },
  "motiq-border-beam-panel": { props: { children: "边框光束面板" } },
  "motiq-card-stack-deck": { props: { items: [
      { id: "c1", label: "第一张" }, { id: "c2", label: "第二张" }, { id: "c3", label: "第三张" },
    ] } },
  "motiq-glass-refraction-panel": { props: { children: "玻璃折射" } },
  "motiq-aurora-panel": { props: { children: "极光面板" } },
  "motiq-core-strata": { props: { children: "岩层" } },
  "motiq-luminous-topography": { props: { children: "发光地形" } },
  "motiq-riso-registration": { props: { children: "孔版套印" } },
  "motiq-scroll-count-stats": { props: { stats: [
      { value: 398, label: "组件总数", suffix: "个" },
      { value: 13, label: "分类", suffix: "类" },
      { value: 15, label: "页面", suffix: "页" },
    ], title: "组件库规模" } },
  "motiq-velocity-skew-feed": { props: { items: ["滚动越快，倾斜越大", "列表跟着速度变形", "停下来就归位"] } },
  "motiq-depth-parallax-scene": { props: { layers: [
      { depth: 0, node: <div className="rounded-xl border bg-card px-6 py-4 text-sm">最远层</div> },
      { depth: 0.5, node: <div className="rounded-xl border bg-card px-6 py-4 text-sm">中间层</div> },
      { depth: 1, node: <div className="rounded-xl border bg-card px-6 py-4 text-sm">最近层</div> },
    ] } },
  "motiq-mask-wipe-sections": { props: { sections: [
      { label: "第一幕", node: <div className="text-2xl font-medium">第一幕 · 遮罩擦除</div> },
      { label: "第二幕", node: <div className="text-2xl font-medium">第二幕 · 边缘发光</div> },
    ] } },
  "motiq-orbital-gallery": { props: {
      items: [
        { src: "/favicon.svg", alt: "一" },
        { src: "/icons.svg", alt: "二" },
        { src: "/favicon.svg", alt: "三" },
      ],
    } },
  "motiq-filmstrip-scrub": { props: { frames: [
      { id: "fr1", src: "/favicon.svg", alt: "第一格", label: "1" },
      { id: "fr2", src: "/icons.svg", alt: "第二格", label: "2" },
      { id: "fr3", src: "/favicon.svg", alt: "第三格", label: "3" },
    ] } },
  "motiq-flow-warp-image": { props: { src: "/favicon.svg", alt: "流体扭曲" } },
  "motiq-compare-reveal": { props: { beforeSrc: "/favicon.svg", afterSrc: "/icons.svg" } },
  "motiq-chart-recorder": { props: {
      series: [
        { label: "请求数", points: [12, 18, 15, 24, 31, 28, 35] },
        { label: "错误数", points: [1, 2, 1, 3, 2, 4, 2] },
      ],
    } },
  "motiq-adaptive-safe-zone-grid": { props: { children: "自适应安全区" } },
  "motiq-runtime-signal-map": { props: {
      signals: [
        { id: "s1", label: "CPU", value: 62 },
        { id: "s2", label: "内存", value: 84 },
        { id: "s3", label: "延迟", value: 128 },
      ],
    } },
  "motiq-event-propagation-matrix": { props: { events: [
      { id: "e1", originId: 0, category: "部署", severity: "info", direction: "forward", affectedRegions: [0, 1], acknowledged: true },
      { id: "e2", originId: 1, category: "回滚", severity: "warning", direction: "out", affectedRegions: [1, 2] },
      { id: "e3", originId: 2, category: "扩缩容", severity: "critical", direction: "down", failed: true },
    ] } },
  "motiq-workflow-topology-field": { props: {
      nodes: [
        { id: "n1", label: "触发", status: "completed" },
        { id: "n2", label: "构建", status: "running", dependencyIds: ["n1"] },
        { id: "n3", label: "部署", status: "pending", dependencyIds: ["n2"] },
      ],
    } },
  "motiq-queue-pulse-lanes": { props: {
      lanes: [
        { id: "l1", label: "支付队列", depth: 12, rate: 240 },
        { id: "l2", label: "通知队列", depth: 3, rate: 180 },
        { id: "l3", label: "索引队列", depth: 28, rate: 90 },
      ],
    } },
  "motiq-streaming-data-rows": { props: {
      rows: [
        { id: "r1", order: "A-8842", state: "已支付", amount: 128 },
        { id: "r2", order: "A-8843", state: "处理中", amount: 64 },
        { id: "r3", order: "A-8844", state: "待支付", amount: 256 },
      ],
      columns: [
        { key: "order", header: "订单", value: (r: Record<string, unknown>) => r.order },
        { key: "state", header: "状态", value: (r: Record<string, unknown>) => r.state },
        { key: "amount", header: "金额", value: (r: Record<string, unknown>) => r.amount, align: "right" },
      ],
      getRowId: (r: Record<string, unknown>) => String(r.id),
    } },
  "motiq-filter-result-transition": { props: {
      items: [
        { id: "f1", title: "支付超时", level: "严重" },
        { id: "f2", title: "验证码变慢", level: "警告" },
        { id: "f3", title: "索引延迟", level: "提示" },
      ],
      getItemId: (item: { id: string }) => item.id,
      renderItem: (item: { title: string; level: string }) => (
        <div className="flex w-full items-center justify-between px-1 py-2 text-sm">
          <span>{item.title}</span>
          <span className="text-muted-foreground">{item.level}</span>
        </div>
      ),
    } },
  "motiq-magnetic-dock": { props: { items: [{ id: "d1", label: "首页" }, { id: "d2", label: "告警" }, { id: "d3", label: "图表" }] } },
  "motiq-prompt-composer": { props: { onSubmit: () => {}, placeholder: "描述你要做什么…" } },
  "motiq-keyboard-safe-form": { props: { children: "键盘安全表单" } },

  // ── Spell UI ──
  "flow-button": { props: { children: "流动按钮" } },
  "pop-button": { props: { children: "弹出按钮" } },
  "light-rays": { props: { intensity: 1.4, rays: 12 } },
  "gradient-wave-text": { props: { children: "渐变波浪" } },
  "rich-button": { props: { children: "华丽按钮" } },
  "shimmer-text": { props: { children: "微光扫过" } },
  "special-text": { props: { children: "特效文字" } },
  "liquid-glass-card": { props: {} },
  "electro-border": { props: { children: "电流边框" } },
  "3d-beam-circle": { props: {} },
  "animated-bubble-particles": { props: {} },
  "magic-card": { props: { title: "魔法卡片" } },
  "glowing-cards": { props: { children: "发光卡片" } },
  "plasma-globe": { props: {} },
  "holographic-wave": { props: {} },
  "wavy-ripple-background": { props: {} },
  "liquid-fluid": { props: {} },
  "aurora-shader": { props: {} },
  "3d-glass-coin-carousel": { props: {} },

  // ── ui/ 基础组件 ──
  "ui-3d-pin": { child: "box" },
  "ui-accordion": { child: "box" },
  "ui-alert": { child: "text" },
  "ui-animated-beam": { child: "box" },
  "ui-animated-circular-progress-bar": { child: "box" },
  "ui-animated-gradient-text": { child: "box" },
  "ui-animated-list": { child: "box" },
  "ui-animated-shiny-text": { child: "box" },
  "ui-animated-testimonials": { child: "box" },
  "ui-aurora-text": { child: "box" },
  "ui-avatar-circles": { child: "box" },
  "ui-avatar": { child: "box" },
  "ui-background-beams": { child: "box" },
  "ui-badge": { child: "box" },
  "ui-bell": { child: "box" },
  "ui-bento-grid": { child: "box" },
  "ui-bg-animate-button": { child: "box" },
  "ui-blur-fade": { child: "box" },
  "ui-blur-in-text": { child: "box" },
  "ui-border-beam": { child: "box" },
  "ui-border-trail": { child: "box" },
  "ui-breadcrumb": { child: "box" },
  "ui-button": { child: "box" },
  "ui-calendar": { child: "box" },
  "ui-card": { child: "box" },
  "ui-chart": { child: "box" },
  "ui-checkbox": { child: "text" },
  "ui-code-comparison": { child: "box" },
  "ui-collapsible": { child: "box" },
  "ui-combobox": { props: { placeholder: "选择一项" } },
  "ui-command": { child: "box" },
  "ui-cosmic-button": { child: "box" },
  "ui-date-picker": { child: "box" },
  "ui-dialog": { props: { open: true } },
  "ui-direction-aware-tabs": { child: "box" },
  "ui-dock": { child: "box" },
  "ui-dot-pattern": { child: "box" },
  "ui-drawer": { props: { open: true } },
  "ui-dropdown-menu": { child: "text" },
  "ui-dynamic-island": { child: "box" },
  "ui-empty": { child: "text" },
  "ui-fade-text": { child: "box" },
  "ui-family-button": { child: "box" },
  "ui-field": { child: "text" },
  "ui-file-tree": { child: "box" },
  "ui-flickering-grid": { child: "box" },
  "ui-flip-words": { child: "box" },
  "ui-floating-panel": { child: "text" },
  "ui-gradual-spacing-text": { child: "box" },
  "ui-heart": { child: "box" },
  "ui-highlighter": { child: "box" },
  "ui-hover-border-gradient": { child: "box" },
  "ui-hover-card": { child: "text" },
  "ui-hyper-text": { child: "box" },
  "ui-image-comparison": { child: "box" },
  "ui-infinite-moving-cards": { child: "box" },
  "ui-infinite-slider": { child: "box" },
  "ui-input-group": { child: "text" },
  "ui-input-otp": { props: { maxLength: 6 } },
  "ui-input": { props: { placeholder: "输入内容" } },
  "ui-interactive-hover-button": { child: "box" },
  "ui-kbd": { child: "text" },
  "ui-label": { child: "text" },
  "ui-lamp": { child: "box" },
  "ui-letter-pull-up-text": { child: "box" },
  "ui-live-button": { child: "box" },
  "ui-logo-timeline": { child: "box" },
  "ui-magic-card": { child: "box" },
  "ui-magnetic": { child: "box" },
  "ui-marquee": { child: "box" },
  "ui-metal-button": { child: "box" },
  "ui-meteors": { child: "box" },
  "ui-minimal-card": { child: "box" },
  "ui-morphing-dialog": { props: { open: true } },
  "ui-morphing-text": { child: "box" },
  "ui-moving-border": { child: "box" },
  "ui-multi-step-loader": { child: "box" },
  "ui-navigation-menu": { child: "box" },
  "ui-neon-gradient-card": { child: "box" },
  "ui-number-flow": { props: { value: 1284 } },
  "ui-number-ticker": { props: { value: 1284 } },
  "ui-orbiting-circles": { child: "box" },
  "ui-pagination": { child: "box" },
  "ui-popover": { child: "text" },
  "ui-pulsating-button": { child: "box" },
  "ui-questionnaire": { child: "box" },
  "ui-radio-group": { child: "text" },
  "ui-rainbow-button": { child: "box" },
  "ui-retro-grid": { child: "box" },
  "ui-ripple-button": { child: "box" },
  "ui-safari": { child: "box" },
  "ui-scroll-area": { child: "box" },
  "ui-scroll-progress": { child: "box" },
  "ui-search": { props: { placeholder: "搜索" } },
  "ui-select": { child: "text" },
  "ui-separator": { child: "text" },
  "ui-sheet": { props: { open: true } },
  "ui-shift-card": { child: "box" },
  "ui-shimmer-button": { child: "box" },
  "ui-shine-border": { child: "box" },
  "ui-shiny-button": { child: "box" },
  "ui-skeleton": { child: "box" },
  "ui-slider": { props: { defaultValue: [40, 70] } },
  "ui-sliding-number": { props: { value: 1284 } },
  "ui-sonner": { child: "text" },
  "ui-sparkles-text": { child: "box" },
  "ui-sparkles": { child: "box" },
  "ui-spinner": { child: "box" },
  "ui-spinning-text": { child: "box" },
  "ui-spotlight": { child: "box" },
  "ui-switch": { child: "text" },
  "ui-table": { child: "box" },
  "ui-tabs": { child: "box" },
  "ui-terminal": { child: "box" },
  "ui-text-animate": { child: "box" },
  "ui-text-effect": { child: "box" },
  "ui-text-generate-effect": { child: "box" },
  "ui-text-loop": { child: "box" },
  "ui-text-shimmer": { child: "box" },
  "ui-textarea": { props: { placeholder: "多行文本" } },
  "ui-texture-button": { child: "box" },
  "ui-timeline": { child: "box" },
  "ui-timer": { child: "box" },
  "ui-toggle-group": { child: "text" },
  "ui-toggle": { child: "text" },
  "ui-toolbar-expandable": { child: "box" },
  "ui-tooltip": { child: "text" },
  "ui-typing-animation": { child: "box" },
  "ui-warp-background": { child: "box" },
  "ui-wavy-text": { child: "box" },
  "ui-wobble-card": { child: "box" },
  "ui-word-rotate": { child: "box" },
  "cosmic-dust": { props: { particleCount: 560, particleSize: 2.2, speedMultiplier: 1.5 } },
  "text-particle-animation": { props: { children: "粒子化文字" } },
  "orbit-card": { props: { children: "轨道卡片" } },
  "ascii-wave": { props: {} },
  "nebula-flow": { props: {} },
  "shader-card": { props: { children: "着色器卡片" } },
  "animated-particles": { props: {} },
  "cosmic-singularity": { props: {} },
  "fluid-chrome": { props: {} },
  "ether-waves": { props: {} },
  "liquid-glass-chart": { props: {} },
  "base-widget": { props: { children: "玻璃容器" } },
  "area-chart-widget": { props: { data: [{ label: "1月", value: 820 }, { label: "2月", value: 940 }, { label: "3月", value: 760 }, { label: "4月", value: 1120 }, { label: "5月", value: 1340 }] } },
  "glass-gauge": { props: { value: 72, size: "lg" } },
  // ── 新补的 14 个组件 ──
  "context-menu": { props: { items: [
    { heading: "文件操作" },
    { label: "重命名", shortcut: "F2" },
    { label: "复制", shortcut: "⌘C" },
    { separator: true },
    { label: "移动到回收站", danger: true },
  ], children: "在这里点右键" } },
  "menubar": { props: { menus: [
    { label: "文件", items: [{ label: "新建", shortcut: "⌘N" }, { label: "打开", shortcut: "⌘O" }, { separator: true }, { label: "保存", shortcut: "⌘S" }] },
    { label: "编辑", items: [{ label: "撤销", shortcut: "⌘Z" }, { label: "重做", shortcut: "⇧⌘Z" }, { separator: true }, { label: "查找", shortcut: "⌘F" }] },
    { label: "视图", items: [{ label: "放大", shortcut: "⌘+" }, { label: "缩小", shortcut: "⌘-" }] },
  ] } },
  "time-picker": { props: { value: "09:30" } },
  "result": { props: { status: "success" } },
  "exception": { props: { code: "404" } },
  "descriptions": { props: { column: 2, items: [
    { label: "订单号", value: "SO-20241207-8842" },
    { label: "下单时间", value: "2024-12-07 14:32" },
    { label: "客户", value: "上海某某科技有限公司" },
    { label: "金额", value: "¥182,400" },
    { label: "状态", value: "已发货" },
    { label: "物流单号", value: "SF1234567890" },
  ] } },
  "notice-bar": { props: { text: "系统将于本周六凌晨 2:00-4:00 进行维护，期间服务不可用。", tone: "warning" } },
  "notify": { props: { item: { id: "n1", kind: "success", title: "导出完成", description: "12,840 条数据已生成 Excel，去下载查看。", duration: 5000 } } },
  "watermark": { props: { text: "内部资料 · 请勿外传", opacity: 0.14, children: "水印下的内容区域" } },
  "back-top": { props: { demoAlwaysVisible: true } },
  "sidebar-nav": { props: { activeId: "inbox", groups: [
    { title: "收件箱", items: [{ id: "inbox", label: "全部邮件", badge: "128" }, { id: "starred", label: "已加星" }, { id: "drafts", label: "草稿箱", badge: "6" }] },
    { title: "标签", items: [{ id: "work", label: "工作" }, { id: "personal", label: "私人" }] },
  ] } },
  "image-cropper": { props: { src: "/ph/photo-1.svg", aspect: 16 / 9, height: 200 } },
  "rich-text-editor": { props: { minHeight: 140 } },
  "code-editor": { props: { language: "typescript", height: 180, value: "const greeting = \"你好\";\nfunction shout(s: string) {\n  return s.toUpperCase();\n}\nexport default shout(greeting);" } },
  // ── 第二批补的 12 个 ──
  "cascader": { props: { value: ["zhejiang", "hangzhou"], options: [
    { value: "zhejiang", label: "浙江省", children: [
      { value: "hangzhou", label: "杭州市", children: [
        { value: "xihu", label: "西湖区" }, { value: "binjiang", label: "滨江区" }, { value: "yuhang", label: "余杭区" },
      ] },
      { value: "ningbo", label: "宁波市", children: [{ value: "haishu", label: "海曙区" }, { value: "yinzhou", label: "鄞州区" }] },
    ] },
    { value: "jiangsu", label: "江苏省", children: [
      { value: "nanjing", label: "南京市", children: [{ value: "xuanwu", label: "玄武区" }] },
      { value: "suzhou", label: "苏州市", children: [{ value: "gusu", label: "姑苏区" }] },
    ] },
  ] } },
  "tree-select": { props: { data: [
    { value: "tech", label: "技术部", children: [
      { value: "fe", label: "前端组", children: [{ value: "fe-1", label: "基础架构" }, { value: "fe-2", label: "业务开发" }] },
      { value: "be", label: "后端组" },
      { value: "qa", label: "测试组" },
    ] },
    { value: "product", label: "产品部", children: [{ value: "pm", label: "产品经理" }, { value: "design", label: "设计" }] },
    { value: "ops", label: "运营部" },
  ], value: ["fe-1"] } },
  "input-number": { props: { value: 12, min: 0, max: 99, step: 2, suffix: "个" } },
  "tag-input": { props: { value: ["React", "Tailwind", "Vite"] } },
  "color-picker": { props: { value: "#3b82f6" } },
  "form-validate": { props: { fields: [
    { name: "name", label: "用户名", required: true, placeholder: "2-20 个字符", validate: null },
    { name: "email", label: "邮箱", required: true, type: "email", placeholder: "you@example.com" },
    { name: "phone", label: "手机号", type: "tel", placeholder: "可选" },
  ] } },
  "steps": { props: { current: 1, steps: [
    { title: "填写信息", description: "基础资料" },
    { title: "验证身份", description: "上传证件" },
    { title: "完成审核", description: "等待通过" },
    { title: "开始使用", description: "" },
  ] } },
  "data-table-pro": { props: { rowKey: "id", selectable: true, searchableKeys: ["name", "dept"], columns: [
    { key: "name", title: "姓名", sortable: true, editable: true },
    { key: "dept", title: "部门", sortable: true },
    { key: "score", title: "绩效", sortable: true, align: "right", editable: true },
    { key: "status", title: "状态", align: "center" },
  ], data: [
    { id: "1", name: "张伟", dept: "技术部", score: 92, status: "在职" },
    { id: "2", name: "李娜", dept: "产品部", score: 88, status: "在职" },
    { id: "3", name: "王强", dept: "技术部", score: 79, status: "试用" },
    { id: "4", name: "赵敏", dept: "运营部", score: 95, status: "在职" },
    { id: "5", name: "陈静", dept: "设计部", score: 86, status: "在职" },
  ] } },
  "multi-select": { props: { value: ["react"], options: [
    { value: "react", label: "React", group: "框架" },
    { value: "vue", label: "Vue", group: "框架" },
    { value: "svelte", label: "Svelte", group: "框架" },
    { value: "vite", label: "Vite", group: "工具" },
    { value: "webpack", label: "Webpack", group: "工具" },
    { value: "rollup", label: "Rollup", group: "工具" },
    { value: "tailwind", label: "Tailwind", group: "样式" },
    { value: "css", label: "原生 CSS", group: "样式" },
  ] } },
  "qr-code-gen": { props: { value: "https://gitee.com/wangtong--1/ui--web", size: 140, level: "M" } },
  "anchor": { props: { items: [
    { id: "sec-1", label: "快速开始" },
    { id: "sec-2", label: "组件列表", children: [{ id: "sec-2-1", label: "基础组件" }, { id: "sec-2-2", label: "业务组件" }] },
    { id: "sec-3", label: "常见问题" },
  ] } },
  "popconfirm": { props: { title: "确定要删除这条记录？", description: "删除后无法恢复。", danger: true, confirmText: "删除", children: "删除记录" } },
  // ── 最后补的 4 个 ──
  "transfer": { props: { targetKeys: ["a", "c"], titles: ["待选权限", "已授权限"], dataSource: [
    { key: "a", label: "查看报表" }, { key: "b", label: "导出数据" }, { key: "c", label: "编辑内容" },
    { key: "d", label: "删除记录" }, { key: "e", label: "管理用户" }, { key: "f", label: "系统设置" },
    { key: "g", label: "查看日志" }, { key: "h", label: "配置告警" },
  ] } },
  "barcode": { props: { value: "SO-2024-8842", width: 220, height: 54 } },
  "avatar-crop": { props: { src: "/ph/photo-2.svg", size: 256, previewSize: 180 } },
  "editable": { props: { value: "点击我编辑", placeholder: "未填写" } },
}
