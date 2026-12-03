import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  appType: "spa",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: false,
      includeAssets: [
        "favicon.ico",
        "icon.svg",
        "apple-touch-icon-180x180.png",
        "og-image.png",
      ],
      manifest: {
        id: "/",
        name: "嫦小娥 · 阵容罗盘",
        short_name: "月兔罗盘",
        description:
          "王者万象棋嫦小娥分阶段阵容指南，按前期、中期、后期与起手英雄筛选路线。",
        lang: "zh-CN",
        dir: "ltr",
        start_url: "/",
        scope: "/",
        display: "standalone",
        display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
        orientation: "any",
        background_color: "#010102",
        theme_color: "#010102",
        categories: ["games", "entertainment", "utilities"],
        prefer_related_applications: false,
        icons: [
          {
            src: "/pwa-64x64.png",
            sizes: "64x64",
            type: "image/png",
          },
          {
            src: "/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
        screenshots: [
          {
            src: "/preview.png",
            sizes: "1440x1000",
            type: "image/png",
            form_factor: "wide",
            label: "嫦小娥阵容罗盘桌面端",
          },
        ],
        shortcuts: [
          {
            name: "前期起手",
            short_name: "前期",
            description: "查看 1–3 回合起手与分路",
            url: "/phase/early",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192" }],
          },
          {
            name: "中期定核",
            short_name: "中期",
            description: "查看主 C 选择与阵容转换",
            url: "/phase/mid",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192" }],
          },
          {
            name: "后期收束",
            short_name: "后期",
            description: "查看决赛圈装备与站位",
            url: "/phase/late",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192" }],
          },
          {
            name: "焚决与克制手册",
            short_name: "对局手册",
            description: "焚决打法、21 棋手克制与对位速查",
            url: "/guide",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192" }],
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        navigateFallback: "/index.html",
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
      },
    }),
  ],
});
