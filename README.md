# 组件陈列 · UI 组件库

中文 UI 组件画廊。Vite + React 19 + Tailwind CSS 4 + shadcn 构建，**754 个组件**分 35 个页面陈列，每张卡都能直接看效果、复制用法、复制源码。

```bash
git clone https://gitee.com/wangtong--1/ui--web.git
cd ui--web
npm install
npm run dev
```

---

## 内容规模

**35 个页面 · 754 个登记组件 · 1,870+ 个可交互条目**

| 分组 | 页面 | 条目 |
|---|---|---|
| **控件** | 按钮 / 表单 / 卡片 / 浮层与导航 | 97 / 74 / 95 / 53 |
| **数据** | 图表 / 数据展示 / 大屏可视化 / KPI 卡片 / 数据艺术 / 界面零件 | 184 / 101 / 24 / 36 / 5 / 75 |
| **登录** | 登录 / 登录三方向 | 38 / 11 |
| **动效** | 文字 / 特效 / 光标 / 加载 / 滚动 | 149 / 62 / 15 / 10 / 14 |
| **外观** | 背景光效 / 媒体 / 3D / 3D 图表 / 混沌吸引子 / Shader 实验 / 图标 | 204 / 16 / 8 / 8 / 6 / 8 / 291 |
| **设计** | 配色方案 / 选型指南 / 动效规范 / 设计规范 / 品牌参考 / 品牌指南 | 9 / 14 / 8 / 13 / 20 / 8 |
| **计算美学** | GPU 画布 / 代码艺术 / 实验美学 | 9 / 8 / 18 |

### 组件按用途分布

| 类别 | 数量 | 类别 | 数量 |
|---|---|---|---|
| 背景光效 bg | 184 | 特效 fx | 40 |
| 文字 text | 114 | 浮层 overlay | 37 |
| 卡片 card | 81 | 导航 nav | 16 |
| 表单 form | 61 | 媒体 media | 15 |
| 数据 data | 48 | 光标 cursor | 15 |
| 按钮 button | 47 | 滚动 scroll | 14 |
| | | 加载 loader | 10 |

### 来源

| 来源 | 数量 | 来源 | 数量 |
|---|---|---|---|
| shadcn/ui | 132 | 群落 | 35 |
| 微光 Magic UI | 105 | Kokonut UI | 32 |
| Motiq | 73 | 顺滑 SmoothUI | 31 |
| 动效 Motion Primitives | 63 | 聚光 Aceternity | 23 |
| Dither Kit | 30 | goldenchart | 24 |
| Spell UI | 7 | Lightswind | 20 |
| Ein UI | 3 | Liquid Glass | 1 |
| React Bits | 58 | 本地手写 | 17 |
| 椰壳 Kokonut | 37 | 其他（Fancy / Eldora / Kibo / Animate UI / Lightswind / Spell UI / Novel / Liquid Glass） | 剩余 |

---

## 三个板块

### 1. 组件陈列

734 个组件按用途分 13 类。其中 **162 个是 shadcn 基础组件**（`components/ui/`），最近补了：级联选择、树选择、数字输入、标签输入、颜色选择、表单验证、分步表单、高级表格（排序+筛选+行内编辑+多选）、多选下拉、二维码、条码（Code128 真编码）、头像裁剪、行内编辑、锚点、气泡确认、穿梭框。

原有 shadcn 基础组件：

> 手风琴、提示、头像、徽章、面包屑、按钮、日历、卡片、轮播、图表、勾选框、折叠、组合框、命令面板、数据表、日期选择、对话框、抽屉、下拉菜单、空状态、表单字段、文件树、悬浮卡、输入框/组/验证码、键帽、标签、菜单栏、导航菜单、数字流动、分页、气泡、进度、问卷、单选组、可调面板、滚动区、选择器、分隔线、侧边栏、骨架屏、滑杆、加载器、开关、标签页、文本域、吐司、切换、工具栏、工具提示……

### 2. 设计知识（6 页 · 72 卡）

七轮调研的结构化结果：

