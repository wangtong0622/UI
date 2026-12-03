import type { HarvestItem } from "@/gallery/harvest-catalog"
import { harvestPreview } from "@/gallery/harvest-preview"

/**
 * 组件源码。用 Vite 的 ?raw 按需加载，不进主包。
 */
const rawModules = import.meta.glob("../components/**/*.tsx", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>

function rawKey(path: string) {
  // "@/components/harvest/x" -> "../components/harvest/x.tsx"
  return `${path.replace(/^@\//, "../")}.tsx`
}

export async function getSource(path: string): Promise<string> {
  const loader = rawModules[rawKey(path)]
  if (!loader) return ""
  return loader()
}

/** 从源码里找出默认导出的组件名 */
export function componentName(source: string, fallback: string) {
  const patterns = [
    /export\s+default\s+function\s+([A-Za-z_$][\w$]*)/,
    /export\s+default\s+class\s+([A-Za-z_$][\w$]*)/,
    /export\s+default\s+([A-Za-z_$][\w$]*)\s*[;]/,
    /export\s+default\s+([A-Za-z_$][\w$]*)\s*$/m,
    /const\s+([A-Za-z_$][\w$]*)\s*=[\s\S]{0,4000}?export\s+default\s+\1/,
  ]
  for (const re of patterns) {
    const m = source.match(re)
    if (m) return m[1]
  }
  return fallback
}

function jsxValue(value: unknown): string | null {
  if (typeof value === "string") return JSON.stringify(value)
  if (typeof value === "number" || typeof value === "boolean") return String(value)
  return null
}

/**
 * 生成可以直接贴进项目里用的代码片段。
 * 只带上可以在组件里直接写的普通属性，React 元素这类不写进去。
 */
export function usageSnippet(item: HarvestItem, name: string): string {
  const raw = harvestPreview[item.id]?.props
  const props = typeof raw === "function" ? raw(true) : (raw ?? {})
  const lines = Object.entries(props)
    .map(([key, value]) => {
      const v = jsxValue(value)
      return v === null ? null : `  ${key}={${v}}`
    })
    .filter((line): line is string => line !== null)

  const attrs = lines.length ? `\n${lines.join("\n")}` : ""
  return `import ${name} from "${item.path}";

export function Example() {
  return (
    <${name}${attrs} />
  );
}
`
}

export function sourceSnippet(item: HarvestItem, source: string): string {
  return `// ${item.path}
${source.trim()}
`
}
