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
        name: "嫦小娥 · 对局手册",
        short_name: "月兔手册",
        description:
          "王者万象棋嫦小娥焚决上分打法与 21 棋手克制速查。",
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
            label: "嫦小娥对局手册桌面端",
          },
        ],
        shortcuts: [
          {
            name: "焚决上分打法",
            short_name: "焚决打法",
            description: "查看前期、中期、后期、装备与口诀",
            url: "/strategy",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192" }],
          },
          {
            name: "棋手克制速查",
            short_name: "棋手克制",
            description: "搜索 21 位棋手的阵容与克制方案",
            url: "/counter",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192" }],
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        navigateFallback: "/index.html",
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
        globIgnores: ["**/sw.js", "**/workbox-*.js"],
      },
    }),
  ],
});
