import { createRoot, hydrateRoot } from "react-dom/client";
import App, { getPage } from "./App";

const page = getPage(location.pathname);
const main = document.querySelector("main");
if (main) {
  hydrateRoot(main, page.body);
} else if (import.meta.env.DEV) {
  document.title = page.title;
  createRoot(document.getElementById("root")!).render(<App page={page} />);
}
