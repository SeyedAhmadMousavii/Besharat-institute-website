
"use client";

import React, { useEffect, useState } from "react";

import {
  BookOpenIcon,
  LinkIcon,
  QuestionMarkCircleIcon,
  XMarkIcon,
  Bars3Icon,
  ArrowRightOnRectangleIcon,
  ShoppingCartIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";

import {
  KeyIcon,
  UserIcon,
} from "@heroicons/react/24/solid";

import Link from "next/link";
import Image from "next/image";

import {
  Button,
  IconButton,
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
} from "@material-tailwind/react";

import {
  T,
  useLanguage,
} from "@/components/i18n";
import useAuth from "@/hooks/useAuth";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "دپارتمان‌ها",
    href: "/courses",
    logo: BookOpenIcon,
  },
  {
    name: "امور بین الملل",
    href: "/internationalPart",
    logo: CurrencyDollarIcon,
  },
  {
    name: "دیپلم",
    href: "/DiplomaPage",
    logo: AcademicCapIcon,
  },
  {
    name: "رزومه اساتید",
    href: "/resume",
    logo: UserGroupIcon,
  },
  {
    name: "بورس و سرمایه گذاری",
    href: "/cryptoCurrency",
    logo: ClipboardDocumentListIcon,
  },
  {
    name: "درباره ما",
    href: "/aboutUs",
    logo: QuestionMarkCircleIcon,
  },
  {
    name: "ارتباط با ما",
    href: "/contact",
    logo: LinkIcon,
  },
];

const isActiveLink = (pathname, href) => {
  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
};

