
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  GlobeAltIcon,
  ChevronDownIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";

import dictionary from "./dictionary";

export const LANGS = {
  fa: "فارسی",
  ar: "العربية",
  en: "English",
};

const clean = (s) => s.replace(/\s+/g, " ").trim();

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fa");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");

      if (saved in LANGS) {
        setLang(saved);
      }
    } catch {}
  }, []);

  const changeLang = (next) => {
    if (!LANGS[next]) return;

    setLang(next);

    try {
      localStorage.setItem("lang", next);
    } catch {}
  };

  const t = (text) =>
    lang === "fa"
      ? text
      : dictionary[clean(text)]?.[lang === "en" ? 0 : 1] ?? text;

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: lang === "en" ? "ltr" : "rtl",
        changeLang,
        t,
      }}
    >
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

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState(null);

  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const languages = [
    { code: "fa", name: "فارسی", short: "FA" },
    { code: "en", name: "English", short: "EN" },
    { code: "ar", name: "العربية", short: "AR" },
  ];

  const selected = languages.find((item) => item.code === lang);

  useEffect(() => {
    setMounted(true);
  }, []);

  // محاسبه موقعیت منو بر اساس موقعیت واقعی دکمه
  useEffect(() => {
    if (!open || !mounted) return;

    const updatePosition = () => {
      if (!buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const menuWidth = Math.min(160, viewportWidth - 16);
      const menuHeight = 160;

      // جلوگیری از خروج منو از چپ و راست صفحه
      const left = Math.max(
        8,
        Math.min(
          rect.right - menuWidth,
          viewportWidth - menuWidth - 8
        )
      );

      // اگر فضای پایین کافی نباشد، منو از بالا باز می‌شود
      const openUpward =
        rect.bottom + menuHeight + 8 > viewportHeight &&
        rect.top > menuHeight + 8;

      const top = openUpward
        ? rect.top - menuHeight - 8
        : Math.min(
            rect.bottom + 8,
            viewportHeight - menuHeight - 8
          );

      setPosition({
        top: Math.max(8, top),
        left,
        width: menuWidth,
      });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, mounted]);

  // بستن منو با کلیک خارج از آن یا فشردن Escape
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event) => {
      if (
        !wrapperRef.current?.contains(event.target) &&
        !menuRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className={`relative z-50 inline-flex ${className}`}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Change language"
        aria-expanded={open}
        aria-haspopup="listbox"
        className="
          group flex h-10 items-center gap-2 rounded-xl
          border border-[#D4AF37]/70 bg-[#000080]
          px-3 text-white shadow-md shadow-[#000080]/10
          transition-all duration-200
          hover:border-[#D4AF37] hover:bg-[#08086F]
          hover:shadow-lg hover:shadow-[#000080]/20
          active:scale-95
          focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40
        "
      >
        <GlobeAltIcon className="h-5 w-5 text-[#D4AF37]" />

        <span className="text-xs font-extrabold tracking-wide">
          {selected?.short}
        </span>

        <ChevronDownIcon
          className={`h-4 w-4 text-[#D4AF37] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open &&
        mounted &&
        position &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label="Select language"
            dir="rtl"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: position.width,
              zIndex: 99999,
              maxHeight: "calc(100vh - 16px)",
            }}
            className="
              overflow-y-auto rounded-xl
              border border-[#D4AF37]/40 bg-white
              p-1.5 shadow-xl shadow-[#000080]/15
              animate-in fade-in slide-in-from-top-2 duration-200
            "
          >
            <div className="px-3 py-2 text-[10px] font-bold text-gray-400">
              انتخاب زبان / Language
            </div>

            {languages.map((item) => {
              const active = lang === item.code;

              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    changeLang(item.code);
                    setOpen(false);
                  }}
                  className={`
                    flex w-full items-center justify-between
                    rounded-lg px-3 py-2.5 text-sm
                    transition-all duration-150
                    ${
                      active
                        ? "bg-[#000080] font-bold text-white"
                        : "text-[#000080] hover:bg-[#F8F5E9]"
                    }
                  `}
                >
                  <span>{item.name}</span>

                  <span className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold ${
                        active
                          ? "text-[#D4AF37]"
                          : "text-gray-400"
                      }`}
                    >
                      {item.short}
                    </span>

                    {active && (
                      <CheckIcon className="h-4 w-4 text-[#D4AF37]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}
