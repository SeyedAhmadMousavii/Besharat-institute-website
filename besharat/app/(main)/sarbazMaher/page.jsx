
import Link from "next/link";
import {
  AcademicCapIcon,
  ArrowLeftIcon,
  CheckBadgeIcon,
  ClockIcon,
  ComputerDesktopIcon,
  DocumentCheckIcon,
  BriefcaseIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  QuestionMarkCircleIcon,
  PhoneIcon,
  ClipboardDocumentCheckIcon,
  BuildingLibraryIcon,
  RocketLaunchIcon,
  PresentationChartBarIcon,
} from "@heroicons/react/24/outline";

const benefits = [
  {
    icon: ClockIcon,
    title: "امکان بهره‌مندی از کسر خدمت",
    description:
      "مشمولان واجد شرایط می‌توانند مطابق ضوابط و امتیازات تعیین‌شده، برای بهره‌مندی از مشوق‌های کسر خدمت اقدام کنند.",
  },
  {
    icon: DocumentCheckIcon,
    title: "دریافت گواهینامه مهارتی",
    description:
      "با گذراندن دوره و طی مراحل ارزیابی، امکان دریافت گواهینامه مهارتی معتبر مطابق ضوابط مرجع صادرکننده فراهم می‌شود.",
  },
  {
    icon: BriefcaseIcon,
    title: "افزایش فرصت‌های شغلی",
    description:
      "یادگیری مهارت‌های کاربردی کامپیوتر و فناوری اطلاعات، زمینه فعالیت در مشاغل اداری و تخصصی را گسترش می‌دهد.",
  },
  {
    icon: RocketLaunchIcon,
    title: "آمادگی برای ورود به بازار کار",
    description:
      "با یادگیری مهارت‌های موردنیاز کسب‌وکارها، برای استخدام، فعالیت مستقل و راه‌اندازی کسب‌وکار آماده‌تر شوید.",
  },
  {
    icon: LightBulbIcon,
    title: "استفاده از فرصت پیش از اعزام",
    description:
      "دوران پیش از خدمت را به فرصتی برای یادگیری، رشد فردی و سرمایه‌گذاری روی آینده حرفه‌ای خود تبدیل کنید.",
  },
];

const skills = [
  {
    number: "01",
    title: "مفاهیم پایه فناوری اطلاعات",
    description: "آشنایی با مفاهیم اولیه کامپیوتر و فناوری اطلاعات",
  },
  {
    number: "02",
    title: "سیستم‌عامل Windows",
    description: "کار با ویندوز، مدیریت فایل‌ها و پوشه‌ها",
  },
  {
    number: "03",
    title: "Microsoft Word",
    description: "تایپ، ویرایش و تنظیم اسناد و مدارک اداری",
  },
  {
    number: "04",
    title: "Microsoft Excel",
    description: "محاسبات، جدول‌بندی و تحلیل اطلاعات",
  },
  {
    number: "05",
    title: "Microsoft PowerPoint",
    description: "طراحی اسلاید و آماده‌سازی ارائه‌های حرفه‌ای",
  },
  {
    number: "06",
    title: "اینترنت و ارتباطات آنلاین",
    description: "جست‌وجوی اطلاعات و استفاده کاربردی از اینترنت",
  },
];

const requirements = [
  "داشتن شرایط قانونی لازم برای بهره‌مندی از طرح",
  "شرکت در دوره آموزشی مورد تأیید",
  "دریافت گواهینامه مهارتی معتبر و قابل استعلام",
  "ثبت اطلاعات و مدارک مهارتی در سامانه مربوط",
  "احراز شرایط و امتیازات لازم توسط مراجع ذی‌صلاح",
  "رعایت زمان‌بندی و مراحل ثبت درخواست",
];

