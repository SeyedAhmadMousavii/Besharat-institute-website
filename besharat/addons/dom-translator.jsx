"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/i18n";
import home from "./home.json";
import site from "./site.json";
import translations from "./translations";
import common from "@/components/i18n/dictionary";

const ATTRS = ["placeholder", "alt", "title", "aria-label"];
const clean = (s) => s.replace(/\s+/g, " ").trim();
// متن اصلی و ترجمه‌ی هر گره را نگه می‌دارد تا برگشت به فارسی دقیق باشد
const store = new WeakMap();

function swap(node, key, read, write, index) {
  const saved = store.get(node) ?? {};
  const current = read();
  const entry = saved[key];
  const original = entry && current === entry.out ? entry.original : current;
  const text = clean(original);
  // همه‌ی ترجمه‌ها در تمام صفحه‌ها اعمال می‌شوند
  const found = index === null ? null : common[text] ?? home[text] ?? site[text] ?? translations[text];
  const out = found ? original.match(/^\s*/)[0] + found[index] + original.match(/\s*$/)[0] : original;
  saved[key] = { original, out };
  store.set(node, saved);
  if (out !== current) write(out);
}

function translate(index) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const parent = n.parentElement;
    if (!parent || parent.closest("script, style")) continue;
    // مقدار ارسالی فرم با ترجمه عوض نشود
    if (parent.tagName === "OPTION" && !parent.hasAttribute("value")) parent.setAttribute("value", n.nodeValue);
    swap(n, "text", () => n.nodeValue, (v) => (n.nodeValue = v), index);
  }
  document.body.querySelectorAll("[placeholder], [alt], [title], [aria-label]").forEach((el) => {
    ATTRS.filter((a) => el.hasAttribute(a)).forEach((a) =>
      swap(el, a, () => el.getAttribute(a), (v) => el.setAttribute(a, v), index)
    );
  });
}

export default function DomTranslator() {
  const { lang } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const index = lang === "fa" ? null : lang === "en" ? 0 : 1;
    const ltr = lang === "en";
    const targets = '[dir="rtl"]';
    document.documentElement.lang = lang;
    const flipped = new Set();

    const run = () => {
      observer.disconnect();
      translate(index);
      if (ltr) {
        document.querySelectorAll(targets).forEach((el) => {
          el.setAttribute("dir", "ltr");
          flipped.add(el);
        });
      }
      observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS, "dir"] });
    };
    const observer = new MutationObserver(run);
    run();

    return () => {
      observer.disconnect();
      flipped.forEach((el) => el.setAttribute("dir", "rtl"));
    };
  }, [lang, pathname]);

  return null;
}
