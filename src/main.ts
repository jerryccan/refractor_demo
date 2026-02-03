import Prism from "prismjs";
import "prismjs/components/prism-bash.js";
import { refractor } from "refractor/lib/core.js";
import bash from "refractor/lang/bash.js";
import { toHtml } from "hast-util-to-html";

// 注册 refractor 的 bash 语言
refractor.register(bash);

function runComparison() {
  const srcEl = document.getElementById("src") as HTMLTextAreaElement;
  const prismOut = document.getElementById("prism-out") as HTMLElement;
  const prismRaw = document.getElementById("prism-raw") as HTMLElement;
  const refractorOut = document.getElementById("refractor-out") as HTMLElement;
  const refractorAst = document.getElementById("refractor-ast") as HTMLElement;
  const prismVersionEl = document.getElementById(
    "prism-version",
  ) as HTMLElement;
  const refractorVersionEl = document.getElementById(
    "refractor-version",
  ) as HTMLElement;

  // 设置版本号
  prismVersionEl.textContent = (Prism as any).version || "1.29.0";
  refractorVersionEl.textContent = "4.8.0"; // 从 package.json 中获取

  const code = srcEl.value;

  // 1. PrismJS 演示
  // PrismJS 直接输出 HTML 字符串
  const prismHtml = Prism.highlight(code, Prism.languages.bash, "bash");
  prismOut.innerHTML = prismHtml;
  prismRaw.textContent = prismHtml;

  // 2. Refractor 演示
  // Refractor 输出 HAST (虚拟语法树)
  const hast = refractor.highlight(code, "bash");

  // 展示 HAST 树结构
  refractorAst.textContent = JSON.stringify(hast, null, 2);

  // 将 HAST 转换为 HTML 以便在浏览器显示
  const refractorHtml = toHtml(hast as any);
  refractorOut.innerHTML = refractorHtml;
}

function main() {
  const srcEl = document.getElementById("src")!;
  srcEl.addEventListener("input", runComparison);

  // 初始执行
  runComparison();
}

document.addEventListener("DOMContentLoaded", main);
