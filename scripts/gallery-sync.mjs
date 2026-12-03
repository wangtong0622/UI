#!/usr/bin/env node
/**
 * 组件目录生成 + 校验。
 *
 * 组件文件头部写：
 *   /**
 *    * @gallery button        ← 必填，13 类之一
 *    * @label 闪光按钮         ← 必填，全站唯一
 *    * @source 补间            ← 必填，来源库
 *    * @demo {"label":"好"}    ← 可选，演示 props（JSON）
 *    *\/
 *
 * 用法：
 *   node scripts/gallery-sync.mjs          重新生成目录
 *   node scripts/gallery-sync.mjs --check  只校验（build 前跑）
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const COMPONENTS = path.join(ROOT, "src/components")
const GALLERY = path.join(ROOT, "src/gallery")
const CHECK = process.argv.includes("--check")

const KINDS = ["button", "form", "text", "card", "overlay", "nav", "data", "bg", "fx", "cursor", "loader", "media", "scroll"]

const errors = []
const warnings = []

// ── 1. 扫描组件，解析 front-matter ─────────────────────
function walk(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (entry.name.endsWith(".tsx")) out.push(full)
  }
  return out
}

const registered = []
const unregistered = []

for (const file of walk(COMPONENTS)) {
  const text = fs.readFileSync(file, "utf8")
  const rel = path.relative(path.join(ROOT, "src"), file).replace(/\\/g, "/")
  const head = text.slice(0, 2000)
  const galleryM = head.match(/@gallery\s+(\S+)/)
  const labelM = head.match(/@label\s+(.+)/)
  const sourceM = head.match(/@source\s+(.+)/)
  const demoM = head.match(/@demo\s+(\{.*\})/)
  const idM = head.match(/@id\s+(\S+)/)

  if (!galleryM && !labelM) {
    unregistered.push(rel)
    continue
  }
  const base = path.basename(file, ".tsx")
  const id = idM?.[1] ?? (base === "index" ? path.basename(path.dirname(file)) : base)

  const entry = { id, file: rel, kind: galleryM?.[1], label: labelM?.[1]?.trim(), source: sourceM?.[1]?.trim(), demo: demoM?.[1] }

  if (!entry.kind) errors.push(`${rel}: 缺 @gallery`)
  else if (!KINDS.includes(entry.kind)) errors.push(`${rel}: @gallery "${entry.kind}" 不存在（可选：${KINDS.join("/")}）`)
  if (!entry.label) errors.push(`${rel}: 缺 @label`)
  if (!entry.source) errors.push(`${rel}: 缺 @source`)
  if (entry.demo) {
    try {
      JSON.parse(entry.demo)
    } catch {
      errors.push(`${rel}: @demo 不是合法 JSON`)
    }
  }
  if (!/export\s+(default|\{\s*default\s*\})/.test(text)) errors.push(`${rel}: 没有 default 导出，预览不了`)

  registered.push(entry)
}

// ── 2. 唯一性 ──────────────────────────────────────────
const byId = new Map()
for (const e of registered) {
  if (byId.has(e.id)) errors.push(`id 重复 "${e.id}"：${byId.get(e.id).file} 和 ${e.file}`)
  byId.set(e.id, e)
}
const byLabel = new Map()
for (const e of registered) {
  if (!e.label) continue
  if (byLabel.has(e.label)) errors.push(`@label 重复 "${e.label}"：${byLabel.get(e.label).file} 和 ${e.file}`)
  byLabel.set(e.label, e)
}

// ── 3. 预览配置里的 id 必须存在 ─────────────────────────
const previewFile = path.join(GALLERY, "harvest-preview.tsx")
if (fs.existsSync(previewFile)) {
  const pt = fs.readFileSync(previewFile, "utf8")
  for (const m of pt.matchAll(/^ {2}"([^"]+)":/gm)) {
    if (!byId.has(m[1])) errors.push(`harvest-preview.tsx 引用了不存在的 id "${m[1]}"`)
  }
}

// ── 4. 生成目录文件 ────────────────────────────────────
const sorted = [...registered].sort((a, b) => a.id.localeCompare(b.id))

const catalog = `// 此文件由 scripts/gallery-sync.mjs 生成，不要手改。
// 加组件：在组件文件头写 @gallery/@label/@source，然后跑 pnpm gallery:sync
export type HarvestItem = {
  id: string
  label: string
  source: string
  /** 源码所在路径，复制代码时用 */
  path: string
  load: () => Promise<{ default: unknown }>
}

export const harvestExamined = ${registered.length + unregistered.length}
export const harvestKept = ${registered.length}

export const harvest: HarvestItem[] = [
${sorted
  .map(
    (e) =>
      `  { id: "${e.id}", label: ${JSON.stringify(e.label ?? e.id)}, source: ${JSON.stringify(e.source ?? "")}, load: () => import("@/${e.file.replace(/\.tsx$/, "")}"), path: "@/${e.file.replace(/\.tsx$/, "")}" },`,
  )
  .join("\n")}
]
`

const kinds = `// 此文件由 scripts/gallery-sync.mjs 生成，不要手改。
export type HarvestKind =
${KINDS.map((k) => `  | "${k}"`).join("\n")}

export const harvestKind: Record<string, HarvestKind> = {
${sorted.map((e) => `  "${e.id}": "${e.kind}",`).join("\n")}
}
`

const catalogPath = path.join(GALLERY, "harvest-catalog.ts")
const kindsPath = path.join(GALLERY, "harvest-kinds.ts")

if (CHECK) {
  const stale =
    !fs.existsSync(catalogPath) ||
    fs.readFileSync(catalogPath, "utf8") !== catalog ||
    !fs.existsSync(kindsPath) ||
    fs.readFileSync(kindsPath, "utf8") !== kinds
  if (stale) errors.push("目录文件过期：跑 pnpm gallery:sync 重新生成")
} else {
  fs.writeFileSync(catalogPath, catalog)
  fs.writeFileSync(kindsPath, kinds)
}

// ── 5. 报告 ────────────────────────────────────────────
console.log(`已登记 ${registered.length} 个组件，未登记 ${unregistered.length} 个`)
if (unregistered.length) {
  console.log("\n未登记（要写 @gallery/@label/@source 才会进目录）：")
  for (const f of unregistered.slice(0, 20)) console.log("  " + f)
  if (unregistered.length > 20) console.log(`  … 还有 ${unregistered.length - 20} 个`)
}
if (warnings.length) {
  console.log("\n警告：")
  for (const w of warnings) console.log("  " + w)
}
if (errors.length) {
  console.error("\n错误：")
  for (const e of errors) console.error("  " + e)
  process.exit(1)
}
console.log(CHECK ? "\n校验通过" : "\n目录已生成")
