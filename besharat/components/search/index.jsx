"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowLeftIcon,
  CommandLineIcon,
  DocumentMagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useLanguage } from "@/components/i18n";
import pages from "./pages.json";

const normalize = (s) =>
  s.toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/[\u200c\u0640]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export default function SiteSearch() {
  const { t, dir } = useLanguage();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);

      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const words = normalize(query).split(" ").filter(Boolean);

  const results = words.length
    ? pages
        .map((p) => {
          const title = normalize(p.title);
          const all = `${title} ${normalize(p.keywords)}`;

          if (!words.every((w) => all.includes(w))) return null;

          return {
            ...p,
            score: words.filter((w) => title.includes(w)).length,
          };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
    : [];

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (results[0]) {
      router.push(results[0].href);
      close();
    }
  };

  return (
    <>
      {/* Search Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("جستجو")}
        aria-expanded={open}
        className={`
          group relative flex h-10 w-10 shrink-0
          items-center justify-center overflow-hidden
          rounded-xl border border-[#D4AF37]/60
          bg-[#000080]/[0.045]
          text-[#000080]
          transition-all duration-300
          hover:-translate-y-0.5
          hover:border-[#D4AF37]
          hover:bg-[#000080]
          hover:text-[#D4AF37]
          hover:shadow-[0_5px_15px_rgba(0,0,128,0.16)]
          active:scale-95
        `}
      >
        <MagnifyingGlassIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />

        <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#D4AF37] transition-all duration-300 group-hover:w-2/3" />
      </button>

      {/* Search Overlay */}
      {open && (
        <div
          dir={dir}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#020621]/65 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.3)] animate-[searchAppear_0.25s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#000080]/10">
                  <MagnifyingGlassIcon className="h-5 w-5 text-[#000080]" />
                </div>

                <div>
                  <h3 className="text-sm font-black text-[#000080]">
                    {t("جستجوی هوشمند")}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-gray-500">
                    {t("جستجو در تمام بخش‌های وب‌سایت")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label={t("بستن")}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 transition hover:bg-red-50 hover:text-red-500"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Search Input */}
            <form onSubmit={handleSubmit} role="search" className="p-5">
              <div className="group flex items-center gap-3 rounded-xl border border-[#000080]/20 bg-[#F7F8FC] px-4 transition-all duration-300 focus-within:border-[#D4AF37] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(212,175,55,0.13)]">
                <MagnifyingGlassIcon className="h-5 w-5 shrink-0 text-[#000080]/60 transition-colors group-focus-within:text-[#D4AF37]" />

                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("دنبال چه چیزی می‌گردید؟")}
                  className="h-14 w-full bg-transparent text-sm font-medium text-[#000080] outline-none placeholder:text-gray-400"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-gray-400 transition hover:text-red-500"
                    aria-label={t("پاک کردن")}
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                )}

                <button
                  type="submit"
                  disabled={!results.length}
                  className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#000080] px-3 text-xs font-bold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#000080] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>{t("جستجو")}</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Results */}
              <div className="mt-5">
                {words.length > 0 ? (
                  <>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#000080]">
                        {t("نتایج جستجو")}
                      </span>

                      <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-1 text-[10px] font-bold text-[#8A6D0B]">
                        {results.length} {t("نتیجه")}
                      </span>
                    </div>

                    {results.length ? (
                      <ul className="max-h-[45vh] space-y-2 overflow-y-auto">
                        {results.map((p) => (
                          <li key={p.href}>
                            <Link
                              href={p.href}
                              onClick={close}
                              className="group flex items-center justify-between rounded-xl border border-transparent bg-[#F7F8FC] px-4 py-3 transition-all duration-200 hover:border-[#D4AF37]/50 hover:bg-[#000080]/[0.045]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#000080] shadow-sm transition group-hover:bg-[#000080] group-hover:text-[#D4AF37]">
                                  <DocumentMagnifyingGlassIcon className="h-5 w-5" />
                                </div>

                                <span className="truncate text-sm font-bold text-[#000080]">
                                  {p.title}
                                </span>
                              </div>

                              <ArrowLeftIcon className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:-translate-x-1 group-hover:text-[#D4AF37]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex flex-col items-center justify-center rounded-xl bg-[#F7F8FC] py-10 text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                          <MagnifyingGlassIcon className="h-6 w-6 text-gray-400" />
                        </div>

                        <p className="text-sm font-bold text-[#000080]">
                          {t("نتیجه‌ای پیدا نشد")}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {t("عبارت دیگری را امتحان کنید")}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                 ""
                )}
              </div>
            </form>

            {/* Footer */}
            <div className="flex items-center justify-center gap-2 border-t border-gray-100 bg-[#FAFAFC] px-5 py-3">
              <div className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              <span className="text-[10px] font-medium text-gray-400">
                {t("آموزشگاه بین‌المللی بشارت")}
              </span>
            </div>

            <div className="h-[3px] w-full bg-gradient-to-l from-[#000080] via-[#D4AF37] to-[#000080]" />
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes searchAppear {
          from {
            opacity: 0;
            transform: translateY(-12px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
}