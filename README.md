# 组件陈列 · UI 组件库

中文 UI 组件画廊，Vite + React 19 + Tailwind CSS 4 + shadcn 构建。

**在线预览**：https://wangtong0622.github.io/UI/

---

## 内容规模

**33 个页面，1,500+ 个可交互条目**

| 分类 | 页面 | 数量 |
|---|---|---|
| 控件 | 按钮 / 表单 / 卡片 / 浮层与导航 | 97 + 74 + 95 + 53 |
| 数据 | 数据展示 / 图表 / 大屏可视化 / KPI 卡片 / 数据艺术 / 界面零件 | 101 + 49 + 12 + 15 + 5 + 75 |
| 登录 | 登录 / 登录三方向 | 38 + 11 |
| 动效 | 文字 / 特效 / 光标 / 加载 / 滚动 | 149 + 62 + 15 + 10 + 14 |
| 外观 | 背景光效 / 媒体 / 3D / 3D 图表 / 混沌吸引子 / Shader 实验 / 图标 | 204 + 16 + 8 + 8 + 6 + 8 + 291 |
| 设计 | 配色方案 / 选型指南 / 动效规范 / 设计规范 / 品牌参考 / 品牌指南 | 9 + 14 + 8 + 13 + 20 + 8 |
| 计算美学 | GPU 画布 / 代码艺术 / 实验美学 | 9 + 8 + 18 |

---

## 三大板块

### 组件（682 个登记组件）

按用途分 13 类：button / form / text / card / overlay / nav / data / bg / fx / cursor / loader / media / scroll。

覆盖 React Bits、Kokonut UI、Aceternity、Magic UI、SmoothUI、Fancy、Eldora、Kibo UI、Animate UI、Motiq、Spell UI、Lightswind、Liquid Glass 等来源。

其中 **132 个是 shadcn 基础组件**（`ui/` 目录）：手风琴、提示、头像、徽章、面包屑、按钮、日历、卡片、轮播、图表、勾选框、折叠、组合框、命令面板、数据表、日期选择、对话框、抽屉、下拉菜单、空状态、表单字段、文件树、悬浮卡、输入框/组/验证码、键帽、标签、菜单栏、导航菜单、数字流动、分页、气泡、进度、问卷、单选组、可调面板、滚动区、选择器、分隔线、侧边栏、骨架屏、滑杆、加载器、开关、标签页、文本域、吐司、切换、工具栏、工具提示……

这批之前被误判成「依赖不展示」，实际上是组件库里最实用的一批。

组件通过文件头 front-matter 登记：

```tsx
/**
 * @gallery button
 * @label 按钮名
 * @source 来源
 */
```

`npm run gallery:sync` 扫描 `src/components` 生成目录，`npm run check:gallery` 校验完整性（未知分类、重复 label、缺默认导出、生成文件过期都会报错）。校验已接入 `npm run build` 和 git pre-commit hook。

### 设计知识（72 张卡片）

七轮调研的结构化结果，覆盖配色、选型、动效、规范、品牌五个维度：

- **配色方案** — 6 套现成配色 + 5 套中性色阶（Cool Slate / True Neutral / Warm Stone / Sage / Lilac）+ 16 个强调色 + 5 种情绪配色
- **选型指南** — 10 个行业栈 + 3 个行业反模式 + 5 条通用误区
- **动效规范** — 3 种性格按压配方 + hover 状态 + 时长时间五档 + 5 个缓动 token + 环境动效 + 16 种微交互
- **设计规范** — 五档字号 + 七级圆角 + 四层 token + 按钮契约 + 登录几何 + 20 个 slop 信号
- **品牌参考** — 20 个真实品牌（Claude / OpenAI / Vercel / Stripe / Linear / Apple / Spotify / BMW…）
- **品牌指南** — Logo 变体网格 + 色彩四通道 + 对比度矩阵 + Itten 七对比 + Delight 微交互

### 计算美学（35 张卡片）

- **GPU 画布** — WebGPU 无限画布、Agent 视图 JSON、6 种着色器效果
- **代码艺术** — Dwitter 140 字符美学、Nima 1-bit 抖动管线
- **实验美学** — Retromorphism 仪器美学（17 条规则）、Cathode 终端美学、Neobrutalism、空间 OS、生成式 UI、科幻 HUD、phoria2 业务 3D、d3→3D 映射

