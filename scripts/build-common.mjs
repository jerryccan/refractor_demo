import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { refractor } from "refractor"; // 默认入口：预注册常用 36 种语言
import { toHtml } from "hast-util-to-html";

const code = `
def add(a: int, b: int) -> int:
    return a + b

sum_ = add(1, 2)
print(sum_)
`;

const root = refractor.highlight(code, "python");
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
    <title>Refractor 默认入口（common）示例</title>
    <link rel="stylesheet" href="https://unpkg.com/prismjs@1.29.0/themes/prism.min.css" />
    <style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:24px}pre{padding:16px;border-radius:8px}</style>
  </head>
  <body>
    <h1>默认入口：预注册语言</h1>
    <p>当前注册语言数量：<strong>${count}</strong></p>
    <pre class="language-python"><code class="language-python">${html}</code></pre>
  </body>
</html>`;

writeFileSync(join(distDir, "common.html"), page, "utf8");
console.log("✅ 生成完成：dist/common.html");
