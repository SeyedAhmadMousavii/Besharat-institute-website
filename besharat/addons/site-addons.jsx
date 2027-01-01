
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

import {
  LanguageProvider,
  LanguageSwitcher,
} from "@/components/i18n";

import DomTranslator from "./dom-translator";
import SiteSearch from "./search";

// دکمه‌ها را بدون ویرایش هدر، داخل گروه دکمه‌های آن قرار می‌دهد
function HeaderControls() {
  const pathname = usePathname();
  const [target, setTarget] = useState(null);

  useEffect(() => {
    const find = () => {
      setTarget(
        document.querySelector("header > div > div > div:last-child")
      );
    };

    find();

    const observer = new MutationObserver(find);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [pathname]);

  return target
    ? createPortal(
        <>
          <SiteSearch />
          <LanguageSwitcher />
        </>,
        target
      )
    : null;
}

export default function SiteAddons({ children }) {
  return (
    <LanguageProvider>
      {children}
      <HeaderControls />
      <DomTranslator />
    </LanguageProvider>
  );
}
