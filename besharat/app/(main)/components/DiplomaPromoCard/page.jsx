
import Link from "next/link";
import Image from "next/image";
import { T } from "@/components/i18n";

export default function DiplomaPromoCard() {
  return (
    <section className="my-10 overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-white shadow-[0_12px_40px_rgba(0,0,128,0.10)]">
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_380px]">

        {/* Content */}
        <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div className="absolute right-0 top-10 h-20 w-1 rounded-l-full bg-[#D4AF37]" />

          <h3 className="mb-6 text-xl font-extrabold leading-relaxed text-[#000080] sm:text-2xl lg:text-3xl">
            دیپلم بین‌المللی فنی و حرفه‌ای | دیپلم کار و دانش در آموزشگاه بشارت
          </h3>

          <div className="space-y-4 text-justify text-sm leading-8 text-[#1A1A2E] sm:text-base">
            <p>
              اخذ مدرک دیپلم رسمی، همراه با کسب مهارت‌های تخصصی و کاربردی، از ضرورت‌های اساسی ورود موفق به بازار کار و ادامهٔ مسیر تحصیلی محسوب می‌شود. آموزشگاه بشارت با برگزاری دورهٔ دیپلم کار و دانش، بستری مناسب برای تحقق این هدف فراهم آورده است.
            </p>

            <p>
              این دوره‌ها در دو شیوهٔ حضوری و آنلاین و در نوبت‌های روزانه و شبانه برگزار می‌گردد تا متقاضیان عزیز بتوانند متناسب با شرایط و برنامهٔ زمانی خویش، از خدمات آموزشی بهره‌مند گردند. تدریس توسط مدرسینی مجرب و آشنا به الزامات علمی و عملی این حوزه صورت می‌پذیرد و برنامه‌ریزی آموزشی بر پایهٔ اصولی مدون و هدفمند استوار است.
            </p>

            <p className="rounded-xl border-r-4 border-[#D4AF37] bg-[#F8F7F0] p-4 font-semibold text-[#000080]">
              آموزشگاه بشارت با تکیه بر تجربه و تعهد آموزشی خویش، همراهی مستمر متقاضیان را از آغاز ثبت‌نام تا اخذ مدرک و آمادگی برای ادامهٔ تحصیل یا ورود به بازار کار بر عهده دارد. کیفیت آموزشی، انعطاف در ارائهٔ خدمات و پشتیبانی بی‌وقفه، از جمله ویژگی‌های ممتاز این آموزشگاه به شمار می‌آید.
            </p>
          </div>

          <div className="mt-7">
          <Link
            href="/DiplomaPage"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#000080] px-6 py-3.5 text-center font-bold text-[#D4AF37] shadow-md shadow-[#000080]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4AF37] hover:text-[#000080] hover:shadow-lg sm:w-auto"
          >
            <span>
              <T>مشاهده کامل پروپوزال دیپلم</T>
            </span>
            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>
                    </div>
        </div>

        {/* Image */}
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#000080] p-8 sm:min-h-[380px] md:min-h-full">
          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#D4AF37]/20" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-[#D4AF37]/20" />

          <div className="absolute right-0 top-0 h-full w-1 bg-[#D4AF37]" />

          <div className="relative z-10 w-full max-w-[280px] rounded-2xl border border-[#D4AF37]/60 bg-white/10 p-2 shadow-2xl">
            <div className="relative aspect-[384/400] overflow-hidden rounded-xl bg-white">
              <Image
                src="/assets/sanaz-farahani.webp"
                alt="ساناز فراهانی - موسس و مدیر آموزشگاه بین‌المللی بشارت"
                fill
                sizes="(max-width: 768px) 80vw, 380px"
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
