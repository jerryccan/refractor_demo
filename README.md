# Refractor & PrismJS 深度对比与集成演示

本项目旨在通过实际代码演示，深入探讨 `refractor` 与 `PrismJS` 的区别，并展示 `refractor` 在不同场景（浏览器端、服务端、按需加载等）下的工程化集成方案。

## 📂 项目结构

```text
.
├── scripts/              # Node.js 静态构建脚本 (SSG 方案)
│   ├── build.mjs         # 极简模式：仅注册核心及所需语言
│   ├── build-common.mjs  # 标准模式：使用预注册的常用语言
│   └── build-all.mjs     # 全量模式：注册 Prism 支持的所有语言
├── src/
│   └── main.ts           # 对比 Demo 核心逻辑 (Vite 驱动)
├── index.html            # 对比 Demo 主页面 (PrismJS vs Refractor)
├── lazy.html             # 浏览器端原生 ESM 懒加载示例
├── vite.config.ts        # Vite 配置 (包含分包优化)
└── package.json          # 项目依赖与脚本配置
```

## 🚀 核心演示场景

### 1. 实时对比演示 (PrismJS vs Refractor)
**运行方式**：`npm run dev`
**演示重点**：
- **PrismJS**: 展示其输出的原始 HTML 字符串。
- **Refractor**: 展示其输出的 HAST (抽象语法树) 结构。
- **实时同步**: 输入代码，两端高亮结果实时更新。

### 2. 浏览器端按需懒加载
**访问路径**：启动 dev 后访问 `/lazy.html`
**演示重点**：
- 仅加载 `refractor/core`。
- 根据所选语言，动态 `import()` 对应的语言包。
- 配合 `vite.config.ts` 的 `manualChunks` 配置，可在网络面板观察到独立的语言包分包加载。

### 3. 服务端静态构建 (SSG)
**运行方式**：`npm run build:core` / `build:common` / `build:all`
**演示重点**：
- 在 Node.js 环境下直接生成高亮后的 HTML 文件到 `dist/` 目录。
- 演示了 `refractor` 完全脱离 DOM 环境运行的能力。

## 💡 技术选型参考

| 特性 | PrismJS | Refractor |
| :--- | :--- | :--- |
| **主要运行环境** | 浏览器 (DOM) | 环境无关 (Node.js / Worker / Browser) |
| **输出格式** | HTML 字符串 / 直接修改 DOM | HAST (JSON 抽象语法树对象) |
| **核心优势** | 插件生态丰富，开箱即用 | 适合 React/Vue 渲染、SSR、安全性更高 |
| **集成复杂度** | 低 | 中 (通常配合 `hast-util-to-html`) |

## 🛠️ 开始使用

### 安装依赖
```bash
npm install
```

### 启动开发环境
```bash
npm run dev
```

### 执行静态构建
```bash
# 生成 core 示例
npm run build:core

# 生成常用语言示例
npm run build:common

# 生成全量语言示例
npm run build:all
```

## 📄 开源协议
MIT
