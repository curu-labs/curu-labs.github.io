import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderToString } from "react-dom/server";
import App, { pages } from "./App";
import { notes } from "./data/notes";

const origin = "https://curu-labs.ai";
const template = await readFile("dist/index.html", "utf8");
const escape = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const urls: string[] = [];
const documents = new Map<string, string>();

for (const page of pages) {
  const url = origin + page.path;
  if (documents.has(page.path)) throw new Error("Duplicate page: " + url);
  const missing = page.path === "/404.html";
  const title = escape(page.title + (page.path === "/" ? "" : " · Curu Labs"));
  const description = escape(page.description);
  const meta = [
    missing ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="${page.path.startsWith("/notes/") ? "article" : "website"}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${origin}/media/curu-labs.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Curu Labs · 测试通过了。要提 PR 吗？" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join("\n    ");
  const body = renderToString(<App page={page} />);
  const html = template.replace("<title>Curu Labs</title>", () => `<title>${title}</title>`)
    .replace("<!--page-meta-->", () => meta)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (html.match(/<h1\b/g)?.length !== 1 || !html.includes("og:title")) throw new Error("Incomplete page: " + url);
  const file = join("dist", page.path, missing ? "" : "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  documents.set(page.path, html);
  if (!missing) urls.push(`<url><loc>${url}</loc></url>`);
}

const xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
await writeFile("dist/sitemap.xml", xml + `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("\n")}</urlset>`);
const items = notes.map(note => {
  const href = origin + "/notes/" + note.slug + "/";
  return `<item><title>${escape(note.title)}</title><link>${href}</link><guid>${href}</guid>
    <description>${escape(note.summary)}</description></item>`;
});
await writeFile("dist/feed.xml", xml + `<rss version="2.0"><channel>
  <title>Curu Labs 工程手记</title><link>${origin}/#notes</link>
  <description>开发 VBot 和 VCoder Cloud 时遇到的问题和解决办法</description><language>zh-CN</language>
  ${items.join("\n  ")}
</channel></rss>`);

// Check emitted paths and anchors after every page has been written.
for (const [path, html] of documents) {
  for (const [, value] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    const url = new URL(value, origin + path);
    if (url.origin !== origin) continue;
    if (url.pathname.endsWith("/") && !documents.has(url.pathname)) throw new Error(`Broken link on ${path}: ${value}`);
    if (url.hash && !documents.get(url.pathname)?.includes(`id="${url.hash.slice(1)}"`)) {
      throw new Error(`Broken anchor on ${path}: ${value}`);
    }
    await access(join("dist", url.pathname));
  }
}
console.log("Rendered and checked", pages.length, "pages, sitemap and RSS.");
