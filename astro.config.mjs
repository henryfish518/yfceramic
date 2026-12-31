// @ts-check
import { defineConfig } from 'astro/config';

// 源峰电子陶瓷 · 东南亚多语官网
// 手动 [lang] 路由 + hreflang，静态预渲染全部语言版本
export default defineConfig({
  site: 'https://www.yuanfeng-ceramics.com',
  output: 'static',
  build: {
    format: 'directory',
  },
});
