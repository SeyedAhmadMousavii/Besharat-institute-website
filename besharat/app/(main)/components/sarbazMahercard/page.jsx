
import Link from "next/link";
import Image from "next/image";
import {
  AcademicCapIcon,
  CheckBadgeIcon,
  BriefcaseIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

export default function SarbazMaherBanner() {
  return (
    <section dir="rtl" className="mx-4 my-8">
      <div className="max-w-7xl mx-auto rounded-2xl shadow-xl overflow-hidden bg-white border border-[#E8E8F0]">
        <div className="flex flex-col-reverse md:flex-row-reverse items-center">

          <div className="flex-1 p-6 md:p-8 text-[#1A1A2E]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 text-[#8A6D00] px-4 py-2 text-sm font-bold mb-4">
              <CheckBadgeIcon className="w-5 h-5" />
              طرح مهارت‌آموزی سرباز ماهر
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#D4AF37] leading-relaxed">
              سربازی را به فرصتی برای ساختن آینده شغلی خود تبدیل کنید!
            </h2>

            <p className="leading-8 mt-4 text-[#1A1A2E] text-justify">
              طرح «سرباز ماهر» فرصتی ارزشمند برای جوانان مشمول خدمت سربازی
              است تا پیش از اعزام به خدمت، با فراگیری مهارت‌های تخصصی و
              کاربردی، توانمندی‌های فردی و حرفه‌ای خود را ارتقا دهند و برای
              ورود موفق‌تر به بازار کار آماده شوند.
            </p>

            <p className="leading-8 mt-3 text-[#1A1A2E] text-justify">
              این طرح با هدف توسعه مهارت‌آموزی، افزایش اشتغال‌پذیری و
              توانمندسازی جوانان اجرا می‌شود و برای مشمولان واجد شرایط،
              امکان بهره‌مندی از مشوق‌هایی مانند کسر خدمت سربازی را مطابق
              ضوابط و تأیید مراجع ذی‌صلاح فراهم می‌کند.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#000080]">
                <AcademicCapIcon className="w-6 h-6 text-[#D4AF37] shrink-0" />
                آموزش مهارت‌های کاربردی
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-[#000080]">
                <BriefcaseIcon className="w-6 h-6 text-[#D4AF37] shrink-0" />
                آمادگی ورود به بازار کار
              </div>
            </div>

            <p className="leading-8 mt-5 text-[#000080] font-bold">
              مهارت‌آموزی، قدم اول برای ساختن آینده‌ای موفق‌تر است.
            </p>

            <Link
              href="/sarbazMaher"
              className="group w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 bg-[#000080] hover:bg-[#B8960F] text-[#D4AF37] hover:text-[#000080] font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg mt-6"
            >
              آشنایی با طرح سرباز ماهر
              <ArrowLeftIcon className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>

          <div className="w-full md:w-[45%] flex items-center justify-center p-4 md:p-6">
            <div className="relative w-full h-[280px] sm:h-[350px] md:h-[430px]">
              <Image
                src="/assets/sarbaz-maher.webp"
                alt="طرح سرباز ماهر و آموزش مهارت‌های کاربردی در آموزشگاه بین‌المللی بشارت"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
