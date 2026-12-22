export const languages = ["zh-CN", "en"] as const;
export type Language = typeof languages[number];

export function pathLanguage(path: string): Language {
  return /^\/en(?:\/|$)/.test(path) ? "en" : "zh-CN";
}

// Page paths in the source are root-relative and do not include the locale.
export function localizedPath(path: string, lang: Language) {
  return lang === "en" ? "/en" + path : path;
}
