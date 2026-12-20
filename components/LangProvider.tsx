"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { UiLang } from "@/lib/types";
import { t as tr } from "@/lib/i18n";

const Ctx = createContext<{ lang: UiLang; setLang: (l: UiLang) => void; t: (k: string) => string }>({
  lang: "en",
  setLang: () => {},
  t: (k) => tr("en", k),
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<UiLang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("nyota-lang");
    if (saved === "hi" || saved === "en") setLangState(saved);
  }, []);
  const setLang = (l: UiLang) => {
    setLangState(l);
    localStorage.setItem("nyota-lang", l);
    document.documentElement.lang = l;
  };
  return <Ctx.Provider value={{ lang, setLang, t: (k) => tr(lang, k) }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
