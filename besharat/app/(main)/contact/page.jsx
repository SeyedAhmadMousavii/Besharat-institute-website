
import Image from "next/image";

export const metadata = {
  title: "ارتباط با ما | آموزشگاه بین‌المللی بشارت",
  description:
    "راه‌های ارتباط با آموزشگاه بشارت؛ اینستاگرام، تلگرام، واتساپ، روبیکا، ایتا، تماس تلفنی و ثبت پیام آنلاین.",
  keywords:
    "تماس با بشارت, ارتباط با ما, آموزشگاه بشارت, اینستاگرام بشارت, شماره تماس",
};

const contactWays = [
  {
    image: "/assets/contact/call.webp",
    title: "تماس تلفنی",
    description: "ارتباط مستقیم با آموزشگاه",
    href: "tel:09302758881",
  },
  {
    image: "/assets/contact/whatsApp.webp",
    title: "واتساپ",
    description: "دریافت مشاوره و پاسخگویی",
    href: "https://wa.me/989302758881",
  },
  {
    image: "/assets/contact/instagram.webp",
    title: "اینستاگرام",
    description: "همراه ما در اینستاگرام",
    href: "https://www.instagram.com/behsratacademy",
  },
  {
    image: "/assets/contact/telegram.webp",
    title: "تلگرام",
    description: "کانال رسمی آموزشگاه",
    href: "https://t.me/besharatacademy",
  },
  {
    image: "/assets/contact/rubika.webp",
    title: "روبیکا",
    description: "ارتباط از طریق روبیکا",
    href: "https://rubika.ir/besharatacademy",
  },
  {
    image: "/assets/contact/eita.webp",
    title: "ایتا",
    description: "دنبال کردن اخبار آموزشگاه",
    href: "https://eitaa.com/besharatacademy",
  },
  {
    image: "/assets/contact/aparat.webp",
    title: "آپارات",
    description: "ویدئوهای آموزشی بشارت",
    href: "https://www.aparat.com/besharatacademy",
  },
  {
    image: "/assets/contact/linkedin.webp",
    title: "لینکدین",
    description: "صفحه رسمی آموزشگاه",
    href: "https://www.linkedin.com/in/besharat-academy-297536431/",
  },
  {
    image: "/assets/contact/location.webp",
    title: "موقعیت مکانی",
    description: "مشاهده آدرس آموزشگاه",
    href: "https://maps.app.goo.gl/SVtrJJGKzgGnJU3e7",
  },
];

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const sent = params?.sent;
  const error = params?.error;

  const inputClass =
    "w-full min-h-[54px] rounded-xl border border-[#D4AF37]/50 bg-[#F8F7F2] px-4 py-3 text-base text-[#020621] placeholder:text-[#596174] outline-none transition focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/15";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8F7F2] px-4 py-12 md:py-16"
      style={{ fontFamily: "Vazirmatn, sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* عنوان صفحه */}
        <header className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm md:text-base font-extrabold text-[#A88419]">
            آموزشگاه بین‌المللی بشارت
          </span>

          <h1 className="text-3xl md:text-5xl font-black text-[#020621] mt-4 leading-relaxed">
            ارتباط با ما
          </h1>

          <p className="text-sm md:text-base text-[#343B50] leading-9 mt-4">
            برای دریافت مشاوره، اطلاع از دوره‌های آموزشی، ثبت‌نام و طرح
            سؤالات خود از طریق راه‌های ارتباطی زیر با ما در تماس باشید.
          </p>

          <div className="w-24 h-1 bg-[#D4AF37] rounded-full mx-auto mt-6" />
        </header>

        {/* کارت‌های ارتباطی */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-1.5 h-9 rounded-full bg-[#D4AF37]" />

            <div>
              <h2 className="text-xl md:text-2xl font-black text-[#020621]">
                راه‌های ارتباطی بشارت
              </h2>

              <p className="text-sm text-[#454B5B] mt-1">
                راه ارتباطی موردنظر خود را انتخاب کنید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {contactWays.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group relative overflow-hidden bg-white rounded-2xl border border-[#E5D9B6] p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-lg hover:shadow-[#020621]/10"
              >
                <div className="mx-auto w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-[#F8F7F2] border border-[#E8DFC8] p-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={100}
                    height={100}
                    className="w-full h-full object-contain"
                  />
                </div>

                <h3 className="mt-4 text-base md:text-lg font-extrabold text-[#020621]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs md:text-sm leading-7 text-[#454B5B]">
                  {item.description}
                </p>

                <span className="inline-block mt-3 text-xs font-bold text-[#A88419] group-hover:text-[#020621] transition-colors">
                  ارتباط با ما ←
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* فرم تماس */}
        <section
          id="contact-form"
          className="bg-white rounded-3xl border border-[#E5D9B6] shadow-[0_12px_40px_rgba(2,6,33,0.07)] overflow-hidden"
        >
          <div className="h-2 bg-gradient-to-l from-[#020621] via-[#D4AF37] to-[#020621]" />

          <div className="p-5 md:p-10">
            <div className="text-center mb-9">
              <span className="text-sm font-extrabold text-[#A88419]">
                مشتاق شنیدن صدای شما هستیم
              </span>

              <h2 className="text-2xl md:text-3xl font-black text-[#020621] mt-3">
                پیام خود را برای ما ارسال کنید
              </h2>

              <p className="text-sm text-[#454B5B] leading-8 mt-3">
                سؤالات، پیشنهادها و انتقادات خود را با ما در میان بگذارید.
              </p>
            </div>

            {sent === "1" && (
              <div className="mb-6 rounded-xl border border-green-300 bg-green-50 p-4 text-green-800 font-bold leading-8">
                پیام شما با موفقیت ارسال شد. از ارتباط شما سپاسگزاریم.
              </div>
            )}

            {error === "1" && (
              <div className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-red-800 font-bold leading-8">
                ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.
              </div>
            )}

            <form
              action="/api/contact"
              method="POST"
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-bold text-[#020621] mb-3"
                  >
                    نام و نام خانوادگی
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="نام و نام خانوادگی خود را وارد کنید"
                    className={inputClass}
                    maxLength={100}
                    autoComplete="name"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-bold text-[#020621] mb-3"
                  >
                    شماره تماس
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="09123456789"
                    className={inputClass}
                    inputMode="numeric"
                    maxLength={11}
                    pattern="09[0-9]{9}"
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-bold text-[#020621] mb-3"
                >
                  موضوع پیام
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="موضوع پیام خود را وارد کنید"
                  className={inputClass}
                  maxLength={150}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-bold text-[#020621] mb-3"
                >
                  متن پیام
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="پیام خود را اینجا بنویسید..."
                  rows={6}
                  maxLength={3000}
                  className={`${inputClass} min-h-[180px] leading-9 resize-y`}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[58px] rounded-xl bg-[#000080] text-[#D4AF37] text-base font-black py-4 transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#020621] hover:shadow-lg"
              >
                ارسال پیام
              </button>
            </form>
          </div>
        </section>

        <footer className="text-center mt-9">
          <p className="text-sm md:text-base font-bold text-[#020621]">
            آموزشگاه بین‌المللی بشارت؛ همراه شما در مسیر یادگیری و پیشرفت
          </p>
        </footer>

      </div>
    </main>
  );
}
