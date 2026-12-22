import { createContext, useContext } from "react";
import { localizedPath, type Language } from "./locale";

export type { Language };
export const LanguageContext = createContext<Language>("zh-CN");

export function language(lang: Language) {
  const en = lang === "en";
  return {
    lang, en,
    t: (chinese: string, english: string) => en ? english : chinese,
    href: (path: string) => localizedPath(path, lang),
  };
}

export function useLanguage() {
  return language(useContext(LanguageContext));
}
