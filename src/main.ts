/// <reference types="vite/client" />
import "./index.css";
import "./components/Hub.css";

const redirects: Record<string, string> = {
  "#start": "/start/", "#hub": "/hub/", "#how": "/demo/#how", "#about": "/about/",
};
function redirectLegacyLink() {
  if (["/", "/index.html"].includes(location.pathname) && redirects[location.hash]) {
    location.replace(redirects[location.hash]);
  }
}
redirectLegacyLink();
window.addEventListener("hashchange", redirectLegacyLink);

// The menu works on static pages without downloading React or the catalog.
document.addEventListener("click", event => {
  const menu = document.querySelector(".menu");
  if (!menu || !(event.target instanceof Element)) return;
  const open = menu.contains(event.target) && menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const menu = document.querySelector<HTMLButtonElement>('.menu[aria-expanded="true"]');
  menu?.setAttribute("aria-expanded", "false");
  menu?.focus();
});

function initField() {
  const canvas = document.querySelector<HTMLCanvasElement>(".word-field");
  if (canvas) void import("./wordField").then(({ drawWordField }) => drawWordField(canvas));
}

if (import.meta.env.DEV || document.querySelector("main[data-interactive]")) {
  void import("./client").then(initField);
} else {
  initField();
}