---

## 3D · 图表 · KPI · 混沌 · Shader · 数据艺术

58 个实时图形场景，全部不用图表库，手写计算：

**混沌吸引子（6 个，GPU 粒子云）**

每个粒子在顶点着色器里独立做 **40 步 Euler 积分**，3 万粒子并行。不是预烘焙动画，是实时解微分方程。

| 系统 | 特点 |
|---|---|
| 洛伦兹 Lorenz | 经典蝴蝶，对流模型的解 |
| 托马斯 Thomas | 环面吸引子，丝带状流动 |
| 相泽 Aizawa | 球壳 + 中心喷流 |
| 哈尔沃森 Halvorsen | 三轴对称，旋转花环 |

另有高密度粒子云（洛伦兹 9 万粒子）和稀疏长曝光（相泽 1.2 万粒子大点）。

**KPI 卡片（15 种视觉语言）**

全部纯 SVG/CSS，零依赖：

| 卡片 | 核心手法 |
|---|---|
| Sparkline | 折线 + 面积渐变 + 变化徽章 |
| 玻璃拟态 | `backdrop-blur` + 径向光晕 |
| 环形进度 | SVG `stroke-dasharray` |
| RAG 状态 | 红黄绿指示灯 + 进度条 |
| 目标达成 | 渐变进度条 + 剩余额度 |
| 迷你柱状 | 12 根竖条，高度即数值 |
| 对比 | 本期 vs 上期 + 比例条 |
| 多指标 | 一卡三值，等分列 |
| 超大数字 | 极简排版，4xl 等宽 |
| 渐变强调 | 三色渐变底 + 装饰圆 |
| 图标紧凑 | 水平布局，图标 + 值 + 徽章 |
| 实时跳动 | 1.2s 刷新 + `animate-ping` |
| 热度色阶 | 35 格 5 周网格 |
| 双环 | 两个圆环并排 |
| 大屏霓虹 | 深底 + `text-shadow` 辉光 |

**玻璃与光效（12 个，WebGL / SVG 滤镜）**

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

**数据艺术（5 个，canvas 2D 实时计算）**

| 名称 | 技术 |
|---|---|
| 力导向星云 | 110 节点，斥力 + 向心力实时演化，径向渐变辉光 |
| 流场粒子 | 900 粒子，正弦叠加流场 + 半透明拖尾 |
| 数据地形 | 44×26 等距投影，双层正弦高度场 + 立体侧面 |
| 环形频谱 | 72 柱极坐标，阻尼跟随，中心实时值 |
| 数据瀑布 | 60 层 × 80 点滚动时间序列 |

**3D 图表（8 个，Three.js 几何体）**

| 图表 | 构建方式 |
|---|---|
| 3D 散点云 | 2600 点三簇分布，顶点色渐变 |
| 3D 柱阵 | 5×4 boxGeometry 矩阵，高度即数值 |
| 3D 漏斗 | 4 层 6 棱台 cylinderGeometry |
| 3D 环形图 | torusGeometry 分段 + 间隙 |
| 3D 网络图 | 42 节点 + 最近邻连线 |
| 3D 堆叠柱 | 9 组 × 3 层堆叠 |
| 3D 热力曲面 | 30×30 顶点 + 高度着色 |
| 3D 雷达图 | 6 轴多边形 shapeGeometry |

**3D（8 个，Three.js + React Three Fiber）**
旋转立方体 / 环形结 / 3D 文字 / 粒子星球 / 3D 数据柱状图 / 3D 曲面 / 3D 地球 / 产品展示台

**Shader 实验（8 个，手写 GLSL 片元着色器）**

| 名称 | 技术内核 |
|---|---|
| 体积光束 | Beer-Lambert 衰减 + Henyey-Greenstein 相位函数 |
| 星舰曲速 | exp(sin()) 42 步累积，向心拉伸隧道 |
| 1-bit 抖动 | 标准 8×8 Bayer 有序抖动 |
| SDF 梦想景 | Julia 集合折叠 32 步递归 |
| 等离子网格 | 四波叠加 + 交点发光 |
| 流体涡旋 | 三层颜料域扭曲 |
| 放射性圆环 | 7 环极角门控 |
| 频谱波形 | 8 条堆叠谐波 |

