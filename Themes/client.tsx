import { currentRoute } from "./paths";
import { hydrateRoot, createRoot } from "react-dom/client";
import { resolveApp } from "./app";
const root = document.getElementById("root")!;
const isEn = new URLSearchParams(currentRoute().split("?")[1]).get("lang") === "en";
if (!root.firstElementChild) {
  const loading = document.createElement("div");
  loading.setAttribute("role", "status");
  loading.style.cssText =
    "margin:8vw;background:#f4f4f4;height:42vh;padding:24px;font:16px system-ui";
  loading.textContent = isEn ? "Loading…" : "Yükleniyor…";
  root.replaceChildren(loading);
  root.dataset.loading = "true";
}
resolveApp(currentRoute())
  .then((app) => {
    if (
      !root.dataset.loading &&
      root.hasChildNodes() &&
      root.firstChild?.nodeType !== 8
    )
      hydrateRoot(root, app);
    else createRoot(root).render(app);
  })

  .catch(() => {
    const retry = document.createElement("button");
    retry.textContent = isEn
      ? "Unable to load. Retry"
      : "Yüklenemedi. Yeniden dene";
    retry.addEventListener("click", () => location.reload());
    root.replaceChildren(retry);
  });
