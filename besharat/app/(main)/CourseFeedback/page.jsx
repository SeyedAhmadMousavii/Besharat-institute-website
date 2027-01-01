
"use client";

import { useState } from "react";

const initialEvaluations = {
  teacher: { rating: "", comment: "" },
  staff: { rating: "", comment: "" },
  management: { rating: "", comment: "" },
  environment: { rating: "", comment: "" },
};

const evaluationSections = [
  {
    key: "teacher",
    title: "ارزیابی استاد دوره",
    description: "لطفاً کیفیت تدریس و عملکرد استاد دوره را ارزیابی کنید.",
    questions: [
      "تسلط استاد به موضوعات درسی",
      "توانایی انتقال مفاهیم و ساده‌سازی مطالب",
      "پاسخ‌گویی به سؤالات و رفع اشکالات",
      "برخورد و تعامل استاد با کارآموزان",
    ],
  },
  {
    key: "staff",
    title: "ارزیابی پرسنل آموزشگاه",
    description: "نحوه برخورد و عملکرد پرسنل آموزشگاه را بررسی کنید.",
    questions: [
      "برخورد مناسب و احترام پرسنل",
      "سرعت و کیفیت پاسخ‌گویی",
      "همکاری و پیگیری درخواست‌های کارآموزان",
    ],
  },
  {
    key: "management",
    title: "ارزیابی مدیریت آموزشگاه",
    description: "لطفاً عملکرد مدیریت و نحوه اداره آموزشگاه را ارزیابی کنید.",
    questions: [
      "نظم و برنامه‌ریزی دوره‌های آموزشی",
      "رسیدگی به مشکلات و درخواست‌ها",
      "کیفیت مدیریت و نظارت بر امور آموزشگاه",
    ],
  },
  {
    key: "environment",
    title: "ارزیابی فضای آموزشگاه",
    description: "شرایط محیطی و امکانات آموزشی را ارزیابی کنید.",
    questions: [
      "تمیزی و نظم فضای آموزشگاه",
      "تجهیزات و امکانات آموزشی",
      "مناسب بودن محیط برای یادگیری و تمرکز",
    ],
  },
];

const ratingLabels = {
  1: "خیلی ضعیف",
  2: "ضعیف",
  3: "متوسط",
  4: "خوب",
  5: "عالی",
};