- **配色方案** — 6 套现成配色 + 5 套中性色阶（Cool Slate / True Neutral / Warm Stone / Sage / Lilac）+ 16 个强调色 + 5 种情绪配色
- **选型指南** — 10 个行业栈 + 3 个行业反模式 + 5 条通用误区
- **动效规范** — 3 种性格按压配方 + hover 状态 + 时长五档 + 5 个缓动 token + 环境动效 + 16 种微交互
- **设计规范** — 五档字号 + 七级圆角 + 四层 token + 按钮契约 + 登录几何 + 20 个 slop 信号
- **品牌参考** — 20 个真实品牌（Claude / OpenAI / Vercel / Stripe / Linear / Apple / Spotify / BMW…）
- **品牌指南** — Logo 变体网格 + 色彩四通道 + 对比度矩阵 + Itten 七对比 + Delight 微交互

### 3. 计算美学（3 页 · 35 卡）

- **GPU 画布** — WebGPU 无限画布、Agent 视图 JSON、6 种着色器效果
- **代码艺术** — Dwitter 140 字符美学、Nima 1-bit 抖动管线
- **实验美学** — Retromorphism 仪器美学（17 条规则）、Cathode 终端美学、Neobrutalism、空间 OS、生成式 UI、科幻 HUD、phoria2 业务 3D、d3→3D 映射

---

## 图表（184 张，10 个分区）

7 个图表页合并成 1 个，顶部有分区快跳；来源筛选默认折叠（143 个来源收进 +N）。

| 分区 | 数量 | 特点 |
|---|---|---|
| shadcn 图表词典 | 20 | 20 种图表类型的基础画法 |
| 可缩放下钻 | 16 | 能拖动、能点击下钻 |
| 图表引擎对照 | 20 | Nivo / Unovis / Chart.js / AntV / Plot |
| **深色霓虹** | **16** | 深底 + 单一霓虹色 + 发光，7 套配色 |
| 现代极简 | 18 | Recharts，克制配色 |
| 玻璃拟态 | 15 | 半透明 + 背景模糊 |
| 1-bit 抖动 | 30 | Bayer 点阵填充 |
| 手绘 | 24 | 28 种皮肤（黑板/水彩/蓝图/CRT…） |
| 发光粒子 | 24 | canvas 手写，流光/粒子/3D |
| 实验性 | 8 | 数据瀑布、关系星云、弦图 |

**深色霓虹**有 7 套配色（紫粉 / 墨绿 / 炭橙 / 深蓝 / 青紫 / 金黑 / 血橙），三种动效：呼吸、流光、扫描。

---

## 大屏与 KPI

| 页面 | 数量 | 说明 |
|---|---|---|
| **大屏可视化** | 24 | 12 个浅色 + 12 个深色（头部/Bento/日志流/热力/拓扑/告警/时间轴/整屏） |
| **KPI 卡片** | 36 | 24 个安静极简 + 12 个深色霓虹（大数字/渐变字/光环/扫描线/Bento） |

深色版对比度 std 0.32-0.40，比浅色版高 3-4 倍。

---

## 实时图形（58 个场景，全部手写计算）

### 混沌吸引子（6 个，GPU 粒子云）

每个粒子在顶点着色器里独立做 **40 步 Euler 积分**，3 万粒子并行。不是预烘焙动画，是实时解微分方程。

| 系统 | 特点 |
|---|---|
| 洛伦兹 Lorenz | 经典蝴蝶，对流模型的解 |
| 托马斯 Thomas | 环面吸引子，丝带状流动 |
| 相泽 Aizawa | 球壳 + 中心喷流 |
| 哈尔沃森 Halvorsen | 三轴对称，旋转花环 |

另有高密度粒子云（洛伦兹 9 万粒子）和稀疏长曝光（相泽 1.2 万粒子大点）。

### 玻璃与光效（12 个，WebGL / SVG 滤镜）

