"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ClockIcon,
  AcademicCapIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  PresentationChartLineIcon,
  CpuChipIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  ChevronDownIcon,
  QuestionMarkCircleIcon,
  BookOpenIcon,
  UserGroupIcon,
  LightBulbIcon,
  BriefcaseIcon,
  PhoneIcon,
  MapPinIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/solid";

const FinancialMarketsCourses = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const markets = [
    {
      title: "فارکس (Forex)",
      icon: ChartBarIcon,
      description:
        "فارکس، بازار جهانی تبادل ارز و یکی از پرحجم‌ترین بازارهای مالی دنیاست. هنرجو با جفت‌ارزها، ساعت‌های معاملاتی، تأثیر نرخ بهره و اخبار اقتصادی آشنا می‌شود و تحلیل نمودار را به‌صورت عملی تمرین می‌کند.",
    },
    {
      title: "ارز دیجیتال (Cryptocurrency)",
      icon: CurrencyDollarIcon,
      description:
        "بازار رمزارزها بر فناوری بلاک‌چین استوار است و شبانه‌روز فعالیت دارد. آموزش این بازار، شناخت بیت‌کوین و آلت‌کوین‌ها، امنیت کیف پول، بررسی پروژه‌ها و مدیریت نوسان‌های شدید قیمت را در بر می‌گیرد.",
    },
    {
      title: "بورس",
      icon: PresentationChartLineIcon,
      description:
        "در بورس، شما در مالکیت شرکت‌ها سهیم می‌شوید. هنرجو می‌آموزد صورت‌های مالی را بررسی کند، ارزش سهام را بسنجد، نمودار را بخواند و سبدی متناسب با هدف و میزان ریسک‌پذیری خود بچیند.",
    },
    {
      title: "طلا",
      icon: CurrencyDollarIcon,
      description:
        "طلا، دارایی شناخته‌شده‌ای برای حفظ ارزش است، اما قیمت آن نیز نوسان دارد. در این بخش، عوامل اثرگذار بر اونس جهانی، نقش نرخ ارز در قیمت داخلی و مفهوم حباب سکه بررسی می‌شود. هنرجو همچنین با تفاوت طلای فیزیکی، صندوق‌های طلا و معاملات اونس جهانی آشنا می‌شود.",
    },
  ];

  const courseList = [
    {
      title: "تحلیلگر بازارهای مالی بین‌المللی",
      hours: "۱۰۰ ساعت",
      audience: "یادگیری جامع تحلیل فارکس و بازارهای جهانی",
      href: "/courses/international-financial-market-analyst",
    },
    {
      title: "معامله‌گری بورس بین‌الملل",
      hours: "۶۰ ساعت",
      audience: "آموزش عملی معامله در بازارهای جهانی",
      href: "/courses/international-stock-trading",
    },
    {
      title: "تحلیل بازارهای مالی بین‌المللی (سند حرفه)",
      hours: "۳۰ ساعت",
      audience: "آموزش فشرده مهارت تحلیل",
      href: "/courses/international-financial-market-analysis",
    },
    {
      title: "معامله‌گری ارزهای دیجیتال",
      hours: "۳۰ ساعت",
      audience: "ورود اصولی به بازار رمزارز",
      href: "/courses/cryptocurrency-trading",
    },
    {
      title: "استخراج ارز دیجیتال",
      hours: "۳۰ ساعت",
      audience: "شناخت فنی و اقتصادی ماینینگ",
      href: "/courses/cryptocurrency-mining",
    },
    {
      title: "برنامه‌نویسی بلاک‌چین",
      hours: "۸۵ ساعت",
      audience: "ورود به حوزه توسعه بلاک‌چین",
      href: "/courses/blockchain-programming",
    },
  ];

  const courses = [
    {
      category: "دوره‌های فارکس و بازارهای مالی بین‌المللی",
      items: [
        {
          title: "تحلیلگر بازارهای مالی بین‌المللی",
          hours: "۱۰۰ ساعت",
          code: "۲۴۱۳۴۰۴۵۰۰۱۰۰۰۱",
          intro:
            "این دوره جامع‌ترین دوره این مجموعه است. ۳۷ ساعت آن به مباحث نظری و ۶۳ ساعت به کار عملی اختصاص دارد؛ بنابراین بخش عمده آموزش پای نمودار و با تمرین می‌گذرد.",
          topics: [
            "ساختار بازار فارکس، جفت‌ارزها، طلا، نفت و شاخص‌های جهانی",
            "تحلیل تکنیکال: روند، حمایت و مقاومت، الگوهای قیمتی و اندیکاتورها",
            "تحلیل فاندامنتال: نرخ بهره، تورم، تقویم اقتصادی و اخبار جهانی",
            "روان‌شناسی بازار، مدیریت ریسک و سرمایه",
            "تدوین گزارش تحلیلی و برنامه معاملاتی",
          ],
          result:
            "توانایی تحلیل مستقل بازارهای جهانی و ارائه تحلیل مستند.",
      
        },
        {
          title: "معامله‌گری بورس بین‌الملل",
          hours: "۶۰ ساعت",
          code: "۳۳۱۱۳۰۴۵۰۰۲۰۰۴۱",
          intro:
            "تحلیل درست زمانی ارزش دارد که به اجرای منظم برسد. این دوره بر مهارت اجرا تمرکز دارد: انتخاب موقعیت، ثبت سفارش، تعیین حجم و خروج به‌موقع.",
          topics: [
            "مفاهیم پیپ، لات، اسپرد، مارجین و خطرات اهرم",
            "کار با پلتفرم معاملاتی و انواع سفارش",
            "سبک‌های اسکلپ، معاملات روزانه، سوئینگ و پوزیشن",
            "تعیین حد ضرر، حد سود و حجم معامله",
            "تمرین در حساب آزمایشی و ثبت ژورنال معاملاتی",
          ],
          result:
            "داشتن یک برنامه معاملاتی شخصی و انضباط لازم برای اجرای آن.",
      
        },
        {
          title: "تحلیل بازارهای مالی بین‌المللی (سند حرفه)",
          hours: "۳۰ ساعت",
          code: null,
          intro:
            "این دوره شایستگی شامل ۱۰ ساعت آموزش نظری و ۲۰ ساعت آموزش عملی است و برای کسانی طراحی شده که می‌خواهند مهارت تحلیل را در زمانی کوتاه‌تر بیاموزند.",
          topics: [
            "شناخت بازارها و عوامل اثرگذار بر قیمت",
            "خواندن نمودار و تشخیص روند",
            "ترکیب داده‌های اقتصادی با تحلیل نمودار",
            "ارزیابی ریسک پیش از تصمیم‌گیری",
          ],
          result:
            "آشنایی کاربردی با تحلیل بازار و آمادگی برای دوره‌های جامع‌تر.",
      
        },
      ],
    },
    {
      category: "دوره‌های ارز دیجیتال و بلاک‌چین",
      items: [
        {
          title: "معامله‌گری ارزهای دیجیتال",
          hours: "۳۰ ساعت",
          code: null,
          intro:
            "بازار رمزارز تعطیلی ندارد و نوسان آن بسیار بیشتر از بازارهای سنتی است. این دوره، امنیت دارایی و مدیریت ریسک را در کنار مهارت تحلیل و معامله آموزش می‌دهد.",
          topics: [
            "بلاک‌چین، بیت‌کوین، اتریوم، آلت‌کوین‌ها و استیبل‌کوین‌ها",
            "کیف پول، عبارت بازیابی و انتقال امن دارایی",
            "کار با صرافی و انواع سفارش",
            "تحلیل تکنیکال نمودار و تحلیل بنیادی پروژه‌ها",
            "شناسایی پروژه‌های کلاهبرداری و مدیریت سرمایه",
          ],
          result:
            "توانایی نگهداری امن دارایی دیجیتال و تصمیم‌گیری بر پایه تحلیل.",
   
        },
        {
          title: "استخراج ارز دیجیتال",
          hours: "۳۰ ساعت",
          code: null,
          intro:
            "استخراج، ستون امنیت شبکه‌هایی مانند بیت‌کوین است. این دوره، ماینینگ را به‌عنوان یک فعالیت فنی با هزینه برق، تجهیزات و الزامات قانونی مشخص بررسی می‌کند.",
          topics: [
            "سازوکار اثبات کار و نقش ماینر در شبکه",
            "آشنایی با تجهیزات، نرخ هش و مصرف انرژی",
            "راه‌اندازی، استخر استخراج، خنک‌سازی و نگهداری",
            "محاسبه هزینه، درآمد و نقطه سر‌به‌سر",
            "الزامات ایمنی و مجوزهای قانونی استخراج در ایران",
          ],
          result:
            "توانایی ارزیابی فنی و اقتصادی یک طرح استخراج پیش از سرمایه‌گذاری.",
     
        },
        {
          title: "برنامه‌نویسی بلاک‌چین",
          hours: "۸۵ ساعت",
          code: null,
          intro:
            "این دوره شامل ۳۰ ساعت آموزش نظری و ۵۵ ساعت آموزش عملی است و برای کسانی طراحی شده که می‌خواهند سازنده این فناوری باشند. مدرک ورودی این استاندارد دیپلم است و آشنایی قبلی با برنامه‌نویسی، یادگیری را بسیار آسان‌تر می‌کند.",
          topics: [
            "معماری بلاک‌چین، رمزنگاری و سازوکارهای اجماع",
            "طراحی و نوشتن قرارداد هوشمند",
            "آزمایش و استقرار قرارداد در شبکه آزمایشی",
            "آشنایی با ساختار برنامه‌های غیرمتمرکز",
            "اصول امنیت و خطاهای رایج در قراردادهای هوشمند",
          ],
          result:
            "انجام یک پروژه عملی و آمادگی برای ورود به مسیر توسعه بلاک‌چین.",
      
        },
      ],
    },
  ];

  const advantages = [
    {
      title: "۲۶ سال سابقه آموزشی",
      description:
        "آموزشگاه بین‌المللی بشارت در سال ۱۳۷۹ به مدیریت و بنیان‌گذاری ساناز فراهانی آغاز به کار کرد و بیش از دو دهه تجربه مستمر در آموزش‌های مهارتی دارد.",
      icon: AcademicCapIcon,
    },
    {
      title: "آموزش بر پایه استاندارد رسمی",
      description:
        "عنوان و ساعت دوره‌ها با استانداردهای سازمان آموزش فنی و حرفه‌ای کشور هماهنگ است.",
      icon: ShieldCheckIcon,
    },
    {
      title: "تمرکز بر کار عملی",
      description:
        "هنرجویان روی نمودار، پلتفرم و پروژه واقعی تمرین می‌کنند و فقط شنونده درس نیستند.",
      icon: PresentationChartLineIcon,
    },
    {
      title: "جلسات لایو ترید",
      description:
        "هنرجویان تحلیل و تصمیم‌گیری را در بازار زنده و در کنار مدرس تجربه می‌کنند.",
      icon: ChartBarIcon,
    },
    {
      title: "کانال سیگنال",
      description:
        "موقعیت‌های معاملاتی همراه با حد سود و حد ضرر منتشر می‌شود تا یادگیری پس از کلاس نیز ادامه یابد.",
      icon: ChatBubbleLeftRightIcon,
    },
    {
      title: "گواهینامه رسمی و مدرک بین‌المللی",
      description:
        "هنرجویان در کنار گواهینامه فنی و حرفه‌ای، امکان دریافت مدرک بین‌المللی را نیز دارند.",
      icon: GlobeAltIcon,
    },
    {
      title: "همه مسیرها در یک مجموعه",
      description:
        "آموزش فارکس، ارز دیجیتال، بورس، طلا و بلاک‌چین در کنار دوره‌های کامپیوتر، حسابداری، هوش مصنوعی و مدیریت کسب‌وکار ارائه می‌شود.",
      icon: BookOpenIcon,
    },
    {
      title: "آموزش مسئولانه",
      description:
        "در کلاس‌ها وعده سود داده نمی‌شود. مدیریت ریسک و حفظ سرمایه، بخش ثابت آموزش معامله‌گری است.",
      icon: LightBulbIcon,
    },
    {
      title: "مشاوره پیش از ثبت‌نام",
      description:
        "کارشناسان ما سطح و هدف شما را بررسی می‌کنند و دوره مناسب را پیشنهاد می‌دهند.",
      icon: UserGroupIcon,
    },
  ];

  const recommendations = [
    ["تازه با رمزارز آشنا شده‌اید و می‌خواهید اصولی شروع کنید", "معامله‌گری ارزهای دیجیتال"],
    ["می‌خواهید فارکس و بازارهای جهانی را کامل بیاموزید", "تحلیلگر بازارهای مالی بین‌المللی"],
    ["به تحلیل طلا و اونس جهانی علاقه دارید", "تحلیلگر بازارهای مالی بین‌المللی"],
    ["می‌خواهید سهام بورس ایران را تحلیل کنید", "تحلیل تکنیکال بورس یا تحلیلگری بنیادی"],
    ["تحلیل را می‌شناسید و در اجرای معامله ضعف دارید", "معامله‌گری بورس بین‌الملل"],
    ["زمان محدودی دارید و به آموزش فشرده نیاز دارید", "تحلیل بازارهای مالی بین‌المللی (سند حرفه)"],
    ["قصد بررسی یک طرح ماینینگ را دارید", "استخراج ارز دیجیتال"],
    ["به برنامه‌نویسی و فناوری علاقه‌مندید", "برنامه‌نویسی بلاک‌چین"],
  ];

  const faqs = [
    {
      question: "برای شروع به دانش قبلی نیاز دارم؟",
      answer:
        "برای دوره معامله‌گری ارزهای دیجیتال خیر؛ آموزش با مفاهیم پایه آغاز می‌شود. در برنامه‌نویسی بلاک‌چین، آشنایی اولیه با برنامه‌نویسی توصیه می‌شود.",
    },
    {
      question: "ابتدا فارکس را بیاموزم یا ارز دیجیتال؟",
      answer:
        "به هدف شما بستگی دارد. اصول تحلیل و مدیریت سرمایه در هر دو بازار مشترک است، اما ساختار، ساعت معاملات و ریسک آن‌ها تفاوت دارد. مشاوران آموزشگاه بین‌المللی بشارت در این انتخاب راهنمای شما هستند.",
    },
    {
      question: "آیا پس از دوره، سود من تضمین می‌شود؟",
      answer:
        "خیر. هیچ آموزشی سود را تضمین نمی‌کند. هدف دوره، افزایش دانش، کاهش خطاهای رایج و مدیریت بهتر ریسک است.",
    },
    {
      question: "گواهینامه فنی و حرفه‌ای را چه نهادی صادر می‌کند؟",
      answer:
        "سازمان آموزش فنی و حرفه‌ای کشور، پس از قبولی هنرجو در آزمون، گواهینامه رسمی مهارت را صادر می‌کند.",
    },
    {
      question: "مدرک بین‌المللی هم دریافت می‌کنم؟",
      answer:
        "بله، امکان دریافت مدرک بین‌المللی فراهم است. این مدرک از گواهینامه فنی و حرفه‌ای جداست و شرایط آن در مشاوره پیش از ثبت‌نام توضیح داده می‌شود.",
    },
    {
      question: "جلسات لایو ترید چه تفاوتی با کلاس دارد؟",
      answer:
        "در کلاس، مفاهیم و ابزارها را می‌آموزید. در لایو ترید، همان ابزارها در بازار زنده به کار گرفته می‌شوند و روند تصمیم‌گیری را می‌بینید.",
    },
    {
      question: "می‌توانم فقط با کانال سیگنال معامله کنم؟",
      answer:
        "توصیه نمی‌کنیم. سیگنال ابزاری کمکی است و بدون دانش تحلیل و مدیریت سرمایه، ریسک معامله را بالا می‌برد.",
    },
    {
      question: "وضعیت قانونی این بازارها در ایران چگونه است؟",
      answer:
        "پرداخت با رمزارز در داخل کشور ممنوع است و استخراج به مجوز نیاز دارد. هیچ بروکر فارکسی نیز در ایران مجوز فعالیت ندارد. دوره‌ها، جلسات لایو ترید و کانال سیگنال با هدف آموزش ارائه می‌شوند و دعوت به سرمایه‌گذاری یا معرفی بروکر و صرافی به شمار نمی‌روند. پیش از هر اقدام، آخرین مقررات را بررسی کنید.",
    },
  ];

  const SectionTitle = ({ eyebrow, title, description }) => (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-sm font-bold text-[#9A7415]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-black leading-relaxed text-[#000080] md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-8 text-gray-600">{description}</p>
      )}
      <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#D4AF37]" />
    </div>
  );

  return (
    <main dir="rtl" className="overflow-hidden bg-white text-[#1A1A2E]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#000080] px-5 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-blue-900/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#D4AF37]">
              دپارتمان بورس و سرمایه‌گذاری
            </span>

            <h1 className="text-3xl font-black leading-relaxed md:text-5xl">
              بورس و سرمایه‌گذاری
            </h1>

            <p className="mt-7 text-lg leading-9 text-gray-200 md:text-xl">
              بازارهای مالی جهانی شبانه‌روز در حرکت‌اند، اما فرصت آن‌ها به کسی
              می‌رسد که پیش از سرمایه، دانش خود را وارد بازار کند. یک تصمیم
              عجولانه می‌تواند نتیجه ماه‌ها پس‌انداز را از بین ببرد و یک آموزش
              اصولی می‌تواند جلوی همان تصمیم را بگیرد.
            </p>

            <p className="mt-5 leading-9 text-gray-300">
              آموزشگاه بین‌المللی بشارت آموزش چهار بازار فارکس (Forex)، ارز
              دیجیتال (Cryptocurrency)، بورس و طلا را در یک مجموعه گرد آورده
              است. دوره‌ها بر پایه استانداردهای سازمان آموزش فنی و حرفه‌ای
              کشور برگزار می‌شوند و هر هنرجو متناسب با هدف خود مسیر مشخصی دارد:
              تحلیل بازار، معامله‌گری، شناخت استخراج رمزارز یا برنامه‌نویسی
              بلاک‌چین. جلسات لایو ترید، کانال سیگنال و امکان دریافت مدرک
              بین‌المللی نیز این مسیر را کامل می‌کند.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-3.5 font-bold text-[#000080] transition hover:bg-[#e6c45c]"
              >
                مشاهده دوره‌ها
                <ArrowLeftIcon className="h-5 w-5" />
              </a>
              <a
                href="tel:02165265563"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                مشاوره و ثبت‌نام
                <PhoneIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["۴ بازار تخصصی", "فارکس، رمزارز، بورس و طلا"],
              ["دوره‌های استاندارد", "بر پایه استانداردهای رسمی"],
              ["آموزش عملی", "تمرین و تحلیل کاربردی"],
              ["۲۶ سال تجربه", "سابقه آموزشی بشارت"],
            ].map(([title, subtitle]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur"
              >
                <p className="text-lg font-black text-[#D4AF37]">{title}</p>
                <p className="mt-2 text-sm leading-7 text-gray-300">
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="چهار بازار، یک مسیر آموزشی"
            title="با بازارهای مالی بیشتر آشنا شوید"
            description="هر بازار ویژگی‌ها، فرصت‌ها و ریسک‌های خاص خود را دارد. در دوره‌های بشارت می‌توانید مسیر آموزشی متناسب با علاقه و هدف خود را انتخاب کنید."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((market) => {
              const Icon = market.icon;
              return (
                <div
                  key={market.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#000080] transition group-hover:bg-[#000080]">
                    <Icon className="h-7 w-7 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-4 text-xl font-black text-[#000080]">
                    {market.title}
                  </h3>
                  <p className="text-sm leading-8 text-gray-600">
                    {market.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course table */}
      <section id="courses" className="bg-gray-50 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="مسیرهای آموزشی"
            title="دوره‌های ارز دیجیتال و فارکس در یک نگاه"
            description="عنوان و ساعت این دوره‌ها بر اساس فهرست استانداردهای سازمان آموزش فنی و حرفه‌ای کشور است."
          />

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-right">
                <thead className="bg-[#000080] text-white">
                  <tr>
                    <th className="px-5 py-5 font-bold">عنوان دوره</th>
                    <th className="px-5 py-5 font-bold">مدت</th>
                    <th className="px-5 py-5 font-bold">مناسب برای</th>
              </tr>
                </thead>
                <tbody>
                  {courseList.map((course, index) => (
                    <tr
                      key={course.title}
                      className={`border-b border-gray-100 transition hover:bg-[#D4AF37]/5 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50/70"
                      }`}
                    >
                      <td className="px-5 py-5 font-bold text-[#000080]">
                        {course.title}
                      </td>
                      <td className="px-5 py-5 font-bold text-[#9A7415]">
                        {course.hours}
                      </td>
                      <td className="px-5 py-5 text-sm leading-7 text-gray-600">
                        {course.audience}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-gray-500">
            برای دریافت اطلاعات دقیق درباره شرایط شرکت در دوره‌ها و جزئیات
            استانداردهای آموزشی، با کارشناسان آموزشگاه تماس بگیرید.
          </p>
        </div>
      </section>

      {/* Detailed courses */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="معرفی تخصصی دوره‌ها"
            title="دوره‌های فارکس و بازارهای مالی بین‌المللی"
            description="از یادگیری تحلیل بازار تا اجرای معاملات؛ مهارت‌های موردنیاز خود را به‌صورت مرحله‌به‌مرحله فرا بگیرید."
          />

          {courses.map((group, groupIndex) => (
            <div key={group.category} className="mb-16 last:mb-0">
              <div className="mb-8 flex items-center gap-3">
                <div className="h-9 w-1.5 rounded-full bg-[#D4AF37]" />
                <h3 className="text-xl font-black text-[#000080] md:text-2xl">
                  {group.category}
                </h3>
              </div>

              <div className="grid gap-7">
                {group.items.map((course, index) => (
                  <article
                    key={course.title}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <div className="border-b border-gray-100 bg-[#000080] p-6 text-white md:flex md:items-center md:justify-between">
                      <div>
                        <h4 className="text-xl font-black leading-relaxed text-[#D4AF37]">
                          {course.title}
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-300">
                          <span className="inline-flex items-center gap-2">
                            <ClockIcon className="h-4 w-4 text-[#D4AF37]" />
                            {course.hours}
                          </span>
                          {course.code && (
                            <span className="inline-flex items-center gap-2">
                              <AcademicCapIcon className="h-4 w-4 text-[#D4AF37]" />
                              کد استاندارد: {course.code}
                            </span>
                          )}
                        </div>
                      </div>

                    </div>

                    <div className="p-6 md:p-8">
                      <p className="leading-9 text-gray-600">
                        {course.intro}
                      </p>

                      <h5 className="mb-5 mt-7 font-black text-[#000080]">
                        آنچه می‌آموزید:
                      </h5>

                      <ul className="grid gap-4 sm:grid-cols-2">
                        {course.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-3 text-sm leading-8 text-gray-600"
                          >
                            <CheckCircleIcon className="mt-1 h-5 w-5 shrink-0 text-[#D4AF37]" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 rounded-xl border-r-4 border-[#D4AF37] bg-[#D4AF37]/10 p-5">
                        <p className="font-black text-[#000080]">
                          دستاورد دوره
                        </p>
                        <p className="mt-2 leading-8 text-gray-700">
                          {course.result}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Iran stock market */}
      <section className="bg-[#000080] px-5 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="بازار سرمایه ایران"
            title="دوره‌های بورس ایران"
            description="مهارت تحلیل در همه بازارها کاربرد دارد. علاقه‌مندان به بورس ایران می‌توانند این دو دوره را جداگانه یا در کنار دوره‌های دیگر بگذرانند."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "تحلیل تکنیکال بورس",
                description:
                  "خواندن نمودار سهام، الگوها، اندیکاتورها و تعیین نقاط ورود و خروج.",
                href: "/courses/technical-analysis",
              },
              {
                title: "تحلیلگری بنیادی (فاندامنتال)",
                description:
                  "بررسی صورت‌های مالی، تحلیل صنعت و ارزش‌گذاری سهام.",
                href: "/courses/fundamental-analysis",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-7"
              >
                <ChartBarIcon className="mb-5 h-10 w-10 text-[#D4AF37]" />
                <h3 className="text-xl font-black text-[#D4AF37]">
                  {item.title}
                </h3>
                <p className="mt-4 leading-8 text-gray-300">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-white transition hover:text-[#D4AF37]"
                >
                  مشاهده دوره
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live trading and signals */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="فراتر از کلاس"
            title="لایو ترید و کانال سیگنال"
            description="فاصله میان دانستن و معامله کردن، با تمرین در شرایط واقعی بازار پر می‌شود. آموزشگاه بین‌المللی بشارت دو امکان ویژه را برای همین مرحله در اختیار هنرجویان معامله‌گری و تحلیل قرار می‌دهد."
          />

          <div className="grid gap-7 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#000080]">
                <PresentationChartLineIcon className="h-8 w-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-black text-[#000080]">
                جلسات لایو ترید
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                در جلسات لایو ترید، بازار به‌صورت زنده تحلیل می‌شود و هنرجو
                روند تصمیم‌گیری مدرس را مرحله‌به‌مرحله می‌بیند.
              </p>

              <ul className="mt-6 space-y-4">
                {[
                  "تحلیل زنده نمودار و بررسی سناریوهای پیش رو",
                  "مشاهده دلیل ورود، خروج یا صرف‌نظر کردن از معامله",
                  "تعیین حد ضرر و حجم معامله در لحظه",
                  "مدیریت هیجان هنگام نوسان و انتشار اخبار",
                  "پرسش و پاسخ مستقیم و مرور خطاهای رایج",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-gray-600">
                    <CheckCircleIcon className="mt-1 h-5 w-5 shrink-0 text-[#D4AF37]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#000080]">
                <ChatBubbleLeftRightIcon className="h-8 w-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-black text-[#000080]">
                کانال سیگنال
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                کانال سیگنال، ادامه آموزش در بیرون از کلاس است. هنرجو موقعیت‌های
                معرفی‌شده را با تحلیل خود مقایسه می‌کند و به‌مرور، مهارت تشخیص
                مستقل را به دست می‌آورد.
              </p>

              <ul className="mt-6 space-y-4">
                {[
                  "معرفی موقعیت‌های معاملاتی همراه با محدوده ورود، حد سود و حد ضرر",
                  "فرصتی برای سنجش تحلیل شخصی در برابر تحلیل مدرس",
                  "همراهی با هنرجو در کنار تمرین‌های کلاس",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-gray-600">
                    <CheckCircleIcon className="mt-1 h-5 w-5 shrink-0 text-[#D4AF37]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-xl bg-red-50 p-4 text-sm leading-8 text-red-700">
                سیگنال جایگزین دانش و تصمیم شما نیست. هیچ سیگنالی سود را تضمین
                نمی‌کند و مسئولیت نهایی هر معامله با معامله‌گر است.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course recommendation */}
      <section className="bg-gray-50 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="انتخاب مسیر مناسب"
            title="کدام دوره برای شما مناسب است؟"
            description="هدف و سطح فعلی شما مشخص می‌کند که کدام مسیر آموزشی انتخاب مناسب‌تری خواهد بود."
          />

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-right">
                <thead className="bg-[#000080] text-white">
                  <tr>
                    <th className="px-6 py-5">هدف شما</th>
                    <th className="px-6 py-5">دوره پیشنهادی</th>
                  </tr>
                </thead>
                <tbody>
                  {recommendations.map(([goal, course], index) => (
                    <tr
                      key={goal}
                      className={`border-b border-gray-100 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <td className="px-6 py-5 leading-8 text-gray-600">
                        {goal}
                      </td>
                      <td className="px-6 py-5 font-bold leading-8 text-[#000080]">
                        {course}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="چرا بشارت؟"
            title="چرا آموزشگاه بین‌المللی بشارت؟"
            description="ترکیب تجربه آموزشی، آموزش عملی و مسیرهای متنوع مهارتی، بستری برای یادگیری اصولی فراهم می‌کند."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-lg"
                >
                  <Icon className="mb-5 h-9 w-9 text-[#D4AF37]" />
                  <h3 className="text-lg font-black text-[#000080]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-8 text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="bg-gray-50 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="اعتبار آموزشی"
            title="گواهینامه فنی و حرفه‌ای و مدرک بین‌المللی"
          />

          <div className="grid gap-7 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#000080]">
                <AcademicCapIcon className="h-8 w-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-xl font-black text-[#000080]">
                گواهینامه سازمان آموزش فنی و حرفه‌ای کشور
              </h3>
              <p className="mt-5 leading-9 text-gray-600">
                هنرجویان پس از پایان دوره برای آزمون سازمان آموزش فنی و حرفه‌ای
                کشور معرفی می‌شوند. پذیرفته‌شدگان آزمون، گواهینامه رسمی مهارت
                را به نام خود دریافت می‌کنند. این گواهینامه پشتوانه‌ای معتبر
                برای رزومه و مسیر شغلی است.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#000080]">
                <GlobeAltIcon className="h-8 w-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-xl font-black text-[#000080]">
                مدرک بین‌المللی
              </h3>
              <p className="mt-5 leading-9 text-gray-600">
                هنرجویانی که به فعالیت یا همکاری بین‌المللی فکر می‌کنند،
                می‌توانند برای دریافت مدرک بین‌المللی نیز اقدام کنند. مشاوران
                آموزشگاه بین‌المللی بشارت پیش از ثبت‌نام، نهاد صادرکننده،
                شرایط دریافت و کاربرد این مدرک را به شما توضیح می‌دهند.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="آینده شغلی"
            title="فرصت‌های شغلی"
            description="مهارت‌های این دپارتمان در مسیرهای شغلی گوناگونی کاربرد دارند."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "تحلیلگر بازارهای مالی و رمزارز",
              "معامله‌گر با سرمایه شخصی",
              "تولیدکننده محتوای تخصصی مالی",
              "کارشناس فنی تجهیزات استخراج در مراکز دارای مجوز",
              "توسعه‌دهنده قرارداد هوشمند و بلاک‌چین",
            ].map((job) => (
              <div
                key={job}
                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5"
              >
                <BriefcaseIcon className="h-7 w-7 shrink-0 text-[#D4AF37]" />
                <p className="font-bold leading-7 text-[#000080]">{job}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration steps */}
      <section className="bg-[#000080] px-5 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            eyebrow="شروع یادگیری"
            title="مراحل ثبت‌نام"
            description="برای شروع مسیر آموزشی خود کافی است مراحل زیر را دنبال کنید."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "با آموزشگاه بین‌المللی بشارت تماس بگیرید و درخواست مشاوره ثبت کنید.",
              "دوره مناسب را با کمک مشاور انتخاب کنید.",
              "ثبت‌نام را کامل کنید و برنامه کلاس را دریافت کنید.",
              "در کلاس‌ها و تمرین‌های عملی شرکت کنید.",
              "برای آزمون فنی و حرفه‌ای معرفی شوید و پس از قبولی، گواهینامه بگیرید.",
              "در صورت تمایل، برای دریافت مدرک بین‌المللی اقدام کنید.",
            ].map((step, index) => (
              <div
                key={step}
                className="flex gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37] font-black text-[#000080]">
                  {index + 1}
                </div>
                <p className="text-sm leading-8 text-gray-200">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <SectionTitle
            eyebrow="پاسخ به پرسش‌های شما"
            title="پرسش‌های متداول"
            description="پاسخ مهم‌ترین سؤالات درباره دوره‌های بورس و سرمایه‌گذاری آموزشگاه بشارت."
          />

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-right transition hover:bg-gray-50"
                  aria-expanded={openFaq === index}
                >
                  <span className="font-bold leading-8 text-[#000080]">
                    {faq.question}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-[#D4AF37] transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-gray-100 px-5 py-5">
                    <p className="leading-9 text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-[#000080] px-5 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl border border-[#D4AF37]/30 bg-white/[0.05] p-7 text-center md:p-12">
            <span className="inline-block rounded-full bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#D4AF37]">
              قدم بعدی شما
            </span>

            <h2 className="mt-6 text-2xl font-black leading-relaxed md:text-4xl">
              مسیر خود را با دانش آغاز کنید
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-9 text-gray-300">
              بازار همیشه فرصت تازه‌ای خواهد داشت؛ مهم این است که شما برای آن
              آماده باشید. برای دریافت مشاوره و انتخاب دوره مناسب با آموزشگاه
              بین‌المللی بشارت تماس بگیرید.
            </p>

            <div className="mx-auto mt-10 grid max-w-2xl gap-5 text-right sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-1 h-6 w-6 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-bold text-[#D4AF37]">نشانی</p>
                  <p className="mt-2 text-sm leading-7 text-gray-300">
                    شهریار، بلوار رسول اکرم (ص)، جنب بانک ملی، کوچه شقایق
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PhoneIcon className="mt-1 h-6 w-6 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-bold text-[#D4AF37]">تلفن تماس</p>
                  <div className="mt-2 flex flex-col gap-2 text-sm text-gray-300">
                    <a href="tel:02165265563" dir="ltr" className="w-fit hover:text-[#D4AF37]">
                      ۰۲۱۶۵۲۶۵۵۶۳
                    </a>
                    <a href="tel:02165265564" dir="ltr" className="w-fit hover:text-[#D4AF37]">
                      ۰۲۱۶۵۲۶۵۵۶۴
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ChatBubbleLeftRightIcon className="mt-1 h-6 w-6 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-bold text-[#D4AF37]">واتساپ</p>
                  <a
                    href="https://wa.me/989302758881"
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-2 inline-block text-sm text-gray-300 hover:text-[#D4AF37]"
                  >
                    ۰۹۳۰۲۷۵۸۸۸۱
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GlobeAltIcon className="mt-1 h-6 w-6 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-bold text-[#D4AF37]">وب‌سایت</p>
                  <a
                    href="https://besharatacademy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm text-gray-300 hover:text-[#D4AF37]"
                  >
                    besharatacademy.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="tel:02165265563"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-8 py-4 font-black text-[#000080] transition hover:bg-[#e6c45c]"
              >
                تماس برای مشاوره
                <PhoneIcon className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/989302758881"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/60 px-8 py-4 font-bold text-[#D4AF37] transition hover:bg-[#D4AF37]/10"
              >
                پیام در واتساپ
                <ChatBubbleLeftRightIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-red-400/30 bg-red-500/10 p-5">
            <p className="text-sm font-bold leading-8 text-red-300">
              هشدار ریسک: معامله در بازارهای فارکس، ارز دیجیتال، بورس و طلا با
              ریسک همراه است و ممکن است به از دست رفتن بخشی از سرمایه یا تمام
              آن منجر شود. این صفحه جنبه آموزشی دارد و توصیه سرمایه‌گذاری نیست.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FinancialMarketsCourses;