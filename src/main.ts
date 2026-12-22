/// <reference types="vite/client" />
import "./index.css";
import "./components/Hub.css";
import { localizedPath, pathLanguage } from "./locale";

const lang = pathLanguage(location.pathname);
const home = localizedPath("/", lang);
const preference = "curu-labs-language";
const redirects: Record<string, string> = {
  "#start": "/start/", "#hub": "/hub/", "#how": "/demo/#how", "#about": "/about/",
};

// A specific page or section always wins over a saved homepage preference.
function resolveLocation() {
  if (location.pathname === home || location.pathname === home + "index.html") {
    const legacy = redirects[location.hash];
    if (legacy) return localizedPath(legacy, lang);
    if (lang === "zh-CN" && !location.hash && !location.search && !document.referrer.startsWith(location.origin + "/")) {
      try {
        if (localStorage.getItem(preference) === "en") return "/en/";
      } catch { /* Language links work even when storage is disabled. */ }
    }
  }
  // GitHub Pages serves the root 404 document for unknown English paths.
  if (lang === "en" && document.documentElement.lang !== lang && document.querySelector('meta[name="robots"][content="noindex"]')) {
    return "/en/404.html";
  }
}

function updateLanguageLink() {
  const link = document.querySelector<HTMLAnchorElement>(".languages a");
  if (link) {
    link.search = location.search;
    link.hash = location.hash;
  }
}

window.addEventListener("hashchange", () => {
  const target = resolveLocation();
  if (target) location.replace(target);
  else updateLanguageLink();
});

// Static pages need neither React nor the resource catalog to switch languages.
document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>(".languages a");
  if (link && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    try {
      localStorage.setItem(preference, link.hreflang);
    } catch { /* The URL still tracks the chosen language. */ }
  }
  const menu = document.querySelector(".menu");
  if (!menu) return;
  const open = menu.contains(event.target) && menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const menu = document.querySelector<HTMLButtonElement>('.menu[aria-expanded="true"]');
  menu?.setAttribute("aria-expanded", "false");
  menu?.focus();
});

async function init() {
  const target = resolveLocation();
  if (target) {
    location.replace(target);
    return;
  }
  if (import.meta.env.DEV || document.querySelector("main[data-interactive]")) {
    await import("./client");
  }
  updateLanguageLink();
  const canvas = document.querySelector<HTMLCanvasElement>(".word-field");
  if (canvas) void import("./wordField").then(({ drawWordField }) => drawWordField(canvas));
}
void init();