| 组件 | 技术 |
|---|---|
| 液态玻璃卡 | canvas 生成位移贴图 + SVG `feDisplacementMap` 真实折射 |
| 极光着色器 | ogl + fbm 噪声，截图 20,904 色 |
| 等离子球 | ogl fragment shader 实时等离子体 |
| 3D 玻璃硬币 | ogl 3D 硬币环形排列 |
| 液体流体 | gsap + ogl 流体模拟 |
| 全息波纹 / 波浪涟漪 | ogl 干涉波纹 |
| 电流边框 | 沿边框流动的电弧，零依赖 |
| 3D 光束圆环 | 多层轨道光束 |
| 气泡粒子 | canvas 粒子气泡 |
| 魔法卡片 / 发光卡片 | 鼠标聚光联动 |

### Shader 实验（8 个，手写 GLSL）

| 名称 | 技术内核 |
|---|---|
| 体积光束 | Beer-Lambert 衰减 + Henyey-Greenstein 相位函数 |
| 星舰曲速 | `exp(sin())` 42 步累积，向心拉伸隧道 |
| 1-bit 抖动 | 标准 8×8 Bayer 有序抖动 |
| SDF 梦想景 | Julia 集合折叠 32 步递归 |
| 等离子网格 | 四波叠加 + 交点发光 |
| 流体涡旋 | 三层颜料域扭曲 |
| 放射性圆环 | 7 环极角门控 |
| 频谱波形 | 8 条堆叠谐波 |

### 3D（8 个，Three.js + R3F）

旋转立方体 / 环形结 / 3D 文字面板 / 粒子星球 / 3D 数据柱状图 / 3D 曲面 / 3D 地球 / 产品展示台

### 3D 图表（8 个，Three.js 几何体）

| 图表 | 构建方式 |
|---|---|
| 3D 散点云 | 2600 点三簇分布，顶点色渐变 |
| 3D 柱阵 | 5×4 boxGeometry 矩阵 |
| 3D 漏斗 | 4 层 6 棱台 cylinderGeometry |
| 3D 环形图 | torusGeometry 分段 + 间隙 |
| 3D 网络图 | 42 节点 + 最近邻连线 |
| 3D 堆叠柱 | 9 组 × 3 层堆叠 |
| 3D 热力曲面 | 30×30 顶点 + 高度着色 |
| 3D 雷达图 | 6 轴多边形 shapeGeometry |

### 数据艺术（5 个，canvas 2D）

力导向星云（110 节点力模拟）/ 流场粒子（900 粒子正弦流场）/ 数据地形（44×26 等距投影）/ 环形频谱（72 柱极坐标）/ 数据瀑布（60 层滚动）

### KPI 卡片（15 种视觉语言）

Sparkline / 玻璃拟态 / 环形进度 / RAG 状态 / 目标达成 / 迷你柱状 / 对比 / 多指标 / 超大数字 / 渐变强调 / 图标紧凑 / 实时跳动 / 热度色阶 / 双环 / 大屏霓虹

全部纯 SVG/CSS，零依赖。

### 大屏可视化（12 个）

KPI 指标卡 / 环形仪表 / 数字翻牌 / 实时日志流 / 排行榜 / 热力日历 / 趋势折线 / 面积趋势 / 柱状对比 / 雷达图 / 构成条 / 综合看板

### 图标（291 个 Tabler）

12 个分组，5 档尺寸（16/20/24/32/48），点击复制组件名。

---

## 每张卡片

- **浅色底 / 深色底**切换（颜色写死的组件自动左右并排显示两种）
- **复制用法** — 生成带 props 的 import 片段
- **复制源码** — 带文件路径的完整源码
- **复制链接** — 形如 `#button/彩虹边`，别人点开直接定位
- **全屏** — 大面积看细节，`Esc` 退出

---

## 可用性

| 能力 | 说明 |
|---|---|
| **移动端** | 侧边栏 <1024px 收成抽屉，汉堡按钮唤出，切页自动关闭。390px 屏上主内容占满全宽 |
| **全站搜索** | 输入关键词直接搜 **900+ 个组件**（682 登记 + 手写卡片），结果显示所属页面，点击跳转并自动筛选 |
| **组件深链** | `#button/彩虹边` 打开自动滚动定位 + 蓝色高亮 2.6s |
| **键盘** | `/` 聚焦搜索，`Esc` 关闭全屏 |

