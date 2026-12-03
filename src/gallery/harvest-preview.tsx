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
}