const DesktopNav = ({ links, pathname }) => {
  return (
    <nav className="hidden lg:flex items-center justify-center gap-1">
      {links.map((link) => {
        const Icon = link.logo;
        const active = isActiveLink(
          pathname,
          link.href
        );

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`
              relative flex items-center gap-1.5
              rounded-lg px-3 py-2.5
              text-sm font-bold
              transition-all duration-200
              ${
                active
                  ? "bg-[#000080] text-[#D4AF37] shadow-md"
                  : "text-[#000080] hover:bg-[#000080] hover:text-[#D4AF37]"
              }
            `}
          >
            <Icon className="h-5 w-5 text-[#D4AF37]" />

            <span>
              <T>{link.name}</T>
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

const MobileNav = ({
  links,
  closeMenu,
  pathname,
}) => {
  return (
    <div
      className="
        lg:hidden border-t border-[#D4AF37]/50
        bg-[#000080] px-4 py-4 shadow-xl
      "
    >
      <nav className="mx-auto grid max-w-3xl grid-cols-1 gap-2 sm:grid-cols-2">
        {links.map((link) => {
          const Icon = link.logo;

          const active = isActiveLink(
            pathname,
            link.href
          );

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`
                flex items-center gap-3
                rounded-xl px-4 py-3
                transition-all
                ${
                  active
                    ? "bg-[#D4AF37] text-[#000080]"
                    : "text-white hover:bg-white/10"
                }
              `}
            >
              <Icon className="h-5 w-5 text-[#D4AF37]" />

              <span className="text-sm font-bold">
                <T>{link.name}</T>
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default function Header() {
  const auth = useAuth();
  const pathname = usePathname();

  const { t, dir } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [buttonIdsLength, setButtonIdsLength] =
    useState(0);

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const updateCartCount = () => {
      const storedArray =
        localStorage.getItem("buttonIds");

      if (!storedArray) {
        setButtonIdsLength(0);
        return;
      }

      try {
        const parsedArray = JSON.parse(storedArray);

        setButtonIdsLength(
          Array.isArray(parsedArray)
            ? parsedArray.length
            : 0
        );
      } catch {
        setButtonIdsLength(0);
      }
    };

    updateCartCount();

    window.addEventListener(
      "storage",
      updateCartCount
    );

    window.addEventListener(
      "cartUpdated",
      updateCartCount
    );

    return () => {
      window.removeEventListener(
        "storage",
        updateCartCount
      );

      window.removeEventListener(
        "cartUpdated",
        updateCartCount
      );
    };
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  return (
    <header
      dir={dir}
      className="
        sticky top-0 inset-x-0 z-50 w-full
        border-b-[3px] border-[#D4AF37]
        bg-white
        shadow-[0_3px_15px_rgba(0,0,128,0.12)]
      "
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 lg:px-7">
        <div
          className="
            flex min-h-[68px] items-center
            justify-between gap-2
            lg:min-h-[76px] lg:gap-3
          "
        >
          {/* Logo and Mobile Menu */}

          <div className="flex shrink-0 items-center">
            <Link
              href="/"
              aria-label={t("صفحه اصلی بشارت")}
            >
              <Image
                src="/assets/brand_logo.webp"
                alt={t("آموزشگاه بشارت")}
                width={170}
                height={60}
                priority
                quality={90}
                className="hidden w-[100px] -my-4 lg:block xl:w-[120px]"
              />

              <Image
                src="/assets/brand_purelogo.webp"
                alt={t("لوگوی بشارت")}
                width={50}
                height={50}
                priority
                unoptimized
                className="h-11 w-11 object-contain lg:hidden"
              />
            </Link>

            <div className="lg:hidden -mr-2">
              <IconButton
                variant="text"
                size="lg"
                onClick={() =>
                  setIsOpen((previous) => !previous)
                }
                className="
                  rounded-lg text-[#000080]
                  hover:bg-[#D4AF37]/20
                "
                aria-label={t("منو")}
              >
                {isOpen ? (
                  <XMarkIcon className="h-7 w-7" />
                ) : (
                  <Bars3Icon className="h-7 w-7" />
                )}
              </IconButton>
            </div>
          </div>

          {/* Desktop Navigation */}

          <div className="flex min-w-0 flex-1 justify-center">
            <DesktopNav
              links={links}
              pathname={pathname}
            />
          </div>

          {/* Header Actions */}

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Search and Language */}

            {/* User Account */}

            {auth.loggedIn ? (
              <Menu placement="bottom-end">
                <MenuHandler>
                  <Button
                    className="
                      flex h-10 min-w-10 items-center
                      justify-center rounded-lg
                      border border-[#D4AF37]
                      bg-[#000080] p-2 shadow-md
                      hover:bg-[#B8960F]
                    "
                  >
                    <UserIcon className="h-6 w-6 text-[#D4AF37]" />
                  </Button>
                </MenuHandler>

                <MenuList
                  dir={dir}
                  className="
                    min-w-[180px] rounded-xl
                    border border-[#D4AF37]/40
                    font-fa
                  "
                >
                  <MenuItem className="text-center font-bold text-[#000080]">
                    {auth.profile?.username}
                  </MenuItem>

                  <MenuItem className="flex items-center justify-end gap-2">
                    <T>حساب کاربری</T>
                    <UserIcon className="h-5 w-5 text-[#000080]" />
                  </MenuItem>

                  <MenuItem className="flex items-center justify-end gap-2 text-red-500">
                    <T>خروج</T>
                    <KeyIcon className="h-5 w-5" />
                  </MenuItem>
                </MenuList>
              </Menu>
            ) : (
              <Link href="/auth/login/">
                <Button
                  className="
                    flex h-10 items-center gap-2
                    whitespace-nowrap rounded-lg
                    border border-[#D4AF37]
                    bg-[#000080] px-2.5 sm:px-4
                    text-[#D4AF37] shadow-md
                    transition-all duration-300
                    hover:bg-[#D4AF37]
                    hover:text-[#000080]
                    normal-case
                    md:mr-0 -mr-5
                  "
                >
                  <ArrowRightOnRectangleIcon className="h-5 w-5" />

                  <span className="text-[11px] font-bold sm:text-sm">
                    <T>ورود / ثبت‌نام</T>
                  </span>
                </Button>
              </Link>
            )}

            {/* Shopping Cart */}

            <div className="relative shrink-0">
              <IconButton
                variant="filled"
                size=""
                aria-label={t("سبد خرید")}
                className="
                  group rounded-lg border
                  border-[#D4AF37] bg-[#000080]
                  shadow-md transition-all
                  hover:bg-[#B8960F]
                "
              >
                <ShoppingCartIcon
                  className="
                    h-6 w-6 text-[#D4AF37]
                    group-hover:text-[#000080]
                  "
                />
              </IconButton>

              <span
                className="
                  absolute -left-1.5 -top-1.5
                  flex h-5 min-w-5 items-center
                  justify-center rounded-full
                  border-2 border-white
                  bg-red-600 px-1
                  text-[11px] font-bold text-white
                "
              >
                {buttonIdsLength}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}

      {isOpen && (
        <MobileNav
          links={links}
          closeMenu={closeMenu}
          pathname={pathname}
        />
      )}
    </header>
  );
}
