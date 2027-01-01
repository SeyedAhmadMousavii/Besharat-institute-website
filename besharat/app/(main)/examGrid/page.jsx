
"use client";

import Link from "next/link";
import Image from "next/image";

const exams = [
  {
    id: 1,
    title: "IT",
    icon: "/assets/exams/exam1.webp",
    description: "آزمون سنجش مهارت‌های فناوری اطلاعات",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 2,
    title: "WINDOWS",
    icon: "/assets/exams/exam2.webp",
    description: "آزمون تخصصی مهارت کار با سیستم‌عامل ویندوز",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 3,
    title: "WORD",
    icon: "/assets/exams/exam3.webp",
    description: "آزمون مهارت کار با نرم‌افزار Microsoft Word",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 4,
    title: "EXCEL",
    icon: "/assets/exams/exam4.webp",
    description: "آزمون مهارت کار با نرم‌افزار Microsoft Excel",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 5,
    title: "ACCESS",
    icon: "/assets/exams/exam5.webp",
    description: "آزمون مهارت کار با نرم‌افزار Microsoft Access",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 6,
    title: "POWERPOINT",
    icon: "/assets/exams/exam6.webp",
    description: "آزمون مهارت طراحی و ارائه اسلاید",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 7,
    title: "اینترنت",
    icon: "/assets/exams/exam7.webp",
    description: "آزمون مهارت استفاده از اینترنت و خدمات آنلاین",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 8,
    title: "شبیه ساز آزمون فنی و حرفه ای",
    icon: "/assets/exams/exam8.webp",
    description: "آمادگی برای شرکت در آزمون‌های رسمی فنی و حرفه‌ای",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 9,
    title: "ارز دیجیتال",
    icon: "/assets/exams/exam9.webp",
    description: "آزمون سنجش دانش و مهارت در حوزه ارزهای دیجیتال",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 10,
    title: "پداگوژی",
    icon: "/assets/exams/exam10.webp",
    description: "آزمون مهارت‌های آموزش و اصول تدریس",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 11,
    title: "پایتون",
    icon: "/assets/exams/exam11.webp",
    description: "آزمون سنجش مهارت برنامه‌نویسی پایتون",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
  {
    id: 12,
    title: "طراحی سایت",
    icon: "/assets/exams/exam12.webp",
    description: "آزمون سنجش مهارت طراحی و توسعه وب‌سایت",
    questions: "۴۰ سوال تصادفی",
    duration: "۴۰ دقیقه",
  },
];

const steps = [
  {
    title: "حضور منظم در جلسات آموزشی",
    description: "شرکت در تمامی جلسات و تکمیل فرآیند آموزش",
  },
  {
    title: "موفقیت در آزمون‌های مهارتی",
    description: "کسب نمره قبولی در آزمون‌های برگزارشده طی دوره",
  },
  {
    title: "شرکت در جلسات رفع اشکال",
    description: "مرور مباحث و آمادگی کامل برای آزمون نهایی",
  },
  {
    title: "قبولی در آزمون داخلی آموزشگاه",
    description: "ارزیابی نهایی آموخته‌ها و تأیید آمادگی هنرجو",
  },
  {
    title: "دریافت تأییدیه مدیر و اساتید آموزشگاه",
    description: "بررسی عملکرد آموزشی هنرجو و تأیید صلاحیت وی توسط مدیریت و اساتید آموزشگاه",
  },
];

export default function ExamGrid() {
  return (
    
    <div className="w-full py-16 px-4 bg-white">
      <section className="w-full py-16" dir="rtl">
          <div className="max-w-3xl mx-auto">

            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#D4AF37]">
                شرایط و ضوابط دریافت گواهینامه
              </h2>

              <p className="text-gray-500 mt-3 text-sm md:text-base">
                مراحل آموزشی تا شرکت در آزمون رسمی فنی و حرفه‌ای
              </p>

              <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-5 rounded-full"></div>
            </div>

            <div className="relative flex flex-col items-center">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="w-full flex flex-col items-center"
                >
                  <div
                    className={`w-full rounded-2xl border p-5 md:p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                      index % 2 === 0
                        ? "bg-[#000080] border-[#D4AF37]/50 text-[#D4AF37]"
                        : "bg-[#D4AF37] border-[#D4AF37] text-[#000080]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-lg font-bold border-2 ${
                          index % 2 === 0
                            ? "border-[#D4AF37] bg-[#D4AF37]/10"
                            : "border-[#000080] bg-[#000080]/10"
                        }`}
                      >
                        {index + 1}
                      </div>

                      <div>
                        <h3 className="font-bold text-base md:text-lg">
                          {step.title}
                        </h3>

                        <p className="text-sm mt-2 leading-7 opacity-80">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {index !== steps.length - 1 && (
                    <div className="flex flex-col items-center py-2">
                      <div className="w-0.5 h-5 bg-[#D4AF37]/70"></div>
                      <div className="text-[#D4AF37] text-xl leading-none">
                        ↓
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#000080] border border-[#D4AF37] px-6 py-3 text-[#D4AF37] font-bold text-sm md:text-base">
                ✦ پایان مسیر آموزشی و ورود به مرحله دریافت گواهینامه ✦
              </div>
            </div>

          </div>
        </section>

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-[#D4AF37] blur-3xl opacity-20 rounded-full"></div>
            <h2 className="relative text-4xl md:text-5xl font-bold text-[#000080]">
              📚 آزمون‌های تخصصی
            </h2>
          </div>

          <p className="text-[#1A1A2E] mt-4 text-lg max-w-2xl mx-auto">
            مهارت خود را بسنجید | ۴۰ سوال تصادفی از بانک سوالات
          </p>

          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <Link
              href={`/exam${exam.id}`}
              key={exam.id}
              className="block"
            >
              <div className="group relative h-full bg-white rounded-2xl p-6 border-2 border-[#E8E8F0] hover:border-[#D4AF37] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] hover:-translate-y-2 cursor-pointer overflow-hidden">

                <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-x-[-100%] group-hover:translate-x-[100%]"></div>

                <div className="relative mb-4">
                  <Image
                    src={exam.icon}
                    alt={exam.title}
                    width={96}
                    height={96}
                    className="w-24 h-24 object-contain relative z-10"
                  />
                  <div className="absolute inset-0 bg-[#D4AF37]/20 blur-2xl rounded-full scale-75 opacity-100 transition-opacity duration-300"></div>
                </div>

                <h3 className="text-2xl font-bold text-[#000080] mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {exam.title}
                </h3>

                <p className="text-[#1A1A2E] text-sm mb-4 leading-relaxed">
                  {exam.description}
                </p>

                <div className="w-12 h-0.5 bg-[#D4AF37] mb-4 group-hover:w-full transition-all duration-500"></div>

                <div className="flex justify-between items-center text-xs text-[#000080]/60">
                  <div className="flex items-center gap-1">
                    <span>📋</span>
                    <span>{exam.questions}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span>⏱️</span>
                    <span>{exam.duration}</span>
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <div className="text-[#D4AF37] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                    شروع آزمون
                    <span className="text-lg">←</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </Link>
          ))}
        </div>

        
      </div>
    </div>
  );
}
