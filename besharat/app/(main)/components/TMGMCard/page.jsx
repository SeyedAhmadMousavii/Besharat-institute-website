import Link from "next/link";
import Image from "next/image";
import {
  CheckBadgeIcon,
  GlobeAltIcon,
  ChartBarIcon,
  LifebuoyIcon,
} from "@heroicons/react/24/outline";

export default function TMGMCard() {
  return (
    <section dir="rtl" className="mx-4 my-8">
      <div className="max-w-7xl mx-auto rounded-2xl shadow-xl overflow-hidden bg-white border border-[#E8E8F0]">
        <div className="flex flex-col-reverse md:flex-row-reverse items-center justify-around">

          <div className="flex-1 p-6 md:p-8 text-[#1A1A2E]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 text-[#8A6D00] px-4 py-2 text-sm font-bold mb-4">
              <CheckBadgeIcon className="w-5 h-5" />
              نمایندگی رسمی TMGM و عضویت JCC
            </div>

            <h2 className="text-2xl md:text-2xl font-bold mb-3 text-[#D4AF37] leading-relaxed">
              نمایندگی رسمی بروکر TMGM در آموزشگاه بین‌المللی بشارت
            </h2>

            <p className="leading-8 mt-4 text-[#1A1A2E] text-justify">
              معامله‌گر حرفه‌ای دو انتخاب سرنوشت‌ساز دارد: آموزشی که به آن
              تکیه می‌کند و بروکری که با آن وارد بازار می‌شود. آموزشگاه
              بین‌المللی بشارت، نماینده رسمی بروکر بین‌المللی TMGM و عضو
              JCC، هر دو را در یک مجموعه گرد آورده است.
            </p>

            <p className="leading-8 mt-3 text-[#1A1A2E] text-justify">
              علاقه‌مندان به Forex و Crypto Currency در این مجموعه تحلیل
              بازار، مدیریت سرمایه و کنترل ریسک را اصولی می‌آموزند و در
              شروع فعالیت با TMGM، راهنمایی تخصصی و پشتیبانی مستمر دریافت
              می‌کنند.
            </p>

            <div className="mt-6">
              <h3 className="text-lg md:text-xl font-bold text-[#000080] mb-4">
                مزایای همکاری با TMGM
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <GlobeAltIcon className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#000080]">
                      دسترسی به بازارهای جهانی
                    </h4>
                    <p className="text-sm leading-7 text-[#1A1A2E] text-justify">
                      جفت‌ارزها، فلزات، انرژی، شاخص‌ها، سهام و رمزارزها
                      در قالب CFD
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ChartBarIcon className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#000080]">
                      پلتفرم‌های معاملاتی متنوع
                    </h4>
                    <p className="text-sm leading-7 text-[#1A1A2E] text-justify">
                      متاتریدر ۴، متاتریدر ۵ و اپلیکیشن اختصاصی TMGM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <LifebuoyIcon className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#000080]">
                      پشتیبانی تخصصی
                    </h4>
                    <p className="text-sm leading-7 text-[#1A1A2E] text-justify">
                      همراهی کارشناسان آموزشگاه بین‌المللی بشارت در مسیر
                      آموزش و معامله
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/TMGMPage"
              className="w-full sm:w-auto text-center inline-block bg-[#000080] hover:bg-[#B8960F] text-[#D4AF37] hover:text-[#000080] font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg mt-6"
            >
              آشنایی بیشتر با TMGM ←
            </Link>
          </div>

          <div className="w-full md:w-[40%] h-auto flex items-center justify-center p-4 md:p-6 rounded-lg">
            <div className="relative w-full h-[300px] md:h-[480px] rounded-lg">
              <Image
                src="/assets/tmgm.webp"
                alt="نمایندگی رسمی بروکر TMGM در آموزشگاه بین‌المللی بشارت"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-lg object-contain"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
