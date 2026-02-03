import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // 为 refractor 语言模块提供稳定的分包命名，便于观察懒加载效果
        manualChunks(id) {
          if (id.includes('/refractor/lang/')) {
            const m = id.match(/\/lang\/([\w-]+)\.js$/);
            if (m) return `lang-${m[1]}`;
            return 'lang-chunk';
          }
          if (id.includes('/refractor/lib/core.js')) {
            return 'refractor-core';
          }
        }
      }
    }
  }
});

