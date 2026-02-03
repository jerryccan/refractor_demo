import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { refractor } from "refractor/lib/core.js";
import js from "refractor/lang/javascript.js";
import ts from "refractor/lang/typescript.js";
import { toHtml } from "hast-util-to-html";

console.log("当前注册语言数量：", refractor.listLanguages().length);
// 注册语言
refractor.register(js);
refractor.register(ts);
console.log("当前注册语言数量：", refractor.listLanguages().length);

const code = `
function add(a: number, b: number) {
  return a + b
}

const sum: number = add(1, 2)
console.log(sum)
`;

// 高亮为 HAST
const root = refractor.highlight(code, "typescript");
const html = toHtml(root);

// 生成输出目录与文件
const distDir = join(fileURLToPath(new URL("..", import.meta.url)), "dist");
mkdirSync(distDir, { recursive: true });

const page = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Refractor 静态构建 Demo</title>
    <link rel="stylesheet" href="https://unpkg.com/prismjs@1.29.0/themes/prism.min.css" />
    <style>
      body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; margin: 24px; }
      pre { padding: 16px; border-radius: 8px; }
    </style>
  </head>
  <body>
    <h1>Refractor 静态构建 Demo</h1>
    <p>以下内容由构建脚本在本地生成，无需在浏览器加载 npm 包：</p>
    <pre class="language-ts"><code class="language-ts">${html}</code></pre>
  </body>
</html>`;

writeFileSync(join(distDir, "index.html"), page, "utf8");
console.log("✅ 生成完成：dist/index.html");
