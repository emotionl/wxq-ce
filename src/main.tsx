import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { registerSW } from "virtual:pwa-register";
import { router } from "./router";
import "./styles.css";

let refreshing = false;
const hadServiceWorkerController =
  "serviceWorker" in navigator && Boolean(navigator.serviceWorker.controller);

const reloadForNewVersion = () => {
  if (refreshing) return;
  refreshing = true;
  window.location.reload();
};

if (hadServiceWorkerController) {
  navigator.serviceWorker.addEventListener(
    "controllerchange",
    reloadForNewVersion
  );
}

const updateSW = registerSW({
  immediate: true,
  onNeedReload: reloadForNewVersion,
  onNeedRefresh() {
    void updateSW(true);
  },
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;

    const checkForUpdate = () => {
      if (
        document.visibilityState !== "visible" ||
        !navigator.onLine
      ) {
        return;
      }

      void registration.update();
    };

    document.addEventListener("visibilitychange", checkForUpdate);
    window.addEventListener("online", checkForUpdate);
    window.addEventListener("pageshow", checkForUpdate);
    window.setInterval(checkForUpdate, 60_000);
  },
  onRegisterError(error) {
    console.error("Service worker registration failed", error);
  },
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
