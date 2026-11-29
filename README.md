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

- `/phase/early`
- `/phase/mid`
- `/phase/late`

阶段、起手英雄与当前阵容都保存在 URL search 参数中：

```text
/phase/early?hero=苏烈&route=hailukong&round=1
```

默认使用 Browser History，Vercel 的 `vercel.json` 会把深层路径重写到 `index.html`。

## PWA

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