const faqs = [
  {
    question: "آیا شرکت در دوره سرباز ماهر باعث کسر خدمت می‌شود؟",
    answer:
      "یکی از مشوق‌های پیش‌بینی‌شده برای مشمولان واجد شرایط، امکان دریافت حداکثر یک ماه کسر خدمت است. برخورداری از این امتیاز به نوع مهارت، اعتبار مدرک، ثبت اطلاعات و تأیید مراجع مسئول بستگی دارد.",
  },
  {
    question: "آیا دوره ICDL برای طرح سرباز ماهر مناسب است؟",
    answer:
      "ICDL یکی از دوره‌های مهارتی معرفی‌شده در برنامه آموزشی بشارت است. این دوره مهارت‌های پایه و کاربردی فناوری اطلاعات را پوشش می‌دهد. امکان استفاده از مدرک آن برای مشوق‌های سربازی باید مطابق ضوابط جاری احراز شود.",
  },
  {
    question: "آیا افراد قبل از اعزام به سربازی می‌توانند در دوره شرکت کنند؟",
    answer:
      "بله، مهارت‌آموزی پیش از خدمت یکی از مسیرهای اصلی طرح سرباز ماهر است. متقاضیان باید زمان‌بندی ثبت درخواست و شرایط اعلام‌شده در سامانه مربوط را بررسی کنند.",
  },
  {
    question: "آیا پس از پایان دوره مدرک دریافت می‌کنیم؟",
    answer:
      "صدور گواهینامه تابع نوع دوره، مراحل ارزیابی و ضوابط مرجع صادرکننده است. شرایط دریافت و قابلیت استعلام مدرک هنگام ثبت‌نام به متقاضی اعلام می‌شود.",
  },
  {
    question: "چگونه برای دوره سرباز ماهر ثبت‌نام کنیم؟",
    answer:
      "برای دریافت اطلاعات درباره دوره ICDL، شرایط شرکت در طرح سرباز مهارت، مدارک موردنیاز و مراحل ثبت‌نام می‌توانید با کارشناسان آموزشگاه بین‌المللی بشارت تماس بگیرید.",
  },
];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-12">
      <span className="inline-block text-sm font-bold text-[#B8960F] bg-[#D4AF37]/10 px-4 py-2 rounded-full mb-4">
        {eyebrow}
      </span>
      <h2 className="text-2xl md:text-3xl font-extrabold text-[#000080] leading-relaxed">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-gray-600 leading-8 text-sm md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function SarbazMaherPage() {
  return (
    <main dir="rtl" className="bg-[#F8F9FC] text-[#1A1A2E] overflow-hidden">
      <section className="relative bg-[#000080] text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full border-[45px] border-[#D4AF37]" />
          <div className="absolute -bottom-48 right-0 w-96 h-96 rounded-full border-[45px] border-white" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm text-[#F4D77A] mb-6">
              <AcademicCapIcon className="w-5 h-5" />
              طرح مهارت‌آموزی سرباز ماهر
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold leading-[1.8]">
              سربازی را به فرصتی برای
              <span className="block text-[#D4AF37] my-4">
                ساختن آینده شغلی خود
              </span>
              تبدیل کنید
            </h1>

            <p className="mt-6 text-white/85 leading-9 text-justify text-sm md:text-base">
              دوران پیش از خدمت سربازی می‌تواند فرصتی ارزشمند برای یادگیری
              مهارت‌های تخصصی و آماده‌شدن برای ورود به بازار کار باشد.
              با شرکت در دوره‌های مهارت‌آموزی آموزشگاه بین‌المللی بشارت،
              برای آینده حرفه‌ای خود قدمی مؤثر بردارید.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                href="#register"
                className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F0D77A] text-[#000080] font-bold px-7 py-3.5 rounded-xl transition-all"
              >
                مشاوره و ثبت‌نام
                <ArrowLeftIcon className="w-5 h-5" />
              </Link>

              <Link
                href="#icdl"
                className="inline-flex items-center justify-center gap-2 border border-white/40 hover:bg-white/10 text-white font-bold px-7 py-3.5 rounded-xl transition-all"
              >
                آشنایی با دوره ICDL
              </Link>
            </div>

            <div className="flex flex-wrap gap-5 mt-9 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <CheckBadgeIcon className="w-5 h-5 text-[#D4AF37]" />
                مجوز اجرای طرح سرباز مهارت
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheckIcon className="w-5 h-5 text-[#D4AF37]" />
                سابقه آموزشی از سال ۱۳۷۹
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-[#D4AF37]/20 rounded-[2rem] rotate-3" />
            <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-[2rem] p-5 md:p-8">
              <div className="aspect-[5/4] rounded-2xl bg-gradient-to-br from-[#142A85] to-[#070D3C] flex flex-col items-center justify-center text-center p-6">
                <div className="w-24 h-24 rounded-3xl bg-[#D4AF37] flex items-center justify-center mb-6">
                  <ComputerDesktopIcon className="w-14 h-14 text-[#000080]" />
                </div>
                <span className="text-[#D4AF37] font-bold text-lg">
                  مهارت‌آموزی، سرمایه‌گذاری برای آینده
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold mt-4">
                  سرباز ماهر
                </h2>
                <p className="text-white/70 mt-4 leading-8">
                  یادگیری امروز، فرصت‌های شغلی فردا
                </p>
                <div className="mt-7 flex items-center gap-3 text-sm text-white/80">
                  <span className="w-10 h-px bg-[#D4AF37]" />
                  آموزشگاه بین‌المللی بشارت
                  <span className="w-10 h-px bg-[#D4AF37]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20">
        <SectionTitle
          eyebrow="درباره طرح"
          title="طرح سرباز ماهر چیست؟"
          description="مسیر پیوند میان آموزش، مهارت‌آموزی و اشتغال‌پذیری برای مشمولان خدمت وظیفه عمومی"
        />

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 md:p-9">
            <p className="leading-9 text-justify text-gray-600">
              طرح سرباز ماهر یکی از برنامه‌های مهارت‌آموزی با هدف افزایش توان
              تخصصی و شغلی مشمولان خدمت وظیفه عمومی است. در این طرح، افراد
              می‌توانند با شرکت در دوره‌های آموزشی معتبر، مهارت‌های عمومی و
              تخصصی موردنیاز بازار کار را فرا بگیرند.
            </p>
            <p className="leading-9 text-justify text-gray-600 mt-4">
              این برنامه با رویکرد پیوند میان آموزش، مهارت‌آموزی و اشتغال‌پذیری
              اجرا می‌شود تا مشمولان پس از پایان خدمت نیز از توانایی‌های
              کاربردی برای ورود به بازار کار، فعالیت مستقل و راه‌اندازی
              کسب‌وکار برخوردار باشند.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#000080] text-white rounded-2xl p-6 min-h-44 flex flex-col justify-between">
              <AcademicCapIcon className="w-9 h-9 text-[#D4AF37]" />
              <div>
                <h3 className="font-bold text-lg">آموزش مهارتی</h3>
                <p className="text-white/70 text-sm mt-2">یادگیری کاربردی</p>
              </div>
            </div>
            <div className="bg-white border border-[#D4AF37]/30 rounded-2xl p-6 min-h-44 flex flex-col justify-between">
              <BriefcaseIcon className="w-9 h-9 text-[#B8960F]" />
              <div>
                <h3 className="font-bold text-lg text-[#000080]">اشتغال‌پذیری</h3>
                <p className="text-gray-500 text-sm mt-2">آمادگی شغلی بیشتر</p>
              </div>
            </div>
            <div className="bg-white border border-[#D4AF37]/30 rounded-2xl p-6 min-h-44 flex flex-col justify-between">
              <LightBulbIcon className="w-9 h-9 text-[#B8960F]" />
              <div>
                <h3 className="font-bold text-lg text-[#000080]">توانمندسازی</h3>
                <p className="text-gray-500 text-sm mt-2">توسعه توانایی‌ها</p>
              </div>
            </div>
            <div className="bg-[#D4AF37] rounded-2xl p-6 min-h-44 flex flex-col justify-between">
              <RocketLaunchIcon className="w-9 h-9 text-[#000080]" />
              <div>
                <h3 className="font-bold text-lg text-[#000080]">آینده حرفه‌ای</h3>
                <p className="text-[#000080]/70 text-sm mt-2">ساخت مسیر پیشرفت</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-5">
          <SectionTitle
            eyebrow="مزایای مهارت‌آموزی"
            title="چرا در طرح سرباز ماهر شرکت کنیم؟"
            description="مهارت‌آموزی پیش از خدمت، فرصتی برای توسعه توانایی‌های فردی و شغلی است."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="group bg-[#F8F9FC] border border-gray-100 hover:border-[#D4AF37]/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#000080] flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors">
                    <Icon className="w-7 h-7 text-[#D4AF37] group-hover:text-[#000080] transition-colors" />
                  </div>
                  <span className="block text-xs text-[#B8960F] font-bold mt-5">
                    مزیت {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold text-[#000080] mt-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-8 mt-3">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="icdl" className="py-20 bg-[#F8F9FC] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-sm font-bold text-[#B8960F] bg-[#D4AF37]/10 px-4 py-2 rounded-full mb-4">
                مسیر پیشنهادی آموزش
              </span>
              <h2 className="text-3xl font-extrabold text-[#000080] leading-relaxed">
                دوره جامع ICDL
                <span className="block text-[#B8960F]">
                  مهارت‌های ضروری دنیای کار
                </span>
              </h2>
              <p className="text-gray-600 leading-9 mt-5 text-justify">
                ICDL مجموعه‌ای از توانایی‌های کاربردی در زمینه استفاده از
                کامپیوتر و نرم‌افزارهای اداری است که در بسیاری از محیط‌های
                کاری مورد استفاده قرار می‌گیرد. در این دوره، مهارت‌های پایه
                و موردنیاز برای فعالیت‌های اداری و حرفه‌ای آموزش داده می‌شود.
              </p>

              <div className="mt-7 bg-white border-r-4 border-[#D4AF37] rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <PresentationChartBarIcon className="w-8 h-8 text-[#000080]" />
                  <div>
                    <h3 className="font-bold text-[#000080]">
                      یادگیری مهارت‌های کاربردی
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      مناسب برای فعالیت‌های اداری و محیط‌های کاری
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.number}
                  className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-2xl font-extrabold text-[#D4AF37]">
                    {skill.number}
                  </span>
                  <h3 className="font-bold text-[#000080] mt-3">
                    {skill.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-7 mt-2">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <SectionTitle
            eyebrow="انتخاب مرکز آموزشی"
            title="چرا آموزشگاه بین‌المللی بشارت؟"
            description="بیش از ۲۶ سال تجربه در مسیر آموزش تخصصی و توسعه مهارت‌های کاربردی"
          />

          <div className="bg-[#000080] rounded-3xl p-7 md:p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="text-2xl font-extrabold text-[#D4AF37]">
                  آموزشگاه بین‌المللی بشارت
                </h3>
                <p className="leading-9 text-white/80 mt-5 text-justify">
                  آموزشگاه بین‌المللی بشارت با مدیریت مهندس ساناز فراهانی،
                  از سال ۱۳۷۹ فعالیت خود را در حوزه آموزش‌های تخصصی و مهارتی
                  آغاز کرده و با بیش از ۲۶ سال تجربه آموزشی، در مسیر توسعه
                  شایستگی‌های حرفه‌ای و توانمندسازی نیروی انسانی فعالیت می‌کند.
                </p>
                <p className="leading-9 text-white/80 mt-4 text-justify">
                  رویکرد آموزشی بشارت بر این اصل استوار است که یادگیری زمانی
                  ارزشمند خواهد بود که به مهارت واقعی و توانایی استفاده از
                  دانش در محیط کار منجر شود.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "دارنده مجوز اجرای طرح سرباز مهارت",
                  "دارای مجوز رسمی سازمان آموزش فنی و حرفه‌ای کشور",
                  "سابقه فعالیت آموزشی مستمر",
                  "دوره‌های تخصصی فناوری اطلاعات",
                  "مدرسان و متخصصان آموزشی",
                  "تمرکز بر آموزش کاربردی و مهارت شغلی",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-white border border-white/10 rounded-xl p-4"
                  >
                    <CheckBadgeIcon className="w-6 h-6 text-[#D4AF37] shrink-0" />
                    <span className="text-sm leading-7 text-[#000080]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F9FC]">
        <div className="max-w-5xl mx-auto px-5">
          <SectionTitle
            eyebrow="شرایط و ضوابط"
            title="شرایط بهره‌مندی از مشوق‌های سرباز ماهر"
            description="برای استفاده از مشوق‌های مهارت‌آموزی، صرف شرکت در یک دوره آموزشی کافی نیست."
          />

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-9">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {requirements.map((item, index) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/15 text-[#8A6D00] flex items-center justify-center text-sm font-bold shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-sm text-gray-700 leading-7">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-amber-50 border border-amber-200 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheckIcon className="w-6 h-6 text-amber-700 shrink-0" />
                <p className="text-sm leading-8 text-amber-900">
                  میزان و نوع مشوق‌ها، از جمله کسر خدمت، بر اساس ضوابط جاری
                  و تأیید مراجع مسئول تعیین می‌شود. ثبت‌نام در دوره به‌تنهایی
                  به معنای تضمین دریافت کسر خدمت نیست.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-5">
          <SectionTitle
            eyebrow="پاسخ به پرسش‌های شما"
            title="سؤالات متداول درباره دوره سرباز ماهر"
          />

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group bg-[#F8F9FC] border border-gray-100 rounded-xl p-5 open:border-[#D4AF37]/50 transition-all"
              >
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 font-bold text-[#000080] leading-7">
                    <QuestionMarkCircleIcon className="w-6 h-6 text-[#B8960F] shrink-0" />
                    {faq.question}
                  </span>
                  <span className="text-[#B8960F] text-2xl transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pr-9 mt-4 text-sm text-gray-600 leading-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="py-20 bg-[#000080] text-white scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#D4AF37] flex items-center justify-center mx-auto mb-6">
            <RocketLaunchIcon className="w-9 h-9 text-[#000080]" />
          </div>

          <span className="text-[#D4AF37] font-bold text-sm">
            شروع یک مسیر تازه
          </span>

          <h2 className="text-2xl md:text-4xl font-extrabold leading-relaxed mt-3">
            آینده شغلی خود را به بعد از سربازی موکول نکنید
          </h2>

          <p className="max-w-3xl mx-auto text-white/80 leading-9 mt-6">
            دوران پیش از خدمت می‌تواند نقطه شروعی برای یادگیری، رشد و ساختن
            آینده‌ای متفاوت باشد. با شرکت در دوره‌های مهارت‌آموزی آموزشگاه
            بین‌المللی بشارت، مهارت‌های کاربردی را فرا بگیرید و با آمادگی
            بیشتری برای ورود به بازار کار قدم بردارید.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">
            <a
              href="tel:+982165265563"
              className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F0D77A] text-[#000080] font-bold px-8 py-4 rounded-xl transition-all"
            >
              <PhoneIcon className="w-5 h-5" />
              تماس با آموزشگاه
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/40 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-xl transition-all"
            >
              <ClipboardDocumentCheckIcon className="w-5 h-5" />
              ارتباط با کارشناسان
            </Link>
          </div>

          <p className="mt-10 text-[#D4AF37] font-bold leading-8">
            آموزشگاه بین‌المللی بشارت؛ از مهارت‌آموزی تا اشتغال‌پذیری،
            همراه مسیر پیشرفت شما.
          </p>
        </div>
      </section>
    </main>
  );
}
