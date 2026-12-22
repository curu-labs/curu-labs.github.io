import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderToString } from "react-dom/server";
import App, { pages } from "./App";
import { getNotes } from "./data/notes";
import { language } from "./i18n";
import { languages, localizedPath, pathLanguage } from "./locale";

const origin = "https://curu-labs.ai";
const template = await readFile("dist/index.html", "utf8");
const escape = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const urls: string[] = [];
const documents = new Map<string, string>();

for (const page of pages) {
  const { t, href } = language(page.lang);
  const url = origin + page.path;
  if (documents.has(page.path)) throw new Error("Duplicate page: " + url);
  const missing = page.basePath === "/404.html";
  const title = escape(page.title + (page.basePath === "/" ? "" : " · Curu Labs"));
  const description = escape(page.description);
  const alternates = languages.map(code =>
    `<link rel="alternate" hreflang="${code}" href="${origin}${localizedPath(page.basePath, code)}" />`);
  const meta = [
    ...(missing ? ['<meta name="robots" content="noindex" />'] : [
      `<link rel="canonical" href="${url}" />`,
      ...alternates,
      `<link rel="alternate" hreflang="x-default" href="${origin}${page.basePath}" />`,
    ]),
    `<link rel="alternate" type="application/rss+xml" title="Curu Labs ${t("工程手记", "Engineering Notes")}" href="${href("/feed.xml")}" />`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="${page.basePath.startsWith("/notes/") ? "article" : "website"}" />`,
    `<meta property="og:locale" content="${t("zh_CN", "en_US")}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${origin}/media/${t("curu-labs.png", "curu-labs-en.png")}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="Curu Labs · ${t("人和 AI，也能有默契吗？", "Can people and AI work in sync?")}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join("\n    ");
  const body = renderToString(<App page={page} />);
  const html = template.replace('<html lang="zh-CN">', `<html lang="${page.lang}">`)
    .replace("<title>Curu Labs</title>", () => `<title>${title}</title>`)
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
for (const lang of languages) {
  const { t, href } = language(lang);
  const items = getNotes(lang).map(note => {
    const url = origin + href("/notes/" + note.slug + "/");
    return `<item><title>${escape(note.title)}</title><link>${url}</link><guid>${url}</guid>
      <description>${escape(note.summary)}</description></item>`;
  });
  await writeFile(join("dist", href("/feed.xml")), xml + `<rss version="2.0"><channel>
    <title>Curu Labs ${t("工程手记", "Engineering Notes")}</title><link>${origin}${href("/#notes")}</link>
    <description>${t("开发 VBot 和 VCoder Cloud 时遇到的问题和解决办法", "Notes on building VBot and VCoder Cloud")}</description><language>${lang}</language>
    ${items.join("\n  ")}
  </channel></rss>`);
}

// Check both destinations and the language of the links in the rendered pages.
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
  for (const [tag, value] of html.matchAll(/<a [^>]*?href="([^"]+)"[^>]*>/g)) {
    const url = new URL(value, origin + path);
    if (url.origin !== origin) continue;
    const expected = tag.match(/hrefLang="([^"]+)"/i)?.[1] ?? pathLanguage(path);
    if (pathLanguage(url.pathname) !== expected) throw new Error(`Wrong link language on ${path}: ${value}`);
  }
}
console.log("Rendered and checked", pages.length, "pages, sitemap and RSS.");
