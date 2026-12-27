import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translate, resolveLanguage, type Language } from "@/lib/translations";

const LanguageContext = createContext({
  language: "pt" as Language,
  setLanguage: (_language: Language) => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt");
  useEffect(() => {
    try { setLanguage(resolveLanguage(sessionStorage.getItem("nicioso-language"))); } catch { /* Storage may be blocked. */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : language;
  }, [language]);

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    try { sessionStorage.setItem("nicioso-language", next); } catch { /* Switching still works without storage. */ }
  };

  return <LanguageContext.Provider value={{ language, setLanguage: changeLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  return { ...context, t: (text: string) => translate(text, context.language) };
}

export function T({ text }: { text: string }) {
  const { t } = useLanguage();
  return <>{t(text)}</>;
}
/** Fixa um idioma para um trecho (a proposta comercial é só em português). */
export function FixedLanguage({ language, children }: { language: Language; children: ReactNode }) {
  return <LanguageContext.Provider value={{ language, setLanguage: () => {} }}>{children}</LanguageContext.Provider>;
}