export default function CourseFeedback() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    course: "",
    teacher: "",
  });

  const [evaluations, setEvaluations] = useState(initialEvaluations);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEvaluationChange = (section, field, value) => {
    setEvaluations((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/course-feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          evaluations,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "ارسال اطلاعات با مشکل مواجه شد."
        );
      }

      setStatus({
        type: "success",
        message: "نظر شما با موفقیت ثبت شد. از همراهی شما سپاسگزاریم.",
      });

      setFormData({
        name: "",
        phone: "",
        course: "",
        teacher: "",
      });

      setEvaluations({
        teacher: { rating: "", comment: "" },
        staff: { rating: "", comment: "" },
        management: { rating: "", comment: "" },
        environment: { rating: "", comment: "" },
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "در ثبت نظر شما مشکلی پیش آمد. لطفاً مجدداً تلاش کنید.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-[#020621] placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10";

  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-[#F8F9FC] px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#000080]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#D4AF37]/[0.08] blur-3xl" />

      <div className="relative mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#9A7410]">
            نظرسنجی و ارزیابی
          </span>

          <h1 className="mb-5 text-3xl font-black leading-relaxed text-[#020621] sm:text-4xl">
            دیدگاه شما، مسیر پیشرفت ماست
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
خوبی‌هایمان را با دیگران در میان بگذارید و کاستی‌هایمان را صادقانه به خودمان بگویید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* Personal Information */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/[0.07] text-sm font-black text-[#000080]">
                01
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#020621]">
                  اطلاعات کارآموز
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  لطفاً اطلاعات زیر را تکمیل کنید.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#020621]">
                  نام و نام خانوادگی
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="نام و نام خانوادگی خود را وارد کنید"
                  className={inputClass}
                  maxLength={100}
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[#020621]">
                  شماره تلفن همراه
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="09123456789"
                  className={inputClass}
                  maxLength={11}
                  pattern="09[0-9]{9}"
                  title="شماره تلفن باید با 09 شروع شود و 11 رقم باشد."
                  required
                />
              </div>

              <div>
                <label htmlFor="course" className="mb-2 block text-sm font-semibold text-[#020621]">
                  نام دوره آموزشی
                </label>
                <input
                  id="course"
                  name="course"
                  type="text"
                  value={formData.course}
                  onChange={handleInputChange}
                  placeholder="نام دوره‌ای که شرکت کرده‌اید"
                  className={inputClass}
                  maxLength={150}
                  required
                />
              </div>

              <div>
                <label htmlFor="teacher" className="mb-2 block text-sm font-semibold text-[#020621]">
                  نام استاد دوره
                </label>
                <input
                  id="teacher"
                  name="teacher"
                  type="text"
                  value={formData.teacher}
                  onChange={handleInputChange}
                  placeholder="نام استاد دوره را وارد کنید"
                  className={inputClass}
                  maxLength={100}
                  required
                />
              </div>
            </div>
          </div>

          {/* Evaluation Sections */}
          {evaluationSections.map((section, index) => (
            <div
              key={section.key}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8"
            >
              {/* Section Header */}
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#000080]/[0.07] text-sm font-black text-[#000080]">
                  {String(index + 2).padStart(2, "0")}
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#020621] sm:text-xl">
                    {section.title}
                  </h2>
                  <p className="mt-1 text-xs leading-6 text-slate-500 sm:text-sm">
                    {section.description}
                  </p>
                </div>
              </div>

              {/* Evaluation Criteria */}
              <div className="mb-7 rounded-2xl border border-slate-100 bg-[#F8F9FC] p-5">
                <p className="mb-4 text-sm font-bold text-[#9A7410]">
                  موارد قابل ارزیابی:
                </p>

                <ul className="space-y-3">
                  {section.questions.map((question, questionIndex) => (
                    <li
                      key={questionIndex}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rating */}
              <div className="mb-7">
                <label className="mb-4 block text-sm font-bold text-[#020621]">
                  امتیاز کلی شما به این بخش
                  <span className="mr-1 text-red-500">*</span>
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <label key={rating} className="flex-1 cursor-pointer">
                      <input
                        type="radio"
                        name={section.key}
                        value={rating}
                        checked={
                          evaluations[section.key].rating === String(rating)
                        }
                        onChange={() =>
                          handleEvaluationChange(
                            section.key,
                            "rating",
                            String(rating)
                          )
                        }
                        className="peer sr-only"
                        required
                      />

                      <span
                        className="
                          flex h-14 w-full items-center justify-center
                          rounded-xl border-2 border-slate-200
                          bg-white text-lg font-black text-[#020621]
                          transition-all duration-300
                          hover:border-[#D4AF37]
                          hover:bg-[#D4AF37]/[0.06]
                          peer-checked:border-[#D4AF37]
                          peer-checked:bg-[#D4AF37]
                          peer-checked:text-[#020621]
                          peer-checked:shadow-[0_4px_14px_rgba(212,175,55,0.22)]
                          sm:h-16 sm:text-xl
                        "
                      >
                        {rating}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="mt-3 flex justify-between px-1 text-xs text-slate-500">
                  <span>خیلی ضعیف</span>
                  <span>عالی</span>
                </div>

                {evaluations[section.key].rating && (
                  <p className="mt-3 text-sm font-semibold text-[#9A7410]">
                    امتیاز انتخاب‌شده:{" "}
                    {ratingLabels[evaluations[section.key].rating]}
                  </p>
                )}
              </div>

              {/* Comment */}
              <div>
                <label
                  htmlFor={`${section.key}-comment`}
                  className="mb-2 block text-sm font-semibold text-[#020621]"
                >
                  توضیحات و پیشنهادهای شما
                  <span className="mr-2 text-xs font-normal text-slate-400">
                    (اختیاری)
                  </span>
                </label>

                <textarea
                  id={`${section.key}-comment`}
                  value={evaluations[section.key].comment}
                  onChange={(e) =>
                    handleEvaluationChange(
                      section.key,
                      "comment",
                      e.target.value
                    )
                  }
                  placeholder="اگر پیشنهاد یا توضیحی درباره این بخش دارید، اینجا بنویسید..."
                  rows={4}
                  maxLength={1500}
                  className={`${inputClass} resize-y`}
                />

                <p className="mt-2 text-left text-xs text-slate-400">
                  {evaluations[section.key].comment.length} / 1500
                </p>
              </div>
            </div>
          ))}

          {/* Status Message */}
          {status.message && (
            <div
              role="alert"
              className={`rounded-2xl border p-4 text-sm leading-7 ${
                status.type === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {status.message}
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="
                flex w-full items-center justify-center gap-3
                rounded-2xl bg-[#000080] px-6 py-4
                text-base font-black text-white
                shadow-lg shadow-[#000080]/10
                transition-all duration-300
                hover:-translate-y-1 hover:bg-[#000066]
                hover:shadow-xl hover:shadow-[#000080]/20
                disabled:cursor-not-allowed
                disabled:opacity-60
                disabled:hover:translate-y-0
              "
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  در حال ارسال...
                </>
              ) : (
                <>
                  ثبت و ارسال ارزیابی
                  <span className="text-xl">←</span>
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs leading-7 text-slate-500">
              اطلاعات و نظرات شما با هدف بهبود کیفیت خدمات آموزشگاه
              دریافت و بررسی خواهند شد.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
