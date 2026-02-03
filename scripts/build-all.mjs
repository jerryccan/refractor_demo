import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { refractor } from "refractor/lib/all.js"; // 一次性注册全部语言
import { toHtml } from "hast-util-to-html";

// 使用相对小众语言以示例（mermaid）
const code = `
flowchart TD
  A[Start] --> B{Is it working?}
  B -- Yes --> C[Ship it]
  B -- No --> D[Fix it]
  D --> B
`;

const root = refractor.highlight(code, "mermaid");
const html = toHtml(root);

const distDir = join(fileURLToPath(new URL("..", import.meta.url)), "dist");
mkdirSync(distDir, { recursive: true });

const count = refractor.listLanguages().length;

console.log("当前注册语言数量：", count);

console.log("是否注册了 jsx 语言：", refractor.registered("jsx"));

const page = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Refractor 全量入口（all）示例</title>
    <link rel="stylesheet" href="https://unpkg.com/prismjs@1.29.0/themes/prism.min.css" />
    <style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:24px}pre{padding:16px;border-radius:8px}</style>
  </head>
  <body>
    <h1>全量入口：注册全部语言</h1>
    <p>当前注册语言数量：<strong>${count}</strong></p>
    <pre class="language-mermaid"><code class="language-mermaid">${html}</code></pre>
  </body>
</html>`;

writeFileSync(join(distDir, "all.html"), page, "utf8");
console.log("✅ 生成完成：dist/all.html");
