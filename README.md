# wxq-ce

嫦小娥分阶段阵容罗盘。

## Stack

- React `19.3.1`
- TanStack Router `1.170.46`
- Vite `8.4.0`
- TypeScript `7.0.2`
- Vite PWA `2.0.0`

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

`npm run build` 会生成 `manifest.webmanifest`、`sw.js` 和离线预缓存。

## Routes

- `/strategy`：焚决上分打法
- `/counter`：21 棋手克制速查

`/` 会跳转到 `/strategy`。阶段路线页面暂时保留在代码中，但相关入口已隐藏，旧阶段链接会重定向到 `/strategy`。

阶段页面的筛选状态仍保存在 URL search 参数中，方便以后重新开放：

```text
/phase/early?hero=苏烈&route=hailukong&round=1
```

## Guide

对局手册拆分为两个可直接访问的路由：

- `/strategy`：嫦小娥焚决上分打法
- `/counter`：王者万象棋 21 棋手阵容克制全攻略

支持阶段切换、棋手搜索、七组筛选，以及桌面端侧栏和移动端详情弹层。

默认使用 Browser History，Vercel 的 `vercel.json` 会把深层路径重写到 `index.html`。

## PWA

Service Worker 更新时会自动接管窗口；新版本接管后页面会自动刷新。前台每分钟、重新联网或页面重新可见时都会检查新版本。

重新生成图标：

```bash
npx pwa-assets-generator --preset minimal public/icon.svg -m false
```

核心文件：

- `public/icon.svg`
- `public/favicon.ico`
- `public/pwa-192x192.png`
- `public/pwa-512x512.png`
- `public/maskable-icon-512x512.png`
- `public/apple-touch-icon-180x180.png`

## SEO

- 静态首屏元数据与 JSON-LD 位于 `index.html`
- 阶段级标题、描述、canonical 和 Open Graph 在 `src/hooks/usePhaseSeo.ts`
- 抓取文件位于 `public/robots.txt` 与 `public/sitemap.xml`
