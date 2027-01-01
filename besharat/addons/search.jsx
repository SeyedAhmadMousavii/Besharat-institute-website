
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

import { useLanguage } from "@/components/i18n";
import pages from "./pages.json";

const normalize = (s = "") =>
  s
    .toLowerCase()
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const toggle = () => {
    setOpen((prev) => !prev);
    setQuery("");
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
      }

      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKey);

    return () =>
      window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const words = normalize(query)
    .split(" ")
    .filter(Boolean);

  const results = words.length
    ? pages
        .map((p) => {
          const title = normalize(p.title);
          const all = `${title} ${normalize(p.keywords)}`;

          if (!words.every((w) => all.includes(w))) {
            return null;
          }

          return {
            ...p,
            score: words.filter((w) => title.includes(w)).length,
          };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (results.length > 0) {
      router.push(results[0].href);
      close();
    }
  };

  return (
    <>
      {/* Search Button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={t("جستجو")}
        aria-expanded={open}
        className="
          relative z-10
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-lg border border-[#D4AF37]
          bg-[#000080] text-[#D4AF37]
          shadow-md
          transition-all duration-200
          hover:bg-[#D4AF37]
          hover:text-[#000080]
          focus:outline-none
          focus:ring-2 focus:ring-[#D4AF37]
        "
      >
        {open ? (
          <XMarkIcon className="h-6 w-6" />
        ) : (
          <MagnifyingGlassIcon className="h-5 w-5" />
        )}
      </button>

      {/* Search Portal */}
      {mounted && open &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 z-[999999]"
          >
            {/* Background */}
            <div
              onClick={close}
              className="
                absolute inset-0
                bg-[#000080]/35
                backdrop-blur-[2px]
              "
            />

            {/* Search Box */}
            <section
              id="site-search-panel"
              className="
                absolute
                top-[110px]
                left-0 right-0
                z-[1000000]
                mx-auto
                flex flex-col
                w-[calc(100%-24px)]
                max-w-3xl
                max-h-[calc(100dvh-130px)]
                overflow-hidden
                rounded-2xl
                border-2 border-[#D4AF37]
                bg-white
                p-5 sm:p-7
                shadow-2xl
              "
            >
              {/* Header */}
              <div className="
                mb-5 flex shrink-0
                items-center justify-between
              ">
                <div>
                  <h2 className="
                    text-xl font-extrabold
                    text-[#000080]
                  ">
                    {t("جستجو در سایت")}
                  </h2>

                  <p className="
                    mt-1 text-xs text-gray-500
                  ">
                    {t("عبارت مورد نظر خود را وارد کنید")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={close}
                  aria-label={t("بستن")}
                  className="
                    flex h-10 w-10
                    shrink-0 items-center
                    justify-center
                    rounded-full
                    bg-gray-100 text-gray-700
                    transition
                    hover:bg-red-100
                    hover:text-red-600
                  "
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Search Input */}
              <form
                onSubmit={handleSubmit}
                role="search"
                className="relative shrink-0"
              >
                <MagnifyingGlassIcon
                  className="
                    absolute right-4 top-1/2
                    h-5 w-5
                    -translate-y-1/2
                    text-[#D4AF37]
                  "
                />

                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("جستجو در سایت...")}
                  className="
                    w-full rounded-xl
                    border-2 border-[#D4AF37]
                    bg-white
                    py-4 pr-12 pl-4
                    text-sm text-[#000080]
                    outline-none
                    transition-all
                    placeholder:text-gray-400
                    focus:ring-4
                    focus:ring-[#D4AF37]/20
                  "
                />
              </form>

              {/* Results */}
              {words.length > 0 && (
                <div className="
                  mt-5 flex
                  min-h-0 flex-1
                  flex-col
                ">
                  <p className="
                    mb-3 shrink-0
                    text-sm font-bold
                    text-[#000080]
                  ">
                    {t("نتایج جستجو")} ({results.length})
                  </p>

                  {results.length > 0 ? (
                    <ul className="
                      min-h-0
                      max-h-[45vh]
                      flex-1
                      space-y-2
                      overflow-y-auto
                      overscroll-contain
                      pr-1 pb-2
                    ">
                      {results.map((p) => (
                        <li key={p.href}>
                          <Link
                            href={p.href}
                            onClick={close}
                            className="
                              block rounded-xl
                              border border-gray-200
                              bg-gray-50 p-4
                              text-sm font-bold
                              text-[#000080]
                              transition-all
                              hover:border-[#D4AF37]
                              hover:bg-yellow-50
                            "
                          >
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="
                      rounded-xl
                      bg-gray-50 p-5
                      text-center
                      text-sm text-gray-500
                    ">
                      <MagnifyingGlassIcon
                        className="
                          mx-auto mb-3
                          h-8 w-8 text-gray-300
                        "
                      />

                      {t("نتیجه‌ای پیدا نشد")}
                    </div>
                  )}
                </div>
              )}

              {/* Footer */}
              <div className="
                mt-5 shrink-0
                border-t border-gray-100
                pt-4 text-left
              ">
                <button
                  type="button"
                  onClick={close}
                  className="
                    text-sm font-bold
                    text-[#000080]
                    transition
                    hover:text-[#D4AF37]
                  "
                >
                  {t("بستن جستجو")} ×
                </button>
              </div>

            </section>
          </div>,
          document.body
        )
      }
    </>
  );
}