搜索索引来自三处：登记组件的 label、页面源码的静态分析（按 Section 函数分段，解决一个文件服务多页面的归属问题）、页面专属数据。

---

## 性能设计

1,500+ 个条目不可能同时挂载。三层降载：

| 手段 | 做法 |
|---|---|
| **懒挂载** | IntersectionObserver，进视口 150px 才挂载，出 700px 才卸载（迟滞防抖，避免来回滚反复编译 shader） |
| **挂载削峰** | 全局信号量，同时存活上限 **10 个**（浏览器 WebGL context 上限 16）；名额释放时唤醒等待队列，放行间隔 55ms |
| **像素预算** | 画布超预算就压 DPR 而不是关效果——`min(devicePixelRatio, sqrt(budget / 面积), 1.5)` |

**着色器本身不做简化**：42 步累积、32 步递归、8×8 Bayer 矩阵、40 步 Euler 积分全部保留，只降采样。

**全部资源本地化**：162 处外部图片（Unsplash / ImageKit）、头像服务、3D 字体全部换成本地占位或内联 SVG，断网/内网也能完整预览。

2D 画布的 DPR 夹到 2x，动画用 `requestAnimationFrame` + 帧率节流（45-60fps 可选），滚出视口就停。

---

## 加组件

组件通过文件头 front-matter 登记：

```tsx
/**
 * @gallery button        // 13 类之一
 * @id my-button          // 可选，默认取文件名
 * @label 我的按钮         // 卡片标题
 * @source 来源名          // 显示在卡片右上角
 */
export default function MyButton() { ... }
```

跑 `npm run gallery:sync` 自动扫描 `src/components` 生成目录。
`npm run check:gallery` 校验完整性——未知分类、重复 label/id、缺默认导出、生成文件过期都会报错。

校验已接入 `npm run build` 和 git pre-commit hook，**提交前会拦住不合规的改动**。

---

## 技术栈

| | |
|---|---|
| 构建 | Vite 8 |
| 框架 | React 19 |
| 样式 | Tailwind CSS 4 |
| 组件基座 | shadcn/ui + Base UI |
| 动画 | Motion |
| 3D | Three.js 0.187 + React Three Fiber 9.8 + drei 10.7 |
| WebGL 轻量 | ogl 1.0.11（零依赖） |
| 玻璃效果 | liquid-glass-react 1.1.1（零依赖） |
| 图表 | Nivo / Unovis / Chart.js / AntV G2 / Observable Plot / Recharts / ECharts |
| 图标 | Tabler Icons / Lucide / Radix Icons / HugeIcons |
| 代码高亮 | Shiki |

---

## 目录

```
src/
  components/          682 个登记组件
    ui/                132 个 shadcn 基础组件
    harvest/           307 个第三方接入（Aceternity / Motion Primitives / Kokonut / Cult / Smooth / Fancy / Eldora …）
    motiq/             73 个产品级交互组件
    lightswind/        11 个 ogl 着色器组件
    spell/             Liquid Glass + Spell UI
    novel/ kokonutui/ backgrounds/ fancy/ smoothui/ kibo-ui/ animate-ui/ …  其余来源
  gallery/
    pages/             15 个组件页
    *_page.tsx         页面专属：kpi / dashboard / data-art / three / chart3d / chaos / shader / icons
    design-pages.tsx   6 个设计知识页（72 卡）
    design-knowledge.ts  七轮调研结构化数据
    login-universe.tsx 登录三方向（11 卡）
    frame.tsx          卡片基座 + 页面骨架
    card-actions.tsx   操作栏（浅深底 / 复制用法 / 复制源码 / 复制链接 / 全屏）
    harvest-stage.tsx  预览渲染 + LazyMount + 挂载信号量
    harvest-preview.tsx  每个组件的预览配置
    search-index.ts    全站搜索索引
  lib/
    theme.tsx          主题（明暗切换）
    motiq.ts           Motiq 共享原语
scripts/
  gallery-sync.mjs     组件登记扫描 + 校验
```

---

## 许可

第三方组件遵循各自原始许可（见各组件的 `@source` 标注）。本项目自身代码 MIT。
