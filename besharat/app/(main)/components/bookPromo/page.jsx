
"use client";
import { Button } from "@material-tailwind/react";
import {
  BookOpenIcon,
  PaperAirplaneIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";

export default function BookPromo() {
  return (
    <div className="py-8 px-4 my-10">
      <div className="container mx-auto">
        <div className="rounded-2xl shadow-xl overflow-hidden bg-white border border-[#E8E8F0]">
          <div className="flex flex-col-reverse md:flex-row justify-around items-center">

            <div className="flex-1 p-6 md:p-10 text-[#1A1A2E]">
              <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-3 py-1 rounded-full mb-4">
                <BookOpenIcon className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-[#000080] text-sm font-bold">
                  کتاب تخصصی
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-[#000080]">
                تحلیلگر بازارهای مالی بین‌الملل
              </h3>

              <p className="text-sm md:text-base font-bold text-[#D4AF37] mb-4">
                آموزش جامع فارکس و ارز دیجیتال
              </p>

              <div className="w-20 h-1 bg-[#D4AF37] mb-5 rounded-full"></div>


              <p className="leading-8 text-[#1A1A2E] mb-5 text-justify">
                این کتاب مخاطب را از مفاهیم پایه تا مهارت‌های پیشرفته همراهی
                می‌کند و آموزش تحلیل تکنیکال، شناخت ساختار بازارهای مالی،
                مدیریت ریسک و سرمایه و طراحی استراتژی‌های معاملاتی را به
                زبانی روشن و کاربردی ارائه می‌دهد. چه تازه‌وارد باشید و چه
                معامله‌گر باتجربه، این کتاب ابزارهای لازم برای تصمیم‌گیری
                آگاهانه و کاهش خطاهای رایج در معاملات را در اختیار شما قرار
                می‌دهد.
              </p>

              <div className="bg-[#000080]/5 border border-[#D4AF37]/30 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <CheckBadgeIcon className="w-7 h-7 text-[#D4AF37] shrink-0" />
                  <h4 className="font-bold text-[#000080] text-base md:text-lg">
                    ثبت و تأیید رسمی در سلطنت عمان
                  </h4>
                </div>

                <p className="text-sm leading-7 text-[#1A1A2E] text-justify">
                  کتاب <span className="text-[#D4AF37]">«تحلیلگر بازارهای مالی بین‌الملل»</span> پس از ارزیابی
                  تخصصی، در <span className="text-[#D4AF37]">وزارت تعلیم سلطنت عمان</span> به ثبت رسیده و تأیید
                  رسمی این وزارتخانه را دریافت کرده است. این تأیید نشان
                  می‌دهد که محتوای کتاب از اعتبار علمی و استاندارد آموزشی
                  لازم برخوردار است و می‌تواند منبعی معتبر برای یادگیری
                  معامله‌گری در بازارهای مالی جهانی باشد.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="https://t.me/+989302758881"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="md"
                    className="w-full font-fa text-sm btn-flex bg-[#000080] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#000080] transition-all shadow-md hover:shadow-lg rounded-full px-8 py-3"
                  >
                    <PaperAirplaneIcon className="w-5 h-5" />
                    خرید و ارتباط با ادمین
                  </Button>
                </a>
              </div>
            </div>

            <div className="relative md:w-96 p-6 flex justify-center">
              <Image
                src="/assets/polish_save.webp"
                alt="کتاب تحلیلگر بازارهای مالی بین‌الملل"
                width={320}
                height={420}
                className="w-[220px] md:w-[300px] h-auto drop-shadow-2xl"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
