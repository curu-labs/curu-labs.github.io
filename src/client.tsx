import { flushSync } from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { getPage } from "./App";
import { LanguageContext } from "./i18n";

const page = getPage(location.pathname);
const main = document.querySelector("main");
if (main) {
  hydrateRoot(main, <LanguageContext.Provider value={page.lang}>{page.body}</LanguageContext.Provider>);
} else if (import.meta.env.DEV) {
  document.documentElement.lang = page.lang;
  document.title = page.title;
  const root = createRoot(document.getElementById("root")!);
  flushSync(() => root.render(<App page={page} />));
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