**大屏可视化（12 个）**
KPI 指标卡 / 环形仪表 / 数字翻牌 / 实时日志流 / 排行榜 / 热力日历 / 趋势折线 / 面积趋势 / 柱状对比 / 雷达图 / 构成条 / 综合看板

**图标（291 个 Tabler 图标）**
12 个分组，5 档尺寸，点击复制组件名。

---

## 每张卡片

所有卡片统一提供：

- 浅色底 / 深色底切换
- 复制用法
- 复制源码
- 全屏

---

## 可用性

| 能力 | 说明 |
|---|---|
| **移动端** | 侧边栏在 <1024px 收成抽屉，汉堡按钮唤出，切页自动关闭 |
| **全站搜索** | 输入关键词直接搜 900+ 个组件（534 登记组件 + 手写卡片），结果显示所属页面，点击跳转并自动筛选 |
| **组件深链** | 每张卡可「复制链接」，形如 `#button/彩虹边`，打开自动定位并高亮 |
| **键盘** | `/` 聚焦搜索，`Esc` 关闭全屏 |

## 性能设计

1,183 个条目不可能同时挂载。采用三层降载：

| 手段 | 做法 |
|---|---|
| **懒挂载** | IntersectionObserver，进视口 150px 才挂载，出 700px 才卸载（迟滞防抖） |
| **挂载削峰** | 全局信号量，同时存活上限 **10** 个（浏览器 WebGL context 上限 16，留足余量）；名额释放时唤醒等待队列，放行间隔 55ms |
| **像素预算** | 画布超过预算就压 DPR 而不是关效果——`min(devicePixelRatio, sqrt(budget / 面积), 1.5)` |

**全部资源本地化**：162 处外部图片（Unsplash / ImageKit）、头像服务、3D 字体全部换成本地占位或内联 SVG，断网/内网也能完整预览。

着色器本身不做任何简化：42 步累积、32 步递归、8×8 Bayer 矩阵、48 步 RK4 全部保留，只降采样。

2D 画布的 DPR 夹到 2x，动画用 `requestAnimationFrame` + 帧率节流（45-60fps 可选），
`IntersectionObserver` 懒启动——滚出视口就停，后台标签页不占 CPU。

---

## 快速开始

```bash
npm install
npm run dev
```

打开终端打印的本地地址。

## 构建

```bash
npm run build
```

## 技术栈

| | |
|---|---|
| 构建 | Vite 8 |
| 框架 | React 19 |
| 样式 | Tailwind CSS 4 |
| 组件 | shadcn/ui + Base UI |
| 动画 | Motion |
| 3D | Three.js 0.187 + React Three Fiber 9.8 + drei 10.7 |
| WebGL 轻量 | ogl 1.0.11（零依赖） |
| 玻璃效果 | liquid-glass-react 1.1.1（零依赖） |
| 图表 | Nivo / Unovis / Chart.js / AntV G2 / Observable Plot / Recharts / ECharts |
| 图标 | Tabler Icons / Lucide / Radix Icons / HugeIcons |
| 代码高亮 | Shiki |

## 目录

```
src/
  components/         402 个登记组件
    harvest/          第三方库接入（Aceternity / Motion Primitives / Kokonut / Cult / Smooth / Fancy / Eldora …）
    motiq/            73 个产品级交互组件
    ui/               shadcn 基础组件
  gallery/
    pages/            15 个组件页
    design-pages.tsx  6 个设计知识页（72 卡）
    design-knowledge.ts  七轮调研结构化数据
    icons-page.tsx    图标页（291 个）
    three-page.tsx    3D 页（8 个场景）
    shader-page.tsx   Shader 页（8 个着色器）
    dashboard-page.tsx 大屏页（12 个组件）
    frame.tsx         卡片基座 + 页面骨架
    card-actions.tsx  操作栏（浅深底 / 复制 / 全屏）
  lib/
    motiq.ts          Motiq 共享原语
scripts/
  gallery-sync.mjs    组件登记校验
```

## 许可

第三方组件遵循各自原始许可（见各组件的 `@source` 标注）。本项目自身代码 MIT。
