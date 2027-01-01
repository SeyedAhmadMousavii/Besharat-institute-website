
import Link from "next/link";

export default function CourseFeedbackBanner() {
  return (
    <section className="w-full px-4 py-16 bg-white" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-[#000080] border border-[#D4AF37]/40 px-6 py-12 md:px-12 md:py-16 text-center shadow-xl">

          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2 text-[#D4AF37] text-sm font-bold mb-6">
              <span>✦</span>
              <span>صدای شما برای ما ارزشمند است</span>
              <span>✦</span>
            </div>

            <h2 className="text-lg md:text-3xl font-black text-white leading-relaxed">
              تجربه خود از آموزش در
              <span className="text-[#D4AF37]"> بشارت </span>
              را با ما به اشتراک بگذارید
            </h2>

            <p className="text-gray-300 text-sm md:text-base leading-8 mt-5">
              اگر در یکی از دوره‌های آموزشگاه بین‌المللی بشارت شرکت کرده‌اید،
              خوشحال می‌شویم نظر و تجربه خود را با ما و دیگر علاقه‌مندان
              به اشتراک بگذارید. دیدگاه شما به ما کمک می‌کند کیفیت آموزش را
              بهتر کنیم.
            </p>

            <div className="mt-9">
              <Link
                href="/CourseFeedback"
                className="inline-flex items-center justify-center gap-3 bg-[#D4AF37] text-[#020621] font-extrabold px-8 py-4 rounded-xl hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg shadow-[#D4AF37]/10"
              >
                ثبت نظر و تجربه من
                <span className="text-xl">←</span>
              </Link>
            </div>

            <p className="text-gray-400 text-xs mt-6">
              نظرات شما پس از بررسی آموزشگاه قابل انتشار خواهند بود.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
