
"use client";

import React, { useState } from "react";
import {
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    topic: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "ارسال درخواست ناموفق بود.");
      }

      setStatus({
        type: "success",
        message: result.message,
      });

      setFormData({
        name: "",
        phone: "",
        topic: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "خطا در ارسال درخواست. دوباره تلاش کنید.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir="rtl"
      className="w-full bg-white py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#000080] p-6 shadow-xl md:p-10 lg:p-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div className="text-white">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10">
                <ChatBubbleLeftRightIcon className="h-7 w-7 text-[#D4AF37]" />
              </div>

              <span className="mb-3 block text-sm font-bold text-[#D4AF37]">
                همراه شما در مسیر پیشرفت
              </span>

              <h2 className="mb-5 text-2xl font-black leading-relaxed md:text-4xl">
                برای انتخاب بهترین مسیر
                <span className="block text-[#D4AF37]">
                  از ما مشاوره بگیرید.
                </span>
              </h2>

              <p className="max-w-xl text-sm leading-8 text-gray-300 md:text-base">
                اگر درباره دوره‌های آموزشی، شرایط ثبت‌نام یا خدمات آموزشگاه
                سؤالی دارید، اطلاعات خود را ثبت کنید تا کارشناسان بشارت با شما
                تماس بگیرند.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm text-gray-300">
                <AcademicCapIcon className="h-6 w-6 text-[#D4AF37]" />
                <span>مشاوره و راهنمایی متناسب با نیاز شما</span>
              </div>

              <div className="mt-4 flex items-center gap-3 text-sm text-gray-300">
                <PhoneIcon className="h-6 w-6 text-[#D4AF37]" />
                <span>تماس کارشناسان آموزشگاه با شما</span>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="relative rounded-2xl bg-white p-5 shadow-2xl md:p-7"
            >
              <h3 className="mb-6 text-xl font-black text-[#000080]">
                درخواست مشاوره
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="نام خود را وارد کنید"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    شماره تماس *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="مثلاً 09123456789"
                    required
                    maxLength={30}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    موضوع مشاوره
                  </label>
                  <select
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37] focus:bg-white"
                  >
                    <option value="">موضوع موردنظر را انتخاب کنید</option>
                    <option value="دوره‌های آموزشی">دوره‌های آموزشی</option>
                    <option value="ثبت‌نام و شرایط دوره‌ها">ثبت‌نام و شرایط دوره‌ها</option>
                    <option value="خدمات بین‌المللی و مهاجرت تحصیلی">خدمات بین‌المللی و مهاجرت تحصیلی</option>
                    <option value="همکاری و استخدام">همکاری و استخدام</option>
                    <option value="سایر موارد">سایر موارد</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    سؤال یا توضیحات شما *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="موضوع موردنظر یا سؤال خود را بنویسید..."
                    required
                    maxLength={3000}
                    rows={4}
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37] focus:bg-white"
                  />
                </div>
              </div>

              {status.message && (
                <div
                  className={`mt-4 rounded-xl p-3 text-sm leading-7 ${
                    status.type === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircleIcon className="ml-1 inline h-5 w-5" />
                  )}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3.5 font-bold text-[#000080] transition hover:bg-[#c19b25] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "در حال ارسال..." : "ثبت درخواست مشاوره"}
                {!loading && <ChatBubbleLeftRightIcon className="h-5 w-5" />}
              </button>

              <p className="mt-3 text-center text-xs text-gray-500">
                اطلاعات شما صرفاً برای پیگیری درخواست مشاوره استفاده می‌شود.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
