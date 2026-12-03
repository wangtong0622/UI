/**
 * 组件源码加载 + 复制用的片段生成。
 *
 * 两条来源：
 * - harvest 组件：路径来自目录（@/components/xxx）
 * - 手写页里的组件：按「组件名」反查（from "@/components/ui/shiny-button" 里的 ShinyButton）
 */
import type { HarvestItem } from "@/gallery/harvest-catalog"
import { harvestPreview } from "@/gallery/harvest-preview"

/** 组件源码。用 Vite 的 ?raw 按需加载，不进主包。 */
const rawModules = import.meta.glob("../components/**/*.tsx", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>

/** 每个组件文件导出的名字，用来按组件名反查文件 */
const modules = import.meta.glob("../components/**/*.tsx") as Record<string, () => Promise<unknown>>

function toKey(path: string) {
  // "@/components/harvest/x" -> "../components/harvest/x.tsx"
  return `${path.replace(/^@\//, "../")}.tsx`
}

/** 「组件名 → 源码路径」映射，构建时算一次 */
const nameToPath = new Map<string, string>()

for (const [key, loader] of Object.entries(modules)) {
  // 路径就是 /src/components/ui/shiny-button.tsx 这种，导出名要读源码才知道，
  // 但读源码是异步的。这里用「文件名 = 组件名」的约定先建一层，
  // 精确的导出名在 getSourceByName 里按需纠正。
  const base = key.split("/").pop()!.replace(/\.tsx$/, "")
  if (base === "index") continue
  // shiny-button -> shiny-button / ShinyButton 都记一份
  nameToPath.set(base, key)
  const pascal = base
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("")
  nameToPath.set(pascal, key)
  // 有些组件本身就是 Pascal 命名的文件
  nameToPath.set(base.charAt(0).toUpperCase() + base.slice(1), key)
  void loader
}

export async function getSource(path: string): Promise<string> {
  const loader = rawModules[toKey(path)]
  if (!loader) return ""
  return loader()
}

/** 按组件名找源码路径（手写页的卡片用） */
export function pathOfName(name: string): string | undefined {
  const key = nameToPath.get(name)
  if (!key) return undefined
  return "@/" + key.replace(/^\.\.\//, "").replace(/\.tsx$/, "")
}

/** 按组件名取源码 */
export async function getSourceByName(name: string): Promise<string> {
  const key = nameToPath.get(name)
  if (!key) return ""
  const loader = rawModules[key]
  return loader ? loader() : ""
}

/** 从源码里找出默认导出的组件名 */
export function componentName(source: string, fallback: string) {
  const patterns = [
    /export\s+default\s+function\s+([A-Za-z_$][\w$]*)/,
    /export\s+default\s+class\s+([A-Za-z_$][\w$]*)/,
    /export\s+default\s+([A-Za-z_$][\w$]*)\s*[;]/,
    /export\s+default\s+([A-Za-z_$][\w$]*)\s*$/m,
    /export\s+default\s+([A-Za-z_$][\w$]*)\s*[,}]/,
    /const\s+([A-Za-z_$][\w$]*)\s*=[\s\S]{0,4000}?export\s+default\s+\1/,
    /function\s+([A-Za-z_$][\w$]*)[\s\S]{0,2000}?export\s+default\s+\1/,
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

/** 生成可以直接贴进项目里用的用法片段 */
export function usageFor(name: string, path: string, props: Record<string, unknown> = {}): string {
  const lines = Object.entries(props)
    .map(([key, value]) => {
      const v = jsxValue(value)
      return v === null ? null : `  ${key}={${v}}`
    })
    .filter((line): line is string => line !== null)

  const attrs = lines.length ? `\n${lines.join("\n")}` : ""
  return `import ${name} from "${path}";

export function Example() {
  return (
    <${name}${attrs} />
  );
}
`
}

/**
 * 生成可以直接贴进项目里用的代码片段。
 * 只带上可以在组件里直接写的普通属性，React 元素这类不写进去。
 */
export function usageSnippet(item: HarvestItem, name: string): string {
  const raw = harvestPreview[item.id]?.props
  const props = typeof raw === "function" ? raw(true) : (raw ?? {})
  return usageFor(name, item.path, props)
}

export function sourceSnippet(item: HarvestItem, source: string): string {
  return `// ${item.path}\n${source.trim()}\n`
}
