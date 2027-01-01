
"use client";

import {
  BookOpenIcon,
  LinkIcon,
  QuestionMarkCircleIcon,
  ArrowDownOnSquareIcon,
  ChevronDoubleUpIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

import Image from "next/image";
import { T, useLanguage } from "@/components/i18n";

const clickHandler = () => {};

const links = [
  {
    name: "دپارتمان ها",
    href: "courses",
    logo: <BookOpenIcon className="h-6 w-6 text-[#D4AF37]" />,
  },
  {
    name: "امور بین الملل",
    href: "/internationalPart",
    logo: <CurrencyDollarIcon className="h-6 w-6 text-[#D4AF37]" />,
  },
  {
    name: "درباره ما",
    href: "aboutUS",
    logo: <QuestionMarkCircleIcon className="h-6 w-6 text-[#D4AF37]" />,
  },
  {
    name: "ارتباط با ما",
    href: "contact",
    logo: <LinkIcon className="h-6 w-6 text-[#D4AF37]" />,
  },
  {
    name: "رزومه اساتید",
    href: "/resume",
    logo: <UserGroupIcon className="h-6 w-6 text-[#D4AF37]" />,
  },
];

const organizationLogos = [
  {
    src: "/assets/organizations/لوگوی-وزارت-فرهنگ-و-ارشاد-اسلامی.webp",
    alt: "وزارت فرهنگ و ارشاد اسلامی",
  },
  {
    src: "/assets/organizations/لوگوی-وزارت-علوم.webp",
    alt: "وزارت علوم",
  },
  {
    src: "/assets/organizations/لوگو-وزارت-آموزش-و-پرورش.webp",
    alt: "وزارت آموزش و پرورش",
  },
  {
    src: "/assets/organizations/Nasr-Logo.webp",
    alt: "Nasr",
  },
  {
    src: "/assets/organizations/NAJA.webp",
    alt: "NAJA",
  },
  {
    src: "/assets/organizations/__جمهوری_اسلامی_ایران_وزارت_تعاون،_کار_و_رفاه_اجتماعی_.webp",
    alt: "وزارت تعاون، کار و رفاه اجتماعی",
  },
    {
    src: "/assets/organizations/1.webp",
    alt: "سازمان فنی و حرفه ای کل کشور",
  },
  {
    src: "/assets/organizations/2.webp",
    alt: "انجمن صنفی کارفرمایی",
  },
  {
    src: "/assets/organizations/3.webp",
    alt: "اداره مالیات",
  },
  {
    src: "/assets/organizations/4.webp",
    alt: "ستاد کل نیروهای مسلح",
  },
  {
    src: "/assets/organizations/5.webp",
    alt: "وزارت صنعت معدن تجارت",
  },
];

export default function Footer() {
  const { dir } = useLanguage();

  return (
    <div dir={dir} className="mt-10">

      {/* Organization Logos - Top Footer */}
      <section className="w-full overflow-hidden border-t-4 border-[#D4AF37] border-b bg-gradient-to-b from-white to-gray-50 px-4 py-8 md:py-10 hidden md:flex">
        <div className="mx-auto max-w-7xl">

          <div className="mb-7 text-center">
            <span className="text-sm font-semibold tracking-wide text-[#B8960F]">
              <T>افتخار همکاری</T>
            </span>

            <h3 className="mt-2 text-xl font-extrabold text-[#000080] md:text-2xl">
              <T>سازمان‌ها و مراجع همکار</T>
            </h3>

            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#D4AF37]" />
          </div>

          <div className="flex items-center gap-5 h-48 overflow-x-auto px-2 pb-4 scrollbar-thin scrollbar-thumb-[#D4AF37] scrollbar-track-gray-100 md:justify-center md:gap-7">
            {organizationLogos.map((item, index) => (
              <div
                key={item.src}
                className="organization-logo-card group flex h-24 w-24 min-w-24 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37] hover:shadow-[0_12px_30px_rgba(212,175,55,0.18)] md:h-28 md:w-28 md:min-w-28"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={180}
                  height={180}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                  quality={85}
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Desktop Footer */}
      <div className="hidden h-auto rounded-tl-2xl rounded-tr-2xl bg-white shadow-lg sm:flex sm:flex-row">

        <div className="container mx-auto pt-6 pb-6">

          <div className="block md:flex md:justify-around md:align-middle">

            {/* معرفی آموزشگاه */}
            <div className="flex-col justify-around align-middle">

              <div className="flex flex-col items-center justify-center lg:flex-row">

                <div className="mr-3">
                  <Image
                    src="/assets/brand_logo.webp"
                    alt="logo آموزشگاه بشارت"
                    width={128}
                    height={96}
                    className="h-auto w-[150px] object-contain"
                    quality={85}
                  />
                </div>

                <div className="mt-8 mr-4 flex-col justify-around align-middle">

                  <h2 className="text-center text-2xl font-bold text-[#000080] md:text-start sm:text-3xl">
                    <T>آموزشگاه بشــــارت</T>
                  </h2>

                  <h2 className="text-center text-lg text-[#D4AF37] md:text-start">
                    <T>کامپیوتر | حسابداری | نقشه‌کشی | ارز دیجیتال</T>
                  </h2>

                </div>
              </div>

              <div className="mt-5 w-auto p-2 md:w-full md:max-w-lg">

                <p className="mb-4 text-center text-base leading-relaxed text-[#1A1A2E] md:mb-2 md:text-start">
                  <T>{"آموزشگاه بین‌المللی بشارت، از سال ۱۳۷۹ با مدیریت و بنیان‌گذاری ساناز فراهانی، به‌عنوان مرجع تخصصی مهارت‌آموزی در کشور فعالیت می‌کند. این مجموعه با گذر از حوزه‌های بنیادین فناوری اطلاعات، حسابداری، نقشه‌کشی و بهره‌گیری از متدولوژی‌های نوین آموزشی، اکنون بر حوزه‌های استراتژیک هوش مصنوعی، بازارهای مالی بین‌المللی (فارکس، کریپتو، بورس) و مدیریت ارشد کسب‌وکار (DBA و MBA) تمرکز دارد."}</T>
                </p>

                {/* Social Media */}
                <div className="mt-4 flex justify-around">

                  {/* Instagram */}
                  <div className="inline-flex transform justify-center rounded-full p-2 text-center text-[#D4AF37] shadow-lg transition duration-200 hover:scale-125 hover:bg-[#F8F9FA]">
                    <a
                      href="https://www.instagram.com/behsratacademy"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="اینستاگرام"
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        role="img"
                        viewBox="0 0 24 24"
                        className="h-7 w-7 hover:text-[#E1306C]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                      </svg>
                    </a>
                  </div>

                  {/* WhatsApp */}
                  <div className="inline-flex transform justify-center rounded-full p-2 text-center text-[#D4AF37] shadow-lg transition duration-200 hover:scale-125 hover:bg-[#F8F9FA]">
                    <a
                      href="https://wa.me/989302758881?text=test"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="واتساپ"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-7 w-7 hover:text-[#25D366]"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </a>
                  </div>

                  {/* Telegram */}
                  <div className="inline-flex transform justify-center rounded-full p-2 text-center text-[#D4AF37] shadow-lg transition duration-200 hover:scale-125 hover:bg-[#F8F9FA]">
                    <a
                      href="https://t.me/besharatacademy"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="تلگرام"
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        role="img"
                        viewBox="0 0 24 24"
                        className="h-7 w-7 hover:text-[#26A5E4]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                      </svg>
                    </a>
                  </div>

                  {/* Aparat */}
                  <div className="inline-flex transform justify-center rounded-full p-2 text-center text-[#D4AF37] shadow-lg transition duration-200 hover:scale-125 hover:bg-[#F8F9FA]">
                    <a
                      href="https://www.aparat.com/besharatacademy"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="آپارات"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-7 w-7 hover:text-[#E50010]"
                        fill="currentColor"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                      </svg>
                    </a>
                  </div>

                </div>
              </div>
            </div>

            {/* Site Links */}
            <div>
              <div className="w-full py-4">
                <div className="flex flex-col gap-4">

                  <h2 className="border-b-2 border-[#D4AF37] pb-4 text-center text-2xl font-bold text-[#000080]">
                    <T>بخش‌های سایت</T>
                  </h2>

                  {links.map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      className="flex cursor-pointer justify-center gap-x-2 rounded-xl pr-3 transition-colors hover:text-[#000080] md:justify-start md:p-1"
                    >
                      {link.logo}

                      <h2 className="text-lg text-[#1A1A2E] transition-colors hover:text-[#000080]">
                        <T>{link.name}</T>
                      </h2>
                    </a>
                  ))}

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="block sm:hidden">

        <div className="fixed bottom-4 left-1/2 z-50 h-16 w-full max-w-lg -translate-x-1/2 overflow-hidden rounded-full border border-[#D4AF37] bg-white shadow-lg">

          <div className="mx-auto grid h-full max-w-lg grid-cols-5">

            <button
              data-tooltip-target="tooltip-home"
              type="button"
              className="inline-flex flex-col items-center justify-center rounded-l-full px-5 transition-colors hover:bg-[#F8F9FA]"
            >
              <a
                href="./courses"
                className="text-[#1A1A2E] transition-colors hover:text-[#D4AF37]"
              >
                <BookOpenIcon className="h-8 w-8" />
              </a>
            </button>

            <div
              id="tooltip-home"
              role="tooltip"
              className="tooltip invisible absolute z-10 inline-block rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-300"
            />

            <button
              data-tooltip-target="tooltip-wallet"
              type="button"
              className="inline-flex flex-col items-center justify-center px-5 transition-colors hover:bg-[#F8F9FA]"
            >
              <a
                href="./aboutUs"
                className="text-[#1A1A2E] transition-colors hover:text-[#D4AF37]"
              >
                <QuestionMarkCircleIcon className="h-8 w-8" />
              </a>
            </button>

            <div className="flex items-center justify-center">

              <button
                data-tooltip-target="tooltip-new"
                type="button"
                onClick={clickHandler}
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#000080] font-medium shadow-md transition-colors hover:bg-[#B8960F] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/50"
              >
                <a href="#top">
                  <ChevronDoubleUpIcon className="h-7 w-7 text-[#D4AF37]" />
                </a>
              </button>

            </div>

            <div
              id="tooltip-new"
              role="tooltip"
              className="tooltip invisible absolute z-10 inline-block rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-300"
            />

            <button
              data-tooltip-target="tooltip-settings"
              type="button"
              className="inline-flex flex-col items-center justify-center px-5 transition-colors hover:bg-[#F8F9FA]"
            >
              <a
                href="contact"
                className="text-[#1A1A2E] transition-colors hover:text-[#D4AF37]"
              >
                <ArrowDownOnSquareIcon className="h-8 w-8" />
              </a>
            </button>

            <div
              id="tooltip-settings"
              role="tooltip"
              className="tooltip invisible absolute z-10 inline-block rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-300"
            />

            <button
              data-tooltip-target="tooltip-profile"
              type="button"
              className="inline-flex flex-col items-center justify-center rounded-r-full px-5 transition-colors hover:bg-[#F8F9FA]"
            >
              <a
                href="resume"
                className="text-[#1A1A2E] transition-colors hover:text-[#D4AF37]"
              >
                <UserGroupIcon className="h-8 w-8" />
              </a>
            </button>

            <div
              id="tooltip-profile"
              role="tooltip"
              className="tooltip invisible absolute z-10 inline-block rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-300"
            />

          </div>
        </div>
      </div>

    </div>
  );
}
