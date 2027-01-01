"use client";

import { createContext, useContext, useEffect, useState } from "react";
import dictionary from "./dictionary";

export const LANGS = { fa: "فارسی", ar: "العربية", en: "English" };
const clean = (s) => s.replace(/\s+/g, " ").trim();
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fa");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved in LANGS) setLang(saved);
    } catch {}
  }, []);

  const changeLang = (next) => {
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
  };

  const t = (text) =>
    lang === "fa" ? text : dictionary[clean(text)]?.[lang === "en" ? 0 : 1] ?? text;

  return (
    <LanguageContext.Provider value={{ lang, dir: lang === "en" ? "ltr" : "rtl", changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

export function T({ children }) {
  return useLanguage().t(children);
}

export function LanguageSwitcher({ className = "" }) {
  const { lang, changeLang } = useLanguage();
  return (
    <select
      value={lang}
      onChange={(e) => changeLang(e.target.value)}
      aria-label="Language / زبان / اللغة"
      className={`h-10 rounded-lg border border-[#D4AF37] bg-white px-1 text-xs font-bold text-[#000080] ${className}`}
    >
      {Object.entries(LANGS).map(([code, name]) => (
        <option key={code} value={code}>{name}</option>
      ))}
    </select>
  );
}
