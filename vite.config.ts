import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  // GitHub Pages 部署在 /UI/ 子路径下；本地开发用根路径
  base: process.env.GITHUB_PAGES ? "/UI/" : "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  optimizeDeps: {
    // 图标库不要放进 exclude —— 实测过：
    // @hugeicons 排除后传输从 58MB 降到 32MB，但 form 页请求从 253 涨到 993，
    // 加载时间从 1.5s 变成 3.7s。图标库按需转换的代价是请求数爆炸。
    // 注意：不要把 lucide-react 放进 exclude。
    // 它 7000+ 导出，排除预构建后会变成每个图标一个模块请求，
    // 实测请求数从 321 涨到 2504，首次加载从 1.7s 变成 9.3s。
    // 4.5MB 一个请求，远好过 2500 个小请求。
    // 常用的重依赖预构建，避免每次冷启动重新分析
    include: [
      "react",
      "react-dom",
      "motion/react",
      "three",
      "@react-three/fiber",
      "@react-three/drei",
      "ogl",
      "clsx",
      "tailwind-merge",
    ],
  },
  build: {
    // 单 chunk 超 1.5MB 时拆开，首屏走小 chunk
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return
          if (id.includes("three") || id.includes("@react-three")) return "three"
          if (id.includes("shiki")) return "shiki"
          if (id.includes("echarts")) return "echarts"
          if (id.includes("@nivo") || id.includes("recharts") || id.includes("chart.js")) return "charts"
          if (id.includes("@antv")) return "antv"
          if (id.includes("lucide-react")) return "lucide"
          if (id.includes("@tabler")) return "tabler"
          if (id.includes("motion")) return "motion"
        },
      },
    },
  },
  server: {
    // 预热首屏常用模块
    warmup: {
      clientFiles: ["./src/App.tsx", "./src/gallery/frame.tsx", "./src/gallery/harvest-stage.tsx"],
    },
  },
})
