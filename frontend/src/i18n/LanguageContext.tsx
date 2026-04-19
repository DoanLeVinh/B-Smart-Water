import React, { createContext, useContext, useState, useCallback } from "react";
import vi from "./vi";
import en from "./en";
import type { TranslationSchema } from "./vi";

type Lang = "vi" | "en";

interface LanguageContextType {
  lang: Lang;
  t: TranslationSchema;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "vi",
  t: vi,
  setLang: () => {},
  toggleLang: () => {},
});

const translations: Record<Lang, TranslationSchema> = { vi, en };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("vi");

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang);
    document.documentElement.lang = newLang;
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "vi" ? "en" : "vi";
      document.documentElement.lang = next;
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
