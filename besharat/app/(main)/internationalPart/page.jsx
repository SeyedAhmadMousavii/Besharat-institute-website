
export const metadata = {
  title: "خدمات بین‌المللی بشارت و D&T | آموزش، تجارت و سرمایه‌گذاری در عمان",
  description:
    "خدمات بین‌المللی بشارت و شرکت D&T در عمان؛ صادرات و واردات، ترخیص کالا، مشاوره بازرگانی، آموزش تجارت بین‌الملل، تورهای تجاری، خدمات اقامت و همکاری با TMGM.",
  keywords:
    "بشارت، D&T عمان، المدار الجدید للتطویر والتجارة، صادرات و واردات، ترخیص کالا، مشاوره بازرگانی، آموزش صادرات، تور تجاری عمان، ثبت شرکت عمان، اقامت عمان، TMGM، دموراژ، دیتنشن، ترانشیپمنت، RFQ، RFP، کوتاژ گمرکی، TSC، کالای متروکه",};

import Image from "next/image";
import {
  GlobeAltIcon,
  BuildingOffice2Icon,
  AcademicCapIcon,
  BriefcaseIcon,
  TruckIcon,
  HomeModernIcon,
  BookOpenIcon,
  CheckBadgeIcon,
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  ChartBarIcon,
  ArrowTopRightOnSquareIcon,
  BuildingStorefrontIcon,
  BuildingLibraryIcon,
  UserGroupIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  KeyIcon,
  TruckIcon as VehicleIcon,
  CubeIcon,
  Squares2X2Icon,
  PresentationChartLineIcon,
  DocumentCheckIcon,
  ClipboardDocumentListIcon,
  BanknotesIcon,
  MagnifyingGlassIcon,
  AcademicCapIcon as EducationIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  SignalIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";
import PhotoGallery from "../components/Gallery/page";
import BookPromo from "../components/bookPromo/page";

const company = {
  name: "D&T Development and Trade",
  arabicName: "المدار الجدید للتطویر والتجارة ش.ش.و",
  email: "Dt.oman@gmail.com",
  phone: "+96895330139",
  address: "سلطنت عمان، مسقط، وادی العذیبه، طبقه اول",
};

const pillars = [
  {
    number: "01",
    icon: AcademicCapIcon,
    title: "آموزش و توسعه مهارت",
    subtitle: "EDUCATION & DEVELOPMENT",
    description:
      "آموزش تخصصی بازارهای مالی، تجارت بین‌الملل و همراهی متقاضیان تحصیل در خارج از کشور با رویکرد مهارت‌محور و کاربردی.",
    href: "#education",
  },
  {
    number: "02",
    icon: GlobeAltIcon,
    title: "خدمات بین‌المللی",
    subtitle: "INTERNATIONAL SERVICES",
    description:
      "ارائه خدمات مشاوره و پیگیری امور ثبت شرکت، اقامت، اسکان، اجاره خودرو و خرید ملک در سلطنت عمان.",
    href: "#international",
  },
  {
    number: "03",
    icon: BuildingStorefrontIcon,
    title: "بازرگانی و تجارت",
    subtitle: "TRADE & COMMERCE",
    description:
      "توسعه ارتباطات تجاری، تأمین کالا و پیگیری فرایندهای صادرات و واردات در حوزه محصولات صنعتی، غذایی و ساختمانی.",
    href: "#trade",
  },
  {
    number: "04",
    icon: ChartBarIcon,
    title: "بازارهای مالی",
    subtitle: "FINANCIAL MARKETS",
    description:
      "آموزش بازارهای مالی و معرفی خدمات و زیرساخت‌های معاملاتی از طریق همکاری با بروکر بین‌المللی TMGM.",
    href: "#tmgm",
  },
];

const educationServices = [
  {
    icon: ChartBarIcon,
    title: "آموزش بازارهای مالی",
    english: "Forex & Crypto Education",
    description:
      "برگزاری دوره‌های آموزشی بازار فارکس و ارزهای دیجیتال از سطح مقدماتی تا پیشرفته با تمرکز بر شناخت ساختار بازار، تحلیل تکنیکال، تحلیل بنیادی، مدیریت سرمایه، مدیریت ریسک و روان‌شناسی معامله‌گری. هدف این دوره‌ها توسعه توانایی تحلیل و تصمیم‌گیری آگاهانه است، نه وعده کسب سود قطعی.",
    features: [
      "تحلیل تکنیکال و نمودارخوانی",
      "تحلیل بنیادی و اخبار اقتصادی",
      "مدیریت ریسک و سرمایه",
      "طراحی و ارزیابی استراتژی معاملاتی",
    ],
  },
  {
    icon: AcademicCapIcon,
    title: "اعزام دانشجو و خدمات تحصیلی",
    english: "Student Admission Services",
    description:
      "همراهی متقاضیان ادامه تحصیل در عمان و سایر مقاصد تحصیلی از مرحله شناخت مسیرهای آموزشی تا انتخاب دانشگاه و رشته، آماده‌سازی مدارک، پیگیری درخواست پذیرش و راهنمایی برای امور اقامتی و استقرار در کشور مقصد.",
    features: [
      "بررسی شرایط تحصیلی متقاضی",
      "معرفی دانشگاه و رشته متناسب",
      "راهنمایی آماده‌سازی مدارک",
      "پیگیری مراحل پذیرش و استقرار",
    ],
  },
  {
    icon: BookOpenIcon,
    title: "آموزش تجارت بین‌الملل",
    english: "International Trade Training",
    description:
      "آموزش اصول اجرایی تجارت خارجی برای علاقه‌مندان و فعالان اقتصادی؛ از شناخت بازار هدف و روش‌های تأمین کالا تا مبانی قراردادهای تجاری، حمل‌ونقل بین‌المللی، اسناد بازرگانی و آشنایی با ضوابط گمرکی.",
    features: [
      "اصول صادرات و واردات",
      "مبانی قراردادهای بین‌المللی",
      "آشنایی با Incoterms",
      "اسناد، حمل و بیمه کالا",
    ],
  },
];


const internationalServices = [
  {
    icon: BuildingOffice2Icon,
    title: "ثبت شرکت و اخذ اقامت عمان",
    english: "Company Formation & Residency",
    description:
      "ارائه مشاوره و همراهی متقاضیان در بررسی ساختار مناسب کسب‌وکار، انتخاب فعالیت اقتصادی، بررسی الزامات قانونی، تهیه مدارک و پیگیری مراحل ثبت شرکت در عمان. همچنین راهنمایی درباره امکان اخذ اقامت از طریق ثبت شرکت و بررسی شرایط قانونی آن ارائه می‌شود.",
    steps: [
      "بررسی مدل کسب‌وکار و فعالیت موردنظر",
      "ارزیابی الزامات ثبت و مجوزهای مربوطه",
      "آماده‌سازی و تکمیل مدارک",
      "پیگیری مراحل اداری و ثبت شرکت",
      "بررسی شرایط و مراحل اخذ اقامت از طریق شرکت",
    ],
  },
  {
    icon: ShieldCheckIcon,
    title: "خدمات اقامت و سرمایه‌گذاری در عمان",
    english: "Residency & Investment Services",
    description:
      "راهنمایی متقاضیان درباره مسیرهای قانونی اقامت در عمان و بررسی شرایط هر مسیر متناسب با وضعیت فردی و اهداف سرمایه‌گذاری. این خدمات شامل بررسی گزینه‌های اقامت از طریق خرید ملک و خرید خودرو، آشنایی با الزامات قانونی و هماهنگی مراحل مربوطه است.",
    steps: [
      "بررسی شرایط و هدف متقاضی",
      "بررسی مسیرهای قانونی اخذ اقامت",
      "راهنمایی درباره اقامت از طریق خرید ملک",
      "بررسی شرایط مرتبط با خرید خودرو و اقامت",
      "آماده‌سازی مدارک و پیگیری مراحل اداری",
    ],
  },
  {
    icon: HomeModernIcon,
    title: "خدمات خرید ملک و سرمایه‌گذاری ملکی",
    english: "Real Estate Services",
    description:
      "ارائه خدمات راهنمایی و هماهنگی برای متقاضیان خرید ملک در عمان؛ شامل شناخت مناطق، بررسی مشخصات و موقعیت ملک، آشنایی با هزینه‌های جانبی و هماهنگی با مشاوران و مراجع ذی‌صلاح برای بررسی مدارک، شرایط حقوقی معامله و امکان استفاده از ملک به‌عنوان مسیر واجد شرایط اقامتی.",
    steps: [
      "شناخت هدف خرید و بودجه متقاضی",
      "بررسی مناطق و گزینه‌های ملکی",
      "هماهنگی بازدید و بررسی مدارک",
      "بررسی شرایط قانونی خرید و اقامت",
      "پیگیری مراحل معامله از مسیر قانونی",
    ],
  },
  {
    icon: VehicleIcon,
    title: "خدمات خرید و اجاره خودرو",
    english: "Car Purchase & Rental",
    description:
      "هماهنگی خدمات خرید و اجاره خودرو برای متقاضیان اقامت، دانشجویان، مسافران و فعالان اقتصادی در عمان. خدمات شامل بررسی گزینه‌های موجود، هماهنگی فرایند خرید یا اجاره و راهنمایی درباره مدارک، بیمه، هزینه‌ها و شرایط قرارداد است.",
    steps: [
      "بررسی نیاز و بودجه متقاضی",
      "معرفی گزینه‌های خرید یا اجاره خودرو",
      "بررسی مدارک و شرایط قانونی",
      "هماهنگی مراحل خرید یا رزرو و تحویل",
      "بررسی قرارداد، بیمه و هزینه‌های مرتبط",
    ],
  },
];


const tradeProducts = [
  {
    icon: CubeIcon,
    number: "01",
    title: "سیمان و محصولات سیمانی",
    english: "Cement & Cement Products",
    description:
      "توسعه ارتباطات تأمین و عرضه سیمان و محصولات مرتبط برای پاسخ‌گویی به نیاز پروژه‌های ساختمانی و عمرانی. در فرایند بازرگانی، مشخصات فنی محصول، نوع سیمان، استانداردهای موردنیاز، ظرفیت تأمین، بسته‌بندی و الزامات حمل بررسی می‌شود.",
    details: [
      "بررسی نوع و گرید سیمان",
      "هماهنگی با تولیدکنندگان و تأمین‌کنندگان",
      "بررسی استاندارد و مشخصات فنی",
      "برنامه‌ریزی حمل و تحویل",
    ],
  },
  {
    icon: BuildingStorefrontIcon,
    number: "02",
    title: "محصولات زرماکارون",
    english: "Zar Macaron Products",
    description:
      "پیگیری فرصت‌های تجاری برای تأمین و عرضه محصولات غذایی برند زرماکارون در بازارهای هدف. بررسی سبد محصول، ظرفیت تأمین، شرایط نگهداری، تاریخ مصرف، بسته‌بندی، الزامات بهداشتی و مقررات واردات کشور مقصد از بخش‌های مهم این فرایند است.",
    details: [
      "بررسی سبد محصولات و سفارش",
      "هماهنگی تأمین و بسته‌بندی",
      "بررسی الزامات بهداشتی و برچسب‌گذاری",
      "برنامه‌ریزی حمل و توزیع",
    ],
  },
  {
    icon: Squares2X2Icon,
    number: "03",
    title: "کاشی و سرامیک",
    english: "Tiles & Ceramics",
    description:
      "توسعه همکاری‌های تجاری در زمینه تأمین و صادرات انواع کاشی و سرامیک ساختمانی. در انتخاب و عرضه محصولات، ابعاد، ضخامت، درجه کیفی، نوع سطح، مقاومت، طرح، بسته‌بندی و الزامات فنی بازار مقصد مورد توجه قرار می‌گیرد.",
    details: [
      "کاشی دیواری و کف",
      "سرامیک پرسلانی و محصولات تخصصی",
      "بررسی درجه کیفی و مشخصات فنی",
      "هماهنگی بسته‌بندی و حمل صادراتی",
    ],
  },
  {
    icon: BuildingLibraryIcon,
    number: "04",
    title: "سنگ ساختمانی",
    english: "Natural & Building Stone",
    description:
      "فعالیت در حوزه شناسایی و تأمین سنگ‌های ساختمانی و تزئینی متناسب با نیاز پروژه‌ها و بازارهای هدف. نوع سنگ، ابعاد برش، ضخامت، فرآوری، کیفیت سطح و الزامات بسته‌بندی و حمل از عوامل اصلی در بررسی سفارش‌ها هستند.",
    details: [
      "سنگ‌های ساختمانی و تزئینی",
      "بررسی نوع، ابعاد و فرآوری",
      "هماهنگی تأمین و کنترل کیفیت",
      "بسته‌بندی مناسب حمل بین‌المللی",
    ],
  },
  {
    icon: HomeModernIcon,
    number: "05",
    title: "مصالح و تجهیزات ساختمانی",
    english: "Construction Materials",
    description:
      "شناسایی فرصت‌های تأمین و تجارت انواع مصالح موردنیاز پروژه‌های عمرانی و ساختمانی. بررسی مشخصات فنی، استانداردهای قابل‌قبول، قابلیت تأمین مستمر و هزینه تمام‌شده از معیارهای انتخاب تأمین‌کننده و محصول است.",
    details: [
      "مصالح پایه و تکمیلی ساختمان",
      "محصولات موردنیاز پروژه‌های عمرانی",
      "بررسی استاندارد و کیفیت کالا",
      "تأمین متناسب با سفارش پروژه",
    ],
  },
];

const tradeProcess = [
  {
    number: "01",
    title: "شناخت نیاز و بازار هدف",
    description:
      "بررسی نوع کالا، مشخصات موردنیاز، کشور مقصد، حجم سفارش و الزامات بازار.",
  },
  {
    number: "02",
    title: "شناسایی تأمین‌کننده",
    description:
      "بررسی تولیدکنندگان و عرضه‌کنندگان، دریافت اطلاعات فنی و ارزیابی ظرفیت تأمین.",
  },
  {
    number: "03",
    title: "بررسی تجاری و اسنادی",
    description:
      "ارزیابی قیمت، شرایط پرداخت، اسناد بازرگانی، الزامات استاندارد و مقررات واردات یا صادرات.",
  },
  {
    number: "04",
    title: "هماهنگی حمل و تحویل",
    description:
      "برنامه‌ریزی لجستیک، بسته‌بندی، حمل بین‌المللی و هماهنگی فرایند تحویل کالا.",
  },
];

const tmgmFeatures = [
  {
    title: "پلتفرم‌های معاملاتی",
    description:
      "دسترسی به پلتفرم‌های MetaTrader 4 و MetaTrader 5 برای تحلیل نمودار، مدیریت سفارش‌ها و استفاده از ابزارهای معاملاتی.",
  },
  {
    title: "ابزارهای تحلیلی",
    description:
      "معرفی ابزارهایی مانند Trading Central و Acuity برای دسترسی به تحلیل‌ها، ایده‌های معاملاتی، اخبار و داده‌های اقتصادی.",
  },
  {
    title: "Copy Trading",
    description:
      "امکان استفاده از خدمات کپی‌ترید در چارچوب قابلیت‌ها و شرایط حساب مربوطه؛ با توجه به اینکه کپی‌کردن معاملات دیگران نیز ریسک زیان دارد.",
  },
  {
    title: "تنوع بازارهای مالی",
    description:
      "دسترسی به ابزارهای معاملاتی در بازارهایی مانند فارکس، فلزات، شاخص‌ها، انرژی، سهام و رمزارزها در قالب CFD.",
  },
];

const goals = [
  {
    title: "توسعه دانش و مهارت",
    description:
      "ایجاد مسیر یادگیری تخصصی در زمینه بازارهای مالی، تجارت بین‌الملل و مهارت‌های موردنیاز فعالیت اقتصادی.",
  },
  {
    title: "تسهیل فعالیت بین‌المللی",
    description:
      "همراهی متقاضیان در شناخت فرصت‌ها و پیگیری خدمات موردنیاز برای تحصیل، اقامت و راه‌اندازی کسب‌وکار.",
  },
  {
    title: "گسترش ارتباطات تجاری",
    description:
      "ایجاد ارتباط میان تأمین‌کنندگان، تولیدکنندگان، خریداران و فعالان اقتصادی در بازارهای منطقه‌ای.",
  },
  {
    title: "ارائه خدمات یکپارچه",
    description:
      "تجمیع خدمات آموزشی، مشاوره‌ای، بازرگانی و هماهنگی‌های اجرایی در یک مسیر منسجم و قابل پیگیری.",
  },
];

function SectionTitle({ eyebrow, title, subtitle, light = false }) {
  return (
    <div className="mb-12">
      {eyebrow && (
        <span className="block text-center text-xs md:text-sm font-bold tracking-[0.18em] text-[#B99428] mb-4">
          {eyebrow}
        </span>
      )}

      <h2
        className={`text-2xl md:text-4xl font-black leading-relaxed text-center ${
          light ? "text-white" : "text-[#000080]"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`max-w-3xl mx-auto text-center mt-4 text-sm md:text-base leading-9 ${
            light ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {subtitle}
        </p>
      )}

      <div className="w-20 h-1 bg-[#D4AF37] rounded-full mx-auto mt-6" />
    </div>
  );
}

function ServiceCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="group bg-white border border-slate-200 rounded-2xl p-6 md:p-7 hover:border-[#D4AF37]/70 hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-[#000080]/5 flex items-center justify-center group-hover:bg-[#D4AF37]/15 transition-colors">
          <Icon className="w-7 h-7 text-[#B99428]" />
        </div>

        <span className="text-sm font-black text-slate-300">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="text-lg font-extrabold text-[#000080] mb-2">
        {item.title}
      </h3>

      <span className="block text-[10px] font-bold tracking-wider text-[#B99428] mb-4" dir="ltr">
        {item.english}
      </span>

      <p className="text-sm text-slate-600 leading-8 text-justify">
        {item.description}
      </p>

      {item.features && (
        <div className="mt-6 pt-5 border-t border-slate-100 space-y-3">
          {item.features.map((feature) => (
            <div key={feature} className="flex items-start gap-2">
              <CheckCircleIcon className="w-5 h-5 text-[#B99428] shrink-0 mt-0.5" />
              <span className="text-xs text-slate-600 leading-6">
                {feature}
              </span>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function DetailService({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="grid lg:grid-cols-[0.8fr_1.2fr] gap-7 bg-white border border-slate-200 rounded-3xl p-6 md:p-9 hover:shadow-lg transition-shadow">
      <div>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 bg-[#000080]/5 rounded-2xl flex items-center justify-center">
            <Icon className="w-7 h-7 text-[#B99428]" />
          </div>

          <span className="text-3xl font-black text-slate-200">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="text-xl font-black text-[#000080] mb-2">
          {item.title}
        </h3>

        <span className="text-[10px] font-bold tracking-wider text-[#B99428]" dir="ltr">
          {item.english}
        </span>
      </div>

      <div>
        <p className="text-sm md:text-base text-slate-600 leading-9 text-justify">
          {item.description}
        </p>

        <div className="grid sm:grid-cols-2 gap-3 mt-6">
          {item.steps.map((step) => (
            <div
              key={step}
              className="flex items-start gap-2 bg-[#F7F8FB] rounded-xl p-3"
            >
              <CheckBadgeIcon className="w-5 h-5 text-[#B99428] shrink-0" />
              <span className="text-xs text-slate-600 leading-6">
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProductCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:shadow-xl hover:border-[#D4AF37]/60 transition-all">
      <div className="bg-[#000080] p-6 flex items-center justify-between">
        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
          <Icon className="w-7 h-7 text-[#D4AF37]" />
        </div>

        <span className="text-3xl font-black text-white/20">
          {item.number}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-black text-lg text-[#000080] mb-2">
          {item.title}
        </h3>

        <span className="text-[10px] font-bold tracking-wider text-[#B99428]" dir="ltr">
          {item.english}
        </span>

        <p className="text-sm text-slate-600 leading-8 text-justify mt-5">
          {item.description}
        </p>

        <div className="mt-5 pt-5 border-t border-slate-100 space-y-2">
          {item.details.map((detail) => (
            <div key={detail} className="flex items-start gap-2">
              <CheckCircleIcon className="w-4 h-4 text-[#B99428] shrink-0 mt-1" />
              <span className="text-xs text-slate-500 leading-6">
                {detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function ExternalLink({ href, children, light = false }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-bold transition-colors ${
        light
          ? "text-[#E6C45A] hover:text-white"
          : "text-[#000080] hover:text-[#B99428]"
      }`}
    >
      {children}
      <ArrowTopRightOnSquareIcon className="w-4 h-4" />
    </a>
  );
}

export default function InternationalPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F6F7FA] text-slate-800 overflow-hidden">

      {/* HERO */}

      <section className="relative bg-[#000080] text-white overflow-hidden">
        <div className="absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full border border-white/10" />
        <div className="absolute -top-20 -left-10 w-[350px] h-[350px] rounded-full border border-white/10" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/10 blur-[120px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-14 items-center">
            <div>
              <div className="mb-10 flex flex-col items-center sm:items-start">
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
                  <div className="flex h-40 w-40 items-center justify-center rounded-2xl">
                    <Image
                      src="/assets/DTLogo.webp"
                      alt="D&T Development and Trade"
                      width={220}
                      height={130}
                      className="h-full w-full object-contain"
                      priority
                    />
                  </div>

                  <div className="text-center sm:text-right">
                    <span
                      className="block text-base font-black tracking-wide text-white sm:text-lg"
                      dir="ltr"
                    >
                      D&T Development and Trade
                    </span>

                    <span
                      className="mt-2 block text-sm font-bold leading-7 text-[#E6C45A]"
                      dir="rtl"
                    >
                      {company.arabicName}
                    </span>

                    <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#D4AF37] sm:mx-0" />
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-3">
                  <div className="h-px w-8 bg-[#D4AF37]/60" />
                  <GlobeAltIcon className="h-5 w-5 text-[#D4AF37]" />
                  <span className="text-xs font-bold tracking-[0.2em] text-[#E6C45A]">
                    BESHARAT INTERNATIONAL
                  </span>
                  <div className="h-px w-8 bg-[#D4AF37]/60" />
                </div>
              </div>

              <h1 className="text-4xl md:text-6xl font-black leading-[1.6] mb-7">
                از آموزش تا تجارت
                <span className="block text-[#D4AF37]">
                  در عرصه بین‌المللی
                </span>
              </h1>

              <p className="max-w-2xl text-sm md:text-lg text-slate-300 leading-9 text-justify">
آموزشگاه بین‌المللی بشارت با ۲۶ سال تجربه در پرورش مهارت‌های تخصصی، امروز افق خود را فراتر از مرزها برده و از طریق شرکت D&T Development and Trade در سلطنت عمان، همراه کسانی است که به آینده‌ای جهانی می‌اندیشند.

از مشاوره تحصیلی و امور اقامت تا راه‌اندازی کسب‌وکار، بازرگانی و صادرات و واردات کالا، هر درخواست به‌دقت بررسی می‌شود تا راهی روشن و متناسب با هدف شما ترسیم شود.

پشتوانه‌ای قدیمی، برای آغازی تازه.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <a
                  href="#international"
                  className="bg-[#D4AF37] text-[#000080] font-extrabold px-7 py-4 rounded-xl hover:bg-white transition-all"
                >
                  آشنایی با خدمات
                </a>

                <a
                  href="#contact"
                  className="border border-white/30 text-white font-bold px-7 py-4 rounded-xl hover:bg-white/10 transition-all"
                >
                  ارتباط با مجموعه
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-[#D4AF37]/10 blur-3xl rounded-full" />

              <div className="relative bg-white/[0.06] border border-white/10 rounded-3xl p-7 md:p-9 backdrop-blur-xl">
                <span className="text-xs tracking-widest text-[#D4AF37] font-bold">
                  OUR INTERNATIONAL NETWORK
                </span>

                <h2 className="text-2xl font-black text-white leading-relaxed mt-5 mb-4">
                  حوزه های اصلی فعالیت شرکت Development & Trade
                </h2>

                <p className="text-sm text-slate-300 leading-8 mb-7">
                  توسعه خدمات تخصصی و ایجاد ارتباط میان آموزش،
                  فرصت‌های اقتصادی و بازارهای بین‌المللی.
                </p>

                <div className="space-y-3">
                  {pillars.map((pillar) => (
                    <a
                      key={pillar.number}
                      href={pillar.href}
                      className="flex items-center gap-4 bg-white border border-white/10 rounded-xl p-4 transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 flex items-center justify-center shrink-0">
                        <pillar.icon className="w-6 h-6 text-[#D4AF37]" />
                      </div>

                      <div className="flex-1">
                        <span className="block text-sm font-bold text-[#000080]">
                          {pillar.title}
                        </span>
                        <span className="block text-[9px] text-slate-400 mt-1" dir="ltr">
                          {pillar.subtitle}
                        </span>
                      </div>

                      <ArrowTopRightOnSquareIcon className="w-4 h-4 text-[#D4AF37]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">

        {/* COMPANY INTRODUCTION */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="WHO WE ARE"
            title="المدار الجدید للتطویر والتجارة ش.ش.و / D&T Development and Trade"
            subtitle="توسعه فعالیت‌های آموزشی، اقتصادی و تجاری با نگاه فرامرزی"
          />

          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10">
              <h3 className="text-xl font-black text-[#000080] mb-5">
                تجربه آموزشی در کنار توسعه خدمات بین‌المللی
              </h3>

              <p className="text-sm md:text-base leading-9 text-slate-600 text-justify">
                آموزشگاه بین‌المللی بشارت با سابقه فعالیت در حوزه
                آموزش مهارت‌های تخصصی و بازارهای مالی، توسعه فعالیت
                خود را به حوزه‌های بین‌المللی و تجاری گسترش داده است.
                در همین راستا، شرکت D&T Development and Trade با نام
                عربی «المدار الجدید للتطویر والتجارة ش.ش.و» در
                سلطنت عمان به‌عنوان بستر فعالیت‌های بین‌المللی
                مجموعه معرفی می‌شود.
              </p>

              <p className="text-sm md:text-base leading-9 text-slate-600 text-justify mt-4">
                رویکرد این مجموعه، ایجاد ارتباط میان دانش تخصصی،
                نیازهای متقاضیان خدمات بین‌المللی و ظرفیت‌های
                تجاری منطقه است. از آموزش و مشاوره تحصیلی گرفته
                تا هماهنگی خدمات اقامت، توسعه کسب‌وکار و تجارت
                کالا، هر حوزه با توجه به نیاز و شرایط متقاضی
                بررسی و پیگیری می‌شود.
              </p>
            </div>

            <div className="bg-[#000080] rounded-3xl p-8 text-white">
              <span className="text-xs font-bold tracking-widest text-[#D4AF37]">
                COMPANY PROFILE
              </span>

              <h3 className="text-2xl font-black mt-5 mb-5 text-center" dir="ltr">
                D&T Development and Trade
              </h3>

              <p className="text-sm text-slate-300 leading-8">
                شرکت فعال در حوزه خدمات بین‌المللی، توسعه تجارت،
                هماهنگی خدمات اقتصادی و پشتیبانی از فعالیت‌های
                تجاری در سلطنت عمان.
              </p>

              <div className="border-t border-white/10 mt-7 pt-6">
                <span className="block text-xs text-slate-400 mb-2">
                  نام رسمی عربی
                </span>
                <span className="text-sm font-bold text-white leading-8">
                  {company.arabicName}
                </span>
              </div>

              <div className="border-t border-white/10 mt-5 pt-5">
                <span className="block text-xs text-slate-400 mb-2">
                  محل فعالیت
                </span>
                <span className="text-sm text-white">
                  سلطنت عمان
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PILLARS */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="OUR BUSINESS AREAS"
            title="چهار حوزه اصلی فعالیت"
            subtitle="ساختاری یکپارچه برای پاسخ‌گویی به نیازهای آموزشی، خدماتی و تجاری"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar) => (
              <a
                href={pillar.href}
                key={pillar.number}
                className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-[#D4AF37] hover:shadow-xl transition-all"
              >
                <div className="flex justify-between items-center mb-7">
                  <div className="w-14 h-14 rounded-2xl bg-[#000080]/5 flex items-center justify-center group-hover:bg-[#D4AF37]/15 transition-all">
                    <pillar.icon className="w-7 h-7 text-[#B99428]" />
                  </div>
                  <span className="text-3xl font-black text-slate-200">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="font-black text-[#000080] mb-2">
                  {pillar.title}
                </h3>

                <span className="text-[9px] font-bold text-[#B99428]" dir="ltr">
                  {pillar.subtitle}
                </span>

                <p className="text-xs text-slate-500 leading-7 text-justify mt-4">
                  {pillar.description}
                </p>

                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#000080] mt-5">
                  مشاهده جزئیات
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* GCC */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="REGIONAL OPPORTUNITIES"
            title="عمان نقطه اتصال به بازارهای منطقه"
            subtitle="شناخت ظرفیت‌های اقتصادی و تجاری منطقه خلیج فارس"
          />

          <div className="grid lg:grid-cols-2 gap-7 items-center">
            <div>
              <p className="text-sm md:text-base text-slate-600 leading-9 text-justify">
                سلطنت عمان به دلیل موقعیت جغرافیایی، دسترسی به
                آب‌های آزاد و ارتباط با مسیرهای تجاری منطقه‌ای،
                یکی از کشورهای مهم در شبکه تجارت خلیج فارس و
                اقیانوس هند محسوب می‌شود. عضویت عمان در شورای
                همکاری خلیج فارس (GCC) نیز زمینه ارتباط اقتصادی
                آن با بازار کشورهای عضو این شورا را تقویت می‌کند.
              </p>

              <p className="text-sm md:text-base text-slate-600 leading-9 text-justify mt-4">
                برای فعالان اقتصادی، شناخت مقررات کشور مقصد،
                شرایط ورود کالا، الزامات ثبت کسب‌وکار و ظرفیت
                بازار از عوامل مهم تصمیم‌گیری هستند. مجموعه
                D&T با تمرکز بر عمان، خدمات مشاوره و هماهنگی
                فعالیت‌های بین‌المللی را در این بستر دنبال می‌کند.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-7">
              <h3 className="font-black text-[#000080] text-lg mb-6 text-center">
                کشورهای عضو شورای همکاری خلیج فارس
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  "سلطنت عمان",
                  "عربستان سعودی",
                  "امارات متحده عربی",
                  "قطر",
                  "کویت",
                  "بحرین",
                ].map((country) => (
                  <div
                    key={country}
                    className="bg-[#F6F7FA] border border-slate-100 rounded-xl p-4 text-center"
                  >
                    <GlobeAltIcon className="w-7 h-7 text-[#B99428] mx-auto mb-2" />
                    <span className="text-xs font-bold text-[#000080]">
                      {country}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}

        <section id="education" className="mb-24 scroll-mt-24">
          <SectionTitle
            eyebrow="EDUCATION & DEVELOPMENT"
            title="آموزش تجارت بین الملل و خدمات تحصیلی"
            subtitle="سرمایه‌گذاری بر دانش و توانمندسازی افراد برای حضور مؤثر در بازارهای بین‌المللی"
          />

          <div className="grid lg:grid-cols-3 gap-5">
            {educationServices.map((item, index) => (
              <ServiceCard key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#000080] rounded-3xl p-7 md:p-10">
            <div className="grid md:grid-cols-[1fr_auto] items-center gap-7">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#D4AF37]">
                  LEARNING FOR THE FUTURE
                </span>

                <h3 className="text-xl md:text-2xl font-black text-white mt-4 mb-4">
                  آموزش کاربردی، متناسب با نیاز بازار
                </h3>

                <p className="text-sm text-slate-300 leading-8 max-w-3xl text-justify">
                  برنامه‌های آموزشی با هدف ایجاد درک صحیح از
                  مفاهیم، آشنایی با ابزارهای حرفه‌ای و توسعه
                  مهارت‌های عملی طراحی می‌شوند. در این مسیر،
                  تأکید بر یادگیری اصولی، شناخت ریسک و توانایی
                  تحلیل مستقل است.
                </p>
              </div>

              <div className="w-20 h-20 rounded-3xl bg-[#D4AF37]/15 flex items-center justify-center">
                <EducationIcon className="w-10 h-10 text-[#D4AF37]" />
              </div>
            </div>
          </div>
        </section>

        {/* EXPORT & IMPORT TRAINING */}

        <section id="trade-training" className="mb-24 scroll-mt-24">
          <SectionTitle
            eyebrow="PRACTICAL TRADE TRAINING"
            title="دوره تخصصی آموزش صادرات و واردات"
            subtitle="آموزش یک‌ماهه، آنلاین و پروژه‌محور برای آشنایی عملی با مسیر ورود به بازارهای بین‌المللی"
          />

          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-7 md:p-9">
              <h3 className="text-xl font-black text-[#000080] mb-4">از یادگیری مفاهیم تا اجرای یک پروژه تجاری</h3>
              <p className="text-sm text-slate-600 leading-9 text-justify">
                این دوره در قالب یک برنامه یک‌ماهه و شامل چهار جلسه آنلاین برگزار می‌شود. ساختار آن پروژه‌محور و مبتنی بر مطالعه موردی است تا شرکت‌کنندگان هم‌زمان با آموزش، مسیر صادرات محصول یا خدمات خود را بررسی و طراحی کنند. در جلسات با نمونه قراردادهای واقعی، اصول تنظیم قراردادهای بین‌المللی، مشتری‌یابی، انتخاب بازار هدف، مذاکره تجاری، اسناد و فرایند ترخیص آشنا می‌شوند.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {[
                  "توسعه بازار و انتخاب بازار هدف",
                  "مشتری‌یابی بین‌المللی و مذاکره تجاری",
                  "نمونه قراردادها و اسناد بازرگانی",
                  "آشنایی با تعرفه و فرایند ترخیص کالا",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 rounded-xl bg-[#F6F7FA] p-4 text-xs font-semibold leading-7 text-slate-600">
                    <CheckCircleIcon className="mt-1 h-5 w-5 shrink-0 text-[#B99428]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-[#000080] p-7 md:p-9 text-white">
              <span className="text-xs font-bold tracking-widest text-[#D4AF37]">MENTORSHIP & COACHING</span>
              <h3 className="mt-4 text-2xl font-black">همراهی و منتورینگ تجاری</h3>
              <p className="mt-4 text-sm leading-9 text-slate-300 text-justify">
                در ابتدای جلسات، اقدامات انجام‌شده توسط شرکت‌کنندگان بررسی می‌شود و مسیر اجرایی مرحله بعد با راهنمایی دکتر مقدم به‌عنوان منتور و کوچ تجاری مشخص خواهد شد.
              </p>
              <div className="mt-7 border-t border-white/15 pt-5 text-sm font-bold text-[#E6C45A]">یک ماه آموزش | چهار جلسه آنلاین | پروژه‌محور</div>
            </div>
          </div>
          <div className="mt-7 border-t border-slate-200 pt-6">
  <h4 className="text-base font-black text-[#000080] mb-5">
    سرفصل‌های تخصصی و کاربردی دوره
  </h4>

  <div className="grid sm:grid-cols-2 gap-3">
    {[
      "شناخت و جست‌وجوی کد تعرفه کالا (HS Code)",
      "بررسی تعرفه‌های گمرکی و حقوق ورودی",
      "آشنایی با اینکوترمز و شرایط تحویل و قیمت‌گذاری",
      "شناسایی، اعتبارسنجی و ارزیابی مشتریان خارجی",
      "تحلیل بازار هدف و بررسی ظرفیت صادراتی",
      "اصول مذاکره و مکاتبات تجاری بین‌المللی",
      "آشنایی با سامانه جامع تجارت ایران",
      "روش‌های انتقال وجه و تسویه مالی بین‌المللی",
    ].map((item) => (
      <div
        key={item}
        className="flex items-start gap-2 rounded-xl bg-[#F6F7FA] p-4 text-xs font-semibold leading-7 text-slate-600"
      >
        <CheckCircleIcon className="mt-1 h-5 w-5 shrink-0 text-[#B99428]" />
        {item}
      </div>
    ))}
  </div>
</div>
        </section>

        {/* INTERNATIONAL SERVICES */}

{/* INTERNATIONAL SERVICES */}

<section id="international" className="mb-24 scroll-mt-24">
  <SectionTitle
    eyebrow="RESIDENCY SERVICES"
    title="خدمات اقامت در سلطنت عمان"
    subtitle="خدمات مرتبط با اقامت، راه‌اندازی کسب‌وکار، سرمایه‌گذاری ملکی و خرید خودرو در کشور عمان"
  />

  <div className="space-y-5">
    {internationalServices.map((item, index) => (
      <DetailService key={item.title} item={item} index={index} />
    ))}
  </div>
</section>

        {/* TRADE */}

        <section id="trade" className="mb-24 scroll-mt-24">
          <div className="bg-[#000080] rounded-3xl p-8 md:p-12 mb-10">
            <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#D4AF37]">
                  INTERNATIONAL TRADE & COMMERCE
                </span>

                <h2 className="text-2xl md:text-4xl font-black text-white leading-relaxed mt-5 mb-5">
                  توسعه تجارت و ارتباطات بازرگانی
                </h2>

                <p className="text-sm md:text-base text-slate-300 leading-9 text-justify max-w-3xl">
                  فعالیت بازرگانی مجموعه D&T بر شناسایی فرصت‌های
                  تجاری، ارتباط با تأمین‌کنندگان و خریداران،
                  بررسی مشخصات کالا و هماهنگی فرایندهای صادرات
                  و واردات متمرکز است. در این حوزه، شرایط بازار
                  مقصد، مقررات گمرکی، الزامات استاندارد، روش‌های
                  پرداخت، بسته‌بندی و حمل بین‌المللی از عوامل
                  تعیین‌کننده در بررسی هر سفارش هستند.
                </p>
              </div>

              <div className="w-20 h-20 rounded-3xl bg-[#D4AF37]/15 flex items-center justify-center">
                <TruckIcon className="w-10 h-10 text-[#D4AF37]" />
              </div>
            </div>
          </div>

          <SectionTitle
            title="حوزه‌های تأمین و تجارت کالا"
            subtitle="معرفی گروه‌های کالایی مورد توجه مجموعه در فعالیت‌های بازرگانی"
          />

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {tradeProducts.map((item) => (
              <ProductCard key={item.number} item={item} />
            ))}
          </div>

          <div className="mt-12">
            <SectionTitle
              eyebrow="TRADE WORKFLOW"
              title="فرایند همکاری در صادرات و واردات"
              subtitle="هر سفارش تجاری بر اساس مشخصات کالا، نیاز خریدار و مقررات کشور مبدأ و مقصد بررسی می‌شود."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {tradeProcess.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-2xl border border-slate-200 p-6"
                >
                  <span className="text-3xl font-black text-[#D4AF37]">
                    {step.number}
                  </span>

                  <h3 className="text-sm font-black text-[#000080] mt-5 mb-3">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-7 text-justify">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
{/* OMAN EXPORT OPPORTUNITIES */}

<section id="oman-export" className="mb-24 scroll-mt-24">
  <SectionTitle
    eyebrow="EXPORT OPPORTUNITIES IN OMAN"
    title="فرصت‌های صادراتی ایران به سلطنت عمان"
    subtitle="معرفی گروه‌های کالایی دارای ظرفیت بررسی و توسعه همکاری تجاری در بازار عمان"
  />

  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
    {[
      {
        title: "محصولات غذایی و کشاورزی",
        english: "Food & Agricultural Products",
        description:
          "خرما، زعفران، کشمش، خشکبار، میوه، حبوبات و سایر محصولات غذایی؛ با توجه به نیاز بازار، شرایط نگهداری، استانداردهای بهداشتی و الزامات واردات.",
      },
      {
        title: "محصولات صنعتی و فلزی",
        english: "Industrial & Metal Products",
        description:
          "سیمان، محصولات پتروشیمی، آهن‌آلات، فولاد، اتصالات و محصولات صنعتی؛ با بررسی مشخصات فنی، استانداردها و ظرفیت تأمین.",
      },
      {
        title: "فرش و محصولات چرمی",
        english: "Carpets & Leather Products",
        description:
          "انواع فرش، محصولات چرمی و کالاهای مرتبط با دکوراسیون و لوازم خانگی؛ با توجه به سلیقه مصرف‌کننده و شرایط رقابت در بازار مقصد.",
      },
      {
        title: "کاشی و مصالح ساختمانی",
        english: "Building Materials",
        description:
          "کاشی، سرامیک، سنگ ساختمانی و سایر مصالح موردنیاز پروژه‌های عمرانی و ساختمانی.",
      },
      {
        title: "لوازم خانگی",
        english: "Home Appliances",
        description:
          "انواع لوازم و تجهیزات خانگی با بررسی استانداردهای فنی، مشخصات محصول، خدمات پس از فروش و شرایط ورود به بازار عمان.",
      },
      {
        title: "محصولات و کالاهای متنوع",
        english: "Other Export Opportunities",
        description:
          "بررسی سایر کالاهای ایرانی بر اساس تقاضای واردکنندگان عمانی، امکان تأمین مستمر، قیمت تمام‌شده و شرایط رقابتی بازار.",
      },
    ].map((item, index) => (
      <article
        key={item.title}
        className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#D4AF37]/60 hover:shadow-xl"
      >
        <span className="text-3xl font-black text-slate-200">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mt-4 mb-2 text-lg font-black text-[#000080]">
          {item.title}
        </h3>

        <span
          className="text-[10px] font-bold tracking-wider text-[#B99428]"
          dir="ltr"
        >
          {item.english}
        </span>

        <p className="mt-5 text-sm leading-8 text-justify text-slate-600">
          {item.description}
        </p>
      </article>
    ))}
  </div>

  <div className="mt-7 rounded-2xl border border-[#D4AF37]/30 bg-white p-6">
    <p className="text-xs leading-8 text-slate-600 text-justify">
      معرفی گروه‌های کالایی به‌منزله تضمین امکان صادرات یا وجود تقاضای قطعی
      نیست. امکان صادرات هر محصول باید با توجه به مقررات روز کشور مبدأ و
      مقصد، تعرفه‌های گمرکی، استانداردها، مجوزهای لازم، شرایط حمل‌ونقل و
      وضعیت واقعی بازار عمان به‌صورت جداگانه بررسی شود.
    </p>
  </div>
</section>
        {/* TRADE SUPPORT SERVICES */}

        <section id="trade-support" className="mb-24 scroll-mt-24">
          <SectionTitle
            eyebrow="END-TO-END TRADE SUPPORT"
            title="خدمات تخصصی بازرگانی، مشاوره و ترخیص کالا"
            subtitle="پشتیبانی از بررسی اولیه و انتخاب مسیر تجاری تا اسناد، حمل‌ونقل و هماهنگی ترخیص"
          />

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-7 md:p-9">
              <h3 className="text-xl font-black text-[#000080] mb-4">خدمات صادرات و واردات</h3>
              <p className="text-sm text-slate-600 leading-9 text-justify mb-5">
                D&T در زمینه بررسی و هماهنگی واردات کالا از چین، ترکیه و اروپا و توسعه صادرات به بازارهایی از جمله عمان، عراق، کشورهای حوزه خلیج فارس و روسیه خدمات مشاوره‌ای و اجرایی ارائه می‌کند. انتخاب تأمین‌کننده، بررسی مشخصات و قیمت کالا، شناسایی بازار هدف، روش حمل و الزامات کشور مقصد متناسب با هر سفارش ارزیابی می‌شود.
              </p>
              <div className="space-y-3">
                {[
                  "شناسایی تأمین‌کنندگان و بررسی پیشنهادهای خرید",
                  "بررسی بازار هدف و فرصت‌های صادراتی",
                  "هماهنگی حمل‌ونقل هوایی، دریایی و زمینی و بررسی پوشش بیمه",
                  "بررسی مجوزها، استانداردها و اسناد بازرگانی",
                  "ارزیابی هزینه‌های حمل و راهکارهای مدیریت هزینه",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs leading-7 text-slate-600">
                    <CheckCircleIcon className="mt-1 h-5 w-5 shrink-0 text-[#B99428]" />{item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#000080] p-7 md:p-9 text-white">
              <span className="text-xs font-bold tracking-widest text-[#D4AF37]">CUSTOMS CLEARANCE</span>
              <h3 className="mt-4 text-xl font-black">خدمات تخصصی ترخیص کالا</h3>
              <p className="mt-4 text-sm leading-8 text-slate-300 text-justify">
                خدمات ترخیص با توجه به نوع کالا، اسناد، مقررات و مجوزهای موردنیاز بررسی و هماهنگ می‌شود. دامنه خدمات می‌تواند شامل موارد زیر باشد:
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {[
                  ["Import Customs Clearance", "ترخیص کالاهای وارداتی"],
                  ["Export Customs Clearance", "تشریفات گمرکی صادرات"],
                  ["Customs Documentation", "تهیه و بررسی اسناد گمرکی"],
                  ["HS Code Classification", "بررسی کد تعرفه کالا"],
                  ["Customs Consultancy", "مشاوره امور گمرکی"],
                  ["Permit Management", "هماهنگی مجوزهای لازم"],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-xl border border-white/10 bg-white p-4">
                    <span className="block text-[10px] font-bold text-[#E6C45A]" dir="ltr">{title}</span>
                    <span className="mt-2 block text-xs leading-6 text-[#000080]">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
            <h3 className="text-xl font-black text-[#000080] mb-4">مشاوره تخصصی صادرات و واردات</h3>
            <p className="text-sm text-slate-600 leading-9 text-justify">
              خدمات مشاوره می‌تواند از بررسی قوانین گمرکی و تجاری، تعرفه‌ها و استانداردهای کشور مقصد تا بهینه‌سازی زنجیره تأمین، ارزیابی ریسک‌های ارزی، مشاوره ترخیص و راهنمایی برای اخذ مجوزهای بهداشتی و استاندارد را در بر بگیرد. مشاوره تلفنی و هماهنگی خدمات اجرایی نیز بر اساس نیاز کسب‌وکار و پس از بررسی اولیه درخواست انجام می‌شود.
            </p>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                "تحلیل بازار و ارزیابی ریسک",
                "طراحی استراتژی ورود به بازار",
                "بررسی مجوزها و الزامات استاندارد",
                "هماهنگی امور گمرکی و حمل‌ونقل",
              ].map((item) => <div key={item} className="rounded-xl bg-[#F6F7FA] p-4 text-xs font-bold leading-7 text-[#000080]">{item}</div>)}
            </div>
          </div>
        </section>
          <div className="my-7 rounded-3xl bg-[#000080] p-7 md:p-9 text-white">
            <h3 className="text-xl font-black">مجمع تجار و سفرهای تجاری</h3>
            <p className="mt-4 text-sm leading-9 text-slate-300 text-justify">
              بر اساس محتوای معرفی‌شده، مجمع تجار بستری برای ارتباط و شبکه‌سازی میان فعالان اقتصادی کشورهای مختلف از جمله انگلستان، ترکیه، عمان، هند، عراق، آلمان، ارمنستان، افغانستان، پاکستان و ایران است. معرفی ارتباطات تجاری، تبادل تجربه، همراهی در سفرهای تجاری و بررسی فرصت‌های همکاری از محورهای این شبکه‌سازی عنوان شده است.
            </p>
          </div>
        {/* BUSINESS TOURS */}

        <section id="business-tours" className="mb-24 scroll-mt-24">
          <SectionTitle
            eyebrow="BUSINESS MISSIONS & NETWORKING"
            title="تورهای تجاری عمان و شبکه‌سازی بین‌المللی"
            subtitle="آشنایی میدانی با بازار، ارتباط با فعالان اقتصادی و بررسی فرصت‌های همکاری تجاری"
          />
          <div className="grid lg:grid-cols-2 gap-6">
            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="bg-[#000080] p-7 text-white">
                <span className="text-xs font-bold tracking-widest text-[#D4AF37]">PROJECT OMAN</span>
                <h3 className="mt-3 text-xl font-black">تور تجاری عمان ویژه صنعت ساختمان</h3>
              </div>
              <div className="p-7">
                <p className="text-sm leading-8 text-slate-600 text-justify">این برنامه با هدف آشنایی با بازار ساختمان عمان و بررسی فرصت‌های صادرات مصالح ساختمانی طراحی شده است. برنامه می‌تواند شامل بازدید از نمایشگاه Project Oman، جلسات B2B با پیمانکاران، واردکنندگان و مدیران شرکت‌های عمرانی، مذاکره با فعالان بازار و بازدید از پروژه‌های ساختمانی باشد.</p>
                <ul className="mt-5 space-y-3 text-xs leading-7 text-slate-600">
                  <li>• بررسی تقاضای بازار برای مصالح و محصولات ساختمانی</li>
                  <li>• شبکه‌سازی و مذاکره با شرکت‌ها و خریداران بالقوه</li>
                  <li>• هماهنگی جلسات، مترجم و امور سفر بر اساس برنامه نهایی</li>
                  <li>• بررسی و تدوین مسیر صادراتی متناسب با کسب‌وکار</li>
                </ul>
              </div>
            </article>
            
            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="bg-[#000080] p-7 text-white">
                <span className="text-xs font-bold tracking-widest text-[#D4AF37]">AGROFOOD OMAN</span>
                <h3 className="mt-3 text-xl font-black">تور تجاری نمایشگاهی آگروفود عمان</h3>
              </div>
              <div className="p-7">
                <p className="text-sm leading-8 text-slate-600 text-justify">این تور با تمرکز بر بازار غذا و کشاورزی عمان، امکان بازدید از نمایشگاه AgroFood Oman و آشنایی با تولیدکنندگان، توزیع‌کنندگان و واردکنندگان این حوزه را فراهم می‌کند. هدف، شناخت نیاز بازار و بررسی امکان معرفی محصولات ایرانی و ایجاد ارتباط تجاری مستقیم است.</p>
                <ul className="mt-5 space-y-3 text-xs leading-7 text-slate-600">
                  <li>• معرفی و بررسی ظرفیت صادرات محصولات غذایی و کشاورزی</li>
                  <li>• جلسات B2B با واردکنندگان و توزیع‌کنندگان</li>
                  <li>• شناخت روندهای بازار، بسته‌بندی و استانداردها</li>
                  <li>• بررسی امکان تدوین برنامه صادراتی اختصاصی</li>
                </ul>
              </div>
            </article>
          </div>

        </section>
        {/* CUSTOMS & INTERNATIONAL TRADE KNOWLEDGE */}

<section id="customs-knowledge" className="mb-24 scroll-mt-24">
  <SectionTitle
    eyebrow="CUSTOMS & TRADE KNOWLEDGE"
    title="اصطلاحات و مفاهیم تخصصی گمرکی و بازرگانی"
    subtitle="آشنایی با اصطلاحات کاربردی در حمل‌ونقل بین‌المللی، مکاتبات تجاری و فرایندهای گمرکی"
  />

  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
    {[
      {
        title: "دموراژ",
        english: "Demurrage",
        description:
          "هزینه‌ای که در صورت استفاده از کانتینر یا تجهیزات حمل بیش از مدت مجاز تعیین‌شده در بندر یا پایانه، مطابق شرایط قرارداد و تعرفه شرکت حمل دریافت می‌شود.",
      },
      {
        title: "دیتنشن",
        english: "Detention",
        description:
          "هزینه تأخیر در بازگرداندن کانتینر یا تجهیزات حمل به شرکت مالک یا ارائه‌دهنده خدمات پس از خروج از پایانه، بیشتر از مدت مجاز تعیین‌شده.",
      },
      {
        title: "ترانشیپمنت",
        english: "Transshipment",
        description:
          "انتقال کالا از یک وسیله حمل به وسیله حمل دیگر در مسیر رسیدن به مقصد نهایی؛ این فرایند معمولاً در بنادر یا مراکز لجستیکی واسط انجام می‌شود.",
      },
      {
        title: "درخواست اعلام قیمت",
        english: "RFQ - Request for Quotation",
        description:
          "درخواستی رسمی از فروشنده یا تأمین‌کننده برای دریافت قیمت، شرایط فروش، زمان تحویل و مشخصات کالا یا خدمات موردنیاز.",
      },
      {
        title: "پیشنهاد قیمت",
        english: "Quotation",
        description:
          "پاسخ فروشنده به درخواست قیمت که معمولاً شامل قیمت کالا یا خدمات، شرایط پرداخت، مدت اعتبار پیشنهاد و شرایط تحویل است.",
      },
      {
        title: "درخواست ارائه پیشنهاد",
        english: "RFP - Request for Proposal",
        description:
          "درخواستی برای دریافت پیشنهاد جامع از تأمین‌کنندگان یا مجریان پروژه که علاوه بر قیمت، روش اجرا، مشخصات فنی، برنامه زمانی و شرایط همکاری را در بر می‌گیرد.",
      },
      {
        title: "کوتاژ گمرکی",
        english: "Customs Declaration Serial",
        description:
          "شماره یا شناسه ثبت اظهارنامه گمرکی که پس از ثبت اظهارنامه در سامانه گمرکی به آن اختصاص داده می‌شود و برای پیگیری مراحل اظهار و ترخیص کاربرد دارد.",
      },
      {
        title: "شناسه ارزش کالا",
        english: "TSC - Tariff Specification Code",
        description:
          "شناسه‌ای که در نظام ارزش‌گذاری گمرکی ایران برای مشخصات و ارزش کالا مورد استفاده قرار می‌گیرد و می‌تواند در بررسی ارزش اظهاری و کنترل‌های گمرکی نقش داشته باشد.",
      },
      {
        title: "کالای متروکه",
        english: "Abandoned Goods",
        description:
          "کالایی که در مهلت‌های قانونی تعیین‌شده برای آن تشریفات گمرکی لازم انجام نشده یا وضعیت آن مطابق مقررات گمرکی مشمول عنوان متروکه قرار گرفته است.",
      },
    ].map((item, index) => (
      <article
        key={item.english}
        className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#D4AF37]/60 hover:shadow-lg"
      >
        <span className="text-3xl font-black text-slate-200">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mt-4 text-lg font-black text-[#000080]">
          {item.title}
        </h3>

        <span
          className="mt-2 block text-[10px] font-bold tracking-wider text-[#B99428]"
          dir="ltr"
        >
          {item.english}
        </span>

        <p className="mt-5 text-sm leading-8 text-justify text-slate-600">
          {item.description}
        </p>
      </article>
    ))}
  </div>

  <div className="mt-8 rounded-3xl bg-[#000080] p-7 md:p-9 text-white">
    <span className="text-xs font-bold tracking-widest text-[#D4AF37]">
      CUSTOMS CLEARANCE PROCESS
    </span>

    <h3 className="mt-4 text-xl font-black">
      مراحل کلی ترخیص کالا
    </h3>

    <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        "بررسی اسناد و مدارک تجاری و حمل",
        "ثبت اظهارنامه و دریافت شماره کوتاژ",
        "ارزیابی کالا، بررسی تعرفه و ارزش گمرکی",
        "پرداخت وجوه قانونی و انجام تشریفات ترخیص",
      ].map((item, index) => (
        <div
          key={item}
          className="rounded-xl border border-white/10 bg-white/10 p-5"
        >
          <span className="text-2xl font-black text-[#D4AF37]">
            0{index + 1}
          </span>

          <p className="mt-3 text-xs leading-7 text-slate-200">
            {item}
          </p>
        </div>
      ))}
    </div>

    <p className="mt-6 border-t border-white/15 pt-5 text-xs leading-8 text-slate-300 text-justify">
      مراحل و مدارک موردنیاز ترخیص با توجه به نوع کالا، کشور مبدأ و مقصد،
      رویه گمرکی، مجوزهای قانونی و مقررات جاری متفاوت است.
    </p>
  </div>
</section>

        {/* TMGM */}

        <section id="tmgm" className="mb-24 scroll-mt-24">
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
            <div className="bg-[#000080] text-white p-8 md:p-12">
              <div className="grid md:grid-cols-[1fr_auto] items-center gap-8">
                <div>
                  <span className="text-xs font-bold tracking-widest text-[#D4AF37]">
                    INTERNATIONAL BROKER PARTNERSHIP
                  </span>

                  <h2 className="text-2xl md:text-4xl font-black leading-relaxed mt-4 mb-5">
                    همکاری با بروکر بین‌المللی TMGM
                  </h2>

                  <p className="text-sm md:text-base text-slate-300 leading-9 text-justify max-w-3xl">
                    آموزشگاه بین المللی بشارت در زمینه معرفی و همکاری با
                    بروکر TMGM در چارچوب فعالیت Introducing Broker
                    فعالیت می‌کند. TMGM با نام تجاری Trademax
                    Global Markets از سال ۲۰۱۳ در حوزه خدمات
                    معاملاتی بین‌المللی فعالیت داشته و امکان
                    دسترسی به ابزارهای مالی مختلف را از طریق
                    پلتفرم‌های معاملاتی فراهم می‌کند.
                  </p>
                </div>

                <div className="bg-white rounded-2xl px-8 py-6">
                  <span className="text-4xl font-black text-[#000080] tracking-wider" dir="ltr">
                    TMGM
                  </span>
                </div>
              </div>
            </div>

            <div className="p-7 md:p-10">
              <div className="grid md:grid-cols-2 gap-5">
                {tmgmFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="bg-[#F6F7FA] rounded-2xl border border-slate-100 p-6"
                  >
                    <h3 className="font-black text-[#000080] mb-3">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-8 text-justify">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 bg-[#000080] rounded-2xl p-7">
                <div className="flex items-start gap-4">
                  <SignalIcon className="w-8 h-8 text-[#D4AF37] shrink-0" />

                  <div>
                    <h3 className="text-lg font-black text-white mb-3">
                      ابزارهای تحلیل و ایده‌های معاملاتی
                    </h3>

                    <p className="text-sm text-slate-300 leading-8 text-justify">
                      سرویس‌هایی مانند Trading Central و Acuity
                      امکان دسترسی به ایده‌های معاملاتی، تحلیل‌های
                      تکنیکال، اخبار و اطلاعات اقتصادی را فراهم
                      می‌کنند. این ابزارها برای پشتیبانی از
                      تصمیم‌گیری معامله‌گران هستند و نباید
                      به‌عنوان تضمین سود یا جایگزین مدیریت ریسک
                      در نظر گرفته شوند. وجود وبینار آموزشی
                      نیز به معنی ارائه قطعی کانال سیگنال یا
                      لایو ترید اختصاصی نیست.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 mt-8">
                <p className="text-xs text-slate-500 leading-7 max-w-2xl">
                  شرایط حساب، مجوز شخصیت حقوقی طرف قرارداد،
                  محصولات قابل معامله و اهرم با توجه به کشور
                  محل اقامت مشتری متفاوت است. معاملات CFD
                  ریسک بالایی دارند.
                </p>

                <ExternalLink href="https://www.tmgm.com/">
                  وب‌سایت رسمی TMGM
                </ExternalLink>
              </div>
            </div>
          </div>
        </section>

        {/* GOALS */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="OUR APPROACH"
            title="رویکرد و اهداف مجموعه"
            subtitle="ایجاد ارزش از طریق دانش تخصصی، ارتباطات مؤثر و خدمات قابل پیگیری"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {goals.map((goal, index) => (
              <div
                key={goal.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 border-t-4 border-t-[#D4AF37] hover:shadow-lg transition-all"
              >
                <span className="text-3xl font-black text-[#D4AF37]/50">
                  0{index + 1}
                </span>

                <h3 className="font-black text-[#000080] mt-5 mb-3">
                  {goal.title}
                </h3>

                <p className="text-sm text-slate-500 leading-8 text-justify">
                  {goal.description}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section dir="rtl" className="bg-white py-12 md:py-16">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای خرید خودرو
      </span>
      <h2 className="text-2xl font-extrabold leading-relaxed text-[#000080] md:text-4xl">
        خودروی منطقهٔ آزاد یا پلاک ملی؟
      </h2>
      <p className="mt-3 text-base font-medium text-gray-500 md:text-lg">
        راهنمای انتخاب بر اساس نوع استفاده و بودجه
      </p>
    </div>

    <p className="mb-10 text-justify text-base leading-9 text-gray-700 md:text-lg">
      انتخاب میان خودروی منطقهٔ آزاد و خودروی پلاک ملی، پیش از هر چیز به هدف خریدار از استفادهٔ خودرو بستگی دارد. این راهنما دو گزینه را از نظر محدودهٔ تردد، هزینه و ارزش خرید مقایسه می‌کند.
    </p>

    {/* Section 1 */}
    <div className="mb-12">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] md:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#000080] text-sm text-white">۱</span>
        عوامل مؤثر در تصمیم‌گیری
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ["نوع استفاده", "مناسب بودن خودرو برای سفر یا استفادهٔ روزمره"],
          ["امکانات و خدمات", "تفاوت امکانات و خدمات در دو گزینه"],
          ["قوانین و محدودیت‌ها", "تفاوت قوانین و محدودیت‌های حاکم بر هر گزینه"],
          ["قیمت", "قیمت کمتر خودرو در منطقهٔ آزاد"],
        ].map(([title, description], index) => (
          <div key={index} className="group rounded-2xl border border-gray-100 bg-[#F8FAFF] p-5 transition-all hover:border-[#D4AF37] hover:shadow-md">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#000080]/10 font-bold text-[#000080]">
                {index + 1}
              </span>
              <h4 className="font-bold text-[#000080]">{title}</h4>
            </div>
            <p className="text-sm leading-7 text-gray-600">{description}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Section 2 */}
    <div className="mb-12">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] md:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#000080] text-sm text-white">۲</span>
        مقایسهٔ دو گزینه
      </h3>

      <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-right text-sm md:text-base">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="px-5 py-5 font-bold">معیار</th>
                <th className="px-5 py-5 font-bold text-[#F0D98A]">منطقهٔ آزاد</th>
                <th className="px-5 py-5 font-bold">پلاک ملی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["محدودهٔ تردد", "بدون محدودیت در داخل محدودهٔ منطقهٔ آزاد", "بدون محدودیت جغرافیایی در کل کشور"],
                ["هزینهٔ خرید", "کمتر", "بیشتر"],
                ["مزیت اصلی", "امکان استفاده از خودروی بهتر با بودجهٔ کمتر", "آزادی بیشتر در تردد"],
                ["مناسب برای", "استفادهٔ منطقه‌ای", "تردد در سراسر کشور"],
              ].map(([criteria, free, national], index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-[#F8FAFF]"}>
                  <td className="px-5 py-5 font-bold text-[#000080]">{criteria}</td>
                  <td className="px-5 py-5 leading-7 text-gray-700">{free}</td>
                  <td className="px-5 py-5 leading-7 text-gray-700">{national}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Section 3 */}
    <div className="mb-12 rounded-2xl border border-[#D4AF37]/30 bg-[#FFFCF3] p-6 md:p-8">
      <h3 className="mb-4 flex items-center gap-3 text-xl font-bold text-[#000080] md:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37] text-sm text-white">۳</span>
        هزینه‌های جانبی
      </h3>
      <p className="text-justify leading-9 text-gray-700">
        هزینه‌های ورود به سرزمین اصلی در قیمت خودروی منطقهٔ آزاد لحاظ نمی‌شود. مواردی مانند بیمه، استاندارد، عوارض شماره‌گذاری و مالیات جداگانه محاسبه می‌شوند.
      </p>
    </div>

    {/* Section 4 */}
    <div className="mb-12">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] md:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#000080] text-sm text-white">۴</span>
        جمع‌بندی
      </h3>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-[#D4AF37]/40 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />
            <h4 className="font-extrabold text-[#000080]">منطقهٔ آزاد</h4>
          </div>
          <p className="text-justify leading-8 text-gray-600">
            اگر استفاده از خودرو به محدودهٔ منطقه منحصر باشد، پرداخت هزینهٔ بیشتر برای پلاک ملی ضرورتی ندارد و منطقهٔ آزاد می‌تواند ارزش خرید بسیار بیشتری فراهم کند.
          </p>
        </div>

        <div className="rounded-2xl border border-[#000080]/15 bg-[#F8FAFF] p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#000080]" />
            <h4 className="font-extrabold text-[#000080]">پلاک ملی</h4>
          </div>
          <p className="text-justify leading-8 text-gray-600">
            اگر تردد بدون محدودیت در کل کشور مدنظر باشد، پلاک ملی انتخاب راحت‌تری است.
          </p>
        </div>
      </div>
    </div>

    {/* Section 5 - CTA */}
    <div className="relative overflow-hidden rounded-3xl bg-[#000080] p-7 text-white shadow-xl md:p-10">
      <div className="absolute -left-12 -top-12 h-40 w-40 rounded-full border-[20px] border-[#D4AF37]/10" />
      <div className="relative z-10">
        <span className="mb-3 inline-block text-sm font-semibold text-[#D4AF37]">
          مشاوره تخصصی خرید خودرو
        </span>
        <h3 className="mb-4 text-2xl font-extrabold md:text-3xl">
          مشاورهٔ خرید
        </h3>
        <p className="mb-7 max-w-3xl text-justify leading-8 text-white/80">
          با اعلام بودجهٔ موردنظر، می‌توان بررسی کرد که با آن مبلغ چه خودرویی با پلاک ملی و چه خودرویی در منطقهٔ آزاد قابل خرید است. متقاضیان می‌توانند پرسش‌های خود را در بخش نظرات مطرح کنند.
        </p>
      </div>
    </div>

  </div>
</section>

<section dir="rtl" className="bg-white py-12 md:py-16">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای خدمات اقامتی و رانندگی در عمان
      </span>
      <h2 className="text-2xl font-extrabold leading-relaxed text-[#000080] md:text-4xl">
        تبدیل گواهینامهٔ ایرانی به عمانی
      </h2>
      <p className="mt-3 text-base font-medium text-gray-500 md:text-lg">
        راهنمای کامل و گام‌به‌گام همراه با هزینهٔ هر مرحله
      </p>
    </div>

    <p className="mb-8 text-justify text-base leading-9 text-gray-700 md:text-lg">
      ایرانیان دارای کارت شناسایی عمان می‌توانند گواهینامهٔ رانندگی ایرانی خود را به گواهینامهٔ عمانی تبدیل کنند. این فرایند شش مرحله دارد و هزینهٔ کلی آن حدود ۵۰ تا ۵۵ ریال عمان است.
    </p>

    {/* Cost Summary */}
    <div className="mb-12 overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#FFFCF3] p-6 md:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-sm font-semibold text-[#000080]/70">برآورد هزینهٔ کل فرایند</span>
          <h3 className="mt-2 text-3xl font-extrabold text-[#000080] md:text-4xl">
            ۵۰ تا ۵۵
            <span className="mr-2 text-lg font-bold text-[#D4AF37]">ریال عمان</span>
          </h3>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#000080] text-[#D4AF37]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" className="h-8 w-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-4-9h6a2 2 0 0 1 0 4H9a2 2 0 0 0 0 4h7M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/>
          </svg>
        </div>
      </div>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#000080]/10">
        <div className="h-full w-4/5 rounded-full bg-[#D4AF37]" />
      </div>
      <p className="mt-3 text-xs leading-6 text-gray-500">
        مبالغ اعلام‌شده تقریبی هستند و ممکن است بر اساس شرایط اداری تغییر کنند.
      </p>
    </div>

    {/* Section 1 */}
    <div className="mb-12">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] md:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#000080] text-sm text-white">۱</span>
        مراحل و هزینه‌ها در یک نگاه
      </h3>

      <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-right text-sm md:text-base">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="px-4 py-4 font-bold">مرحله</th>
                <th className="px-4 py-4 font-bold">اقدام</th>
                <th className="px-4 py-4 font-bold text-[#F0D98A]">هزینه (ریال عمان)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["۱", "چشم‌پزشکی و تست بینایی", "۳ تا ۴"],
                ["۲", "وقت سفارت ایران، ترجمه و تأیید مدارک", "۱۱"],
                ["۳", "ثبت مدارک در پست عمان", "۲۵ تا ۳۰"],
                ["۴", "آماده کردن کپی مدارک", "—"],
                ["۵", "مراجعه به پلیس گواهینامه", "—"],
                ["۶", "پرداخت هزینهٔ صدور گواهینامه", "۱۰.۵"],
              ].map(([step, action, cost], index) => (
                <tr key={step} className={index % 2 === 0 ? "bg-white" : "bg-[#F8FAFF]"}>
                  <td className="px-4 py-4 font-bold text-[#000080]">{step}</td>
                  <td className="px-4 py-4 leading-7 text-gray-700">{action}</td>
                  <td className="px-4 py-4 font-semibold text-gray-700">{cost}</td>
                </tr>
              ))}
              <tr className="bg-[#FFFCF3]">
                <td colSpan={2} className="px-4 py-5 font-extrabold text-[#000080]">
                  جمع هزینهٔ کلی تقریبی
                </td>
                <td className="px-4 py-5 font-extrabold text-[#000080]">۵۰ تا ۵۵</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Section 2 */}
    <div className="mb-12">
      <h3 className="mb-8 flex items-center gap-3 text-xl font-bold text-[#000080] md:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#000080] text-sm text-white">۲</span>
        شرح مراحل
      </h3>

      <div className="relative space-y-5 before:absolute before:right-[19px] before:top-8 before:h-[calc(100%-65px)] before:w-px before:bg-[#D4AF37]/50">
        {[
          {
            title: "مرحله اول: چشم‌پزشکی",
            text: "نخستین گام، انجام تست چشم است. تست بینایی از مراحل اصلی دریافت گواهینامه به شمار می‌رود.",
            cost: "۳ تا ۴ ریال",
          },
          {
            title: "مرحله دوم: گرفتن وقت از سفارت ایران",
            text: "متقاضی باید برای ترجمه و تأیید مدارک از سفارت جمهوری اسلامی ایران در مسقط وقت بگیرد.",
            cost: "۱۱ ریال",
          },
          {
            title: "مرحله سوم: ثبت مدارک در پست عمان",
            text: "پس از آماده شدن مدارک، متقاضی به پست عمان (برید عمان) مراجعه و مدارک را ثبت می‌کند.",
            cost: "۲۵ تا ۳۰ ریال",
          },
          {
            title: "مرحله چهارم: آماده کردن کپی مدارک",
            text: "مدارک زیر باید همراه متقاضی باشد:",
            documents: [
              "کپی کارت شناسایی عمان",
              "کپی گواهینامهٔ ایرانی",
              "مدارک ترجمه و ثبت‌شده",
            ],
            cost: null,
          },
          {
            title: "مرحله پنجم: مراجعه به پلیس گواهینامه",
            text: "متقاضی با مدارک کامل به بخش گواهینامهٔ پلیس سلطنتی عمان مراجعه می‌کند و درخواست صدور گواهینامه می‌دهد. پس از بررسی و تأیید مدارک، فرایند صدور انجام می‌شود.",
            cost: null,
          },
          {
            title: "مرحله ششم: پرداخت هزینهٔ صدور",
            text: "مبلغ پرداختی برای صدور گواهینامه، ۱۰ ریال و ۵۰۰ بیسه است.",
            cost: "۱۰.۵ ریال",
          },
        ].map((item, index) => (
          <div key={index} className="relative pr-12">
            <div className="absolute right-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#D4AF37] bg-white text-sm font-extrabold text-[#000080] shadow-sm">
              {index + 1}
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-[#D4AF37]/60 hover:shadow-md md:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-bold leading-7 text-[#000080]">{item.title}</h4>
                {item.cost && (
                  <span className="rounded-lg bg-[#FFFCF3] px-3 py-1.5 text-xs font-bold text-[#9A7415]">
                    {item.cost}
                  </span>
                )}
              </div>

              <p className="text-justify text-sm leading-8 text-gray-600 md:text-base">
                {item.text}
              </p>

              {item.documents && (
                <ul className="mt-4 space-y-3">
                  {item.documents.map((doc, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#000080]/5 text-[#000080]">
                        ✓
                      </span>
                      {doc}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Section 3 */}
    <div className="mb-12 rounded-2xl border border-[#D4AF37]/30 bg-[#FFFCF3] p-6 md:p-8">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37] text-white">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.3 3.9 2.7 17.2A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z"/>
          </svg>
        </div>
        <h3 className="text-xl font-extrabold text-[#000080]">۳. توصیهٔ مهم</h3>
      </div>
      <p className="text-justify leading-9 text-gray-700">
        برای جلوگیری از توقف کار اداری، پیش از مراجعه از کامل بودن مدارک و ترجمهٔ آن‌ها اطمینان حاصل کنید.
      </p>
    </div>

    {/* Section 4 - Contact */}
    <div className="relative overflow-hidden rounded-3xl bg-[#000080] p-7 text-white shadow-xl md:p-10">
      <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full border-[25px] border-[#D4AF37]/10" />

      <div className="relative z-10">
        <span className="mb-3 inline-block text-sm font-semibold text-[#D4AF37]">
          همراه شما در امور اداری عمان
        </span>
        <h3 className="mb-4 text-2xl font-extrabold md:text-3xl">
          ۴. مشاوره و تماس
        </h3>
        <p className="mb-7 leading-8 text-white/75">
          برای دریافت راهنمایی بیشتر و طرح پرسش‌های خود می‌توانید از طریق راه‌های ارتباطی زیر با ما در تماس باشید.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="https://wa.me/96892138230"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition-all hover:border-[#D4AF37] hover:bg-white/15"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37] text-[#000080]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="h-6 w-6">
                <path d="M20.52 3.48A11.83 11.83 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.16 1.6 5.97L.1 24l6.27-1.64a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.46-8.43ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.62-.23-.37a9.87 9.87 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.87 9.87 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.94 9.92Zm5.45-7.42c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.07-.8.38-.28.3-1.05 1.03-1.05 2.51s1.08 2.91 1.23 3.11c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z"/>
              </svg>
            </div>
            <div>
              <span className="block text-xs text-white/60">واتساپ</span>
              <span dir="ltr" className="mt-1 block font-bold tracking-wide">+968 92138230</span>
            </div>
          </a>

          <a
            href="https://www.instagram.com/oman.lindorent"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition-all hover:border-[#D4AF37] hover:bg-white/15"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37] text-[#000080]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                <rect width="18" height="18" x="3" y="3" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <path strokeLinecap="round" d="M17.5 6.5h.01"/>
              </svg>
            </div>
            <div>
              <span className="block text-xs text-white/60">اینستاگرام</span>
              <span dir="ltr" className="mt-1 block font-bold">oman.lindorent</span>
            </div>
          </a>
        </div>
      </div>
    </div>

  </div>
</section>
<section dir="rtl" className="bg-white py-12 md:py-16">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای سرمایه‌گذاری و خرید ملک در عمان
      </span>
      <h2 className="text-2xl font-extrabold leading-relaxed text-[#000080] md:text-4xl">
        راهنمای مراحل خرید ملک در عمان
      </h2>
      <p className="mt-3 text-base font-medium text-gray-500 md:text-lg">
        از آشنایی با پروژه‌ها تا رزرو واحد
      </p>
    </div>

    <p className="mb-12 text-justify text-base leading-9 text-gray-700 md:text-lg">
      خرید ملک در عمان به شناخت بازار، مقایسهٔ گزینه‌ها و بررسی حضوری نیاز دارد. این راهنما روند پیشنهادی گروه املاک یعقوبی را برای یک خرید آگاهانه، مرحله به مرحله تشریح می‌کند.
    </p>

    {/* Steps */}
    <div className="relative space-y-8 before:absolute before:right-5 before:top-8 before:h-[calc(100%-80px)] before:w-px before:bg-[#D4AF37]/50 md:before:right-7">

      {/* Step 1 */}
      <div className="relative pr-14 md:pr-20">
        <div className="absolute right-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#D4AF37] bg-white font-extrabold text-[#000080] shadow-sm md:h-14 md:w-14">
          ۱
        </div>

        <div className="rounded-2xl border border-gray-100 bg-[#F8FAFF] p-5 shadow-sm transition-all hover:border-[#D4AF37]/60 md:p-7">
          <h3 className="mb-4 text-xl font-extrabold text-[#000080] md:text-2xl">
            آشنایی با تمام پروژه‌ها
          </h3>
          <p className="mb-5 text-justify leading-8 text-gray-600">
            نخستین قدم در خرید ملک، انتخاب پروژه نیست؛ بلکه آشنایی با تمامی پروژه‌های موجود است. دفتر املاک یعقوبی اطلاعات پروژه‌ها را به‌صورت کاملاً رایگان در اختیار متقاضیان قرار می‌دهد.
          </p>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["موقعیت مکانی", "بررسی محل قرارگیری پروژه"],
              ["امکانات", "شناخت امکانات و خدمات پروژه"],
              ["برنامهٔ پرداخت", "آشنایی با شرایط پرداخت"],
            ].map(([title, desc], i) => (
              <div key={i} className="rounded-xl border border-gray-100 bg-white p-4">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#000080]/5 text-[#000080]">
                  {i === 0 ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>
                    </svg>
                  ) : i === 1 ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <rect x="3" y="5" width="18" height="14" rx="2"/><path strokeLinecap="round" d="M3 10h18M7 15h4"/>
                    </svg>
                  )}
                </div>
                <h4 className="mb-1 font-bold text-[#000080]">{title}</h4>
                <p className="text-xs leading-6 text-gray-500">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#FFFCF3] px-4 py-2 text-sm font-bold text-[#927018]">
            <span className="text-lg">✓</span>
            ارائهٔ اطلاعات پروژه‌ها کاملاً رایگان است.
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="relative pr-14 md:pr-20">
        <div className="absolute right-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#D4AF37] bg-white font-extrabold text-[#000080] shadow-sm md:h-14 md:w-14">
          ۲
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-[#D4AF37]/60 md:p-7">
          <h3 className="mb-4 text-xl font-extrabold text-[#000080] md:text-2xl">
            انتخاب چند پروژهٔ متناسب با بودجه و هدف
          </h3>
          <p className="mb-5 text-justify leading-8 text-gray-600">
            پس از آشنایی کامل با بازار، چند گزینهٔ مناسب بر اساس بودجه، هدف خرید و اولویت‌های خریدار انتخاب می‌شود تا مقایسه و تصمیم‌گیری آسان‌تر باشد.
          </p>

          <h4 className="mb-4 font-bold text-[#000080]">معیارهای بررسی گزینه‌ها</h4>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {["بررسی موقعیت", "تناسب با بودجه", "امکانات و خدمات", "پتانسیل رشد"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl bg-[#F8FAFF] p-3 text-sm font-semibold text-gray-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#D4AF37]/15 text-xs text-[#927018]">✓</span>
                {item}
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-8">
            <h4 className="mb-4 font-bold text-[#000080]">
              جدول مقایسهٔ گزینه‌ها
            </h4>
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-right text-sm">
                  <thead>
                    <tr className="bg-[#000080] text-white">
                      <th className="px-4 py-4 font-bold">معیار</th>
                      <th className="px-4 py-4 font-bold text-[#F0D98A]">گزینهٔ ۱</th>
                      <th className="px-4 py-4 font-bold text-[#F0D98A]">گزینهٔ ۲</th>
                      <th className="px-4 py-4 font-bold text-[#F0D98A]">گزینهٔ ۳</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {["بودجه", "هدف خرید", "موقعیت مکانی", "برنامهٔ پرداخت"].map((item, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F8FAFF]"}>
                        <td className="px-4 py-5 font-bold text-[#000080]">{item}</td>
                        <td className="px-4 py-5"><div className="h-7 rounded-md border border-dashed border-gray-200" /></td>
                        <td className="px-4 py-5"><div className="h-7 rounded-md border border-dashed border-gray-200" /></td>
                        <td className="px-4 py-5"><div className="h-7 rounded-md border border-dashed border-gray-200" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="relative pr-14 md:pr-20">
        <div className="absolute right-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#D4AF37] bg-white font-extrabold text-[#000080] shadow-sm md:h-14 md:w-14">
          ۳
        </div>

        <div className="rounded-2xl border border-gray-100 bg-[#F8FAFF] p-5 shadow-sm transition-all hover:border-[#D4AF37]/60 md:p-7">
          <h3 className="mb-4 text-xl font-extrabold text-[#000080] md:text-2xl">
            بازدید از دفتر اصلی سازنده و محل پروژه
          </h3>
          <p className="mb-5 text-justify leading-8 text-gray-600">
            بازدید حضوری از دفتر اصلی سازنده (دولوپر) و محل اجرای پروژه اهمیت زیادی دارد و به شناخت بهتر موارد زیر کمک می‌کند:
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["پروژه و ویژگی‌های آن", "آشنایی مستقیم با مشخصات و جزئیات پروژه"],
              ["اعتبار سازنده", "بررسی اعتبار و سوابق سازنده"],
              ["موقعیت واقعی پروژه", "مشاهدهٔ محل اجرای پروژه از نزدیک"],
            ].map(([title, desc], i) => (
              <div key={i} className="rounded-xl border border-gray-100 bg-white p-4">
                <span className="mb-3 block text-2xl text-[#D4AF37]">
                  {["⌂", "◇", "◎"][i]}
                </span>
                <h4 className="mb-2 font-bold text-[#000080]">{title}</h4>
                <p className="text-xs leading-6 text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final Step */}
      <div className="relative pr-14 md:pr-20">
        <div className="absolute right-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#D4AF37] bg-[#000080] font-extrabold text-white shadow-sm md:h-14 md:w-14">
          ۴
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#FFFCF3] p-5 shadow-sm md:p-7">
          <span className="mb-3 inline-block rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold text-[#927018]">
            مرحلهٔ پایانی
          </span>
          <h3 className="mb-4 text-xl font-extrabold text-[#000080] md:text-2xl">
            انتخاب نهایی و رزرو واحد
          </h3>
          <p className="text-justify leading-8 text-gray-700">
            در این مرحله، واحد موردنظر انتخاب و رزرو می‌شود و مراحل قرارداد و پرداخت با همراهی کامل مشاور انجام می‌گیرد.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {["انتخاب واحد", "رزرو", "قرارداد", "پرداخت"].map((item, i) => (
              <div key={i}>
                <span className="rounded-lg border border-[#D4AF37]/30 bg-white px-3 py-2 text-sm font-bold text-[#000080]">
                  {item}
                </span>
                {i !== 3 && <span className="text-[#D4AF37]">←</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Conclusion */}
    <div className="mb-12 mt-12 rounded-2xl border border-[#000080]/10 bg-[#F8FAFF] p-6 md:p-8">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#000080] text-[#D4AF37]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6"/>
          </svg>
        </span>
        <h3 className="text-xl font-extrabold text-[#000080]">خرید آگاهانه، تصمیم مطمئن</h3>
      </div>
      <p className="text-justify leading-9 text-gray-700">
        طی کردن این روند به خریدار کمک می‌کند با اطمینان بیشتری تصمیم بگیرد و بهترین گزینه را متناسب با نیاز و سرمایهٔ خود انتخاب کند.
      </p>
    </div>

    {/* Contact */}
    <div className="relative overflow-hidden rounded-3xl bg-[#000080] p-7 text-white shadow-xl md:p-10">
      <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full border-[25px] border-[#D4AF37]/10" />

      <div className="relative z-10">
        <span className="mb-3 inline-block text-sm font-semibold text-[#D4AF37]">
          گروه املاک یعقوبی
        </span>
        <h3 className="mb-4 text-2xl font-extrabold md:text-3xl">
          اطلاعات تماس و مشاوره
        </h3>
        <p className="mb-7 leading-8 text-white/75">
          برای آشنایی با پروژه‌ها، دریافت اطلاعات و هماهنگی بازدید حضوری می‌توانید با مشاور ما در ارتباط باشید.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37] text-[#000080]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>
              </svg>
            </div>
            <div>
              <span className="block text-xs text-white/60">مشاور املاک یعقوبی</span>
              <span className="mt-1 block font-bold">طاهری</span>
            </div>
          </div>

          <a
            href="https://wa.me/96871129666"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition-all hover:border-[#D4AF37] hover:bg-white/15"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37] text-[#000080]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path d="M20.52 3.48A11.83 11.83 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.16 1.6 5.97L.1 24l6.27-1.64a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.46-8.43ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.62-.23-.37a9.87 9.87 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.87 9.87 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.94 9.92Z"/>
              </svg>
            </div>
            <div>
              <span className="block text-xs text-white/60">واتساپ</span>
              <span dir="ltr" className="mt-1 block font-bold tracking-wide">+968 71129666</span>
            </div>
          </a>
        </div>

        <a
          href="https://wa.me/96871129666"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#D4AF37] px-7 py-3.5 font-bold text-[#000080] transition-all hover:bg-[#E5C65C] hover:shadow-lg"
        >
          دریافت مشاوره و اطلاعات پروژه‌ها
          <span className="mr-2 text-lg">←</span>
        </a>
      </div>
    </div>

  </div>
</section>
<section dir="rtl" className="bg-white py-12 text-right text-slate-700">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای ثبت شرکت در عمان
      </span>
      <h2 className="mb-4 text-2xl font-extrabold leading-relaxed text-[#000080] sm:text-3xl">
        اسناد و مراحل ثبت شرکت در عمان
      </h2>
      <p className="text-lg font-medium leading-8 text-slate-600">
        از صدور سجل تجاری تا کارت اقامت سهامداران و افتتاح حساب بانکی
      </p>
    </div>

    <div className="mb-10 rounded-2xl border border-[#D4AF37]/30 bg-[#000080]/[0.03] p-5 leading-8 sm:p-6">
      <p>
        فرایند ثبت شرکت در عمان و اخذ اقامت سهامداران، یازده سند و مرحلهٔ اصلی
        دارد. این مراحل در سه بخش اسناد شرکت، اقامت سهامداران و خدمات بانکی
        قرار می‌گیرند. صدور ویزای کار، آخرین مرحلهٔ غیرحضوری است و مراحل پس از
        آن با ورود سهامداران به عمان انجام می‌شود.
      </p>
    </div>

    {/* Overview */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">
          ۱
        </span>
        مراحل در یک نگاه
      </h3>

      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="whitespace-nowrap px-4 py-4 text-center font-bold">مرحله</th>
                <th className="px-4 py-4 text-right font-bold">سند یا اقدام</th>
                <th className="px-4 py-4 text-right font-bold">عنوان عربی</th>
                <th className="px-4 py-4 text-right font-bold">مرجع</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["۱", "گواهی ثبت تجاری شرکت", "سجل تجاری", "وزارت بازرگانی، صنعت و ترویج سرمایه‌گذاری"],
                ["۲", "گواهی عضویت در اتاق بازرگانی", "شهادة انتساب", "اتاق بازرگانی و صنعت عمان"],
                ["۳", "کارت مالیاتی", "البطاقة الضريبية", "سازمان مالیات عمان"],
                ["۴", "مجوز سرمایه‌گذاری", "ترخيص استثماري", "وزارت بازرگانی، صنعت و ترویج سرمایه‌گذاری"],
                ["۵", "تأییدیهٔ اجازهٔ کار", "مأذونية", "وزارت کار عمان"],
                ["۶", "ویزای کار", "تأشيرة عمل", "پلیس سلطنتی عمان"],
                ["۷", "ثبت اطلاعات نیروی کار", "تسجيل بيانات العامل", "وزارت کار عمان"],
                ["۸", "گواهی معاینهٔ پزشکی", "شهادة الفحص الطبي للوافدين", "وزارت بهداشت عمان"],
                ["۹", "کارت اقامت", "بطاقة مقيم", "پلیس سلطنتی عمان"],
                ["۱۰", "حساب بانکی شخصی", "-", "بانک"],
                ["۱۱", "حساب بانکی شرکت و دسته‌چک", "-", "بانک"],
              ].map((item, index) => (
                <tr
                  key={item[0]}
                  className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                >
                  <td className="px-4 py-3.5 text-center font-bold text-[#000080]">
                    {item[0]}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-800">{item[1]}</td>
                  <td className="px-4 py-3.5 text-[#000080]">{item[2]}</td>
                  <td className="px-4 py-3.5 leading-7 text-slate-600">{item[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Company documents */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">
          ۲
        </span>
        اسناد شرکت
      </h3>

      <div className="space-y-5">
        {[
          {
            number: "۰۱",
            title: "سجل تجاری",
            description: "سجل تجاری سند ثبتی و هویتی شرکت است و اطلاعات زیر در آن درج می‌شود:",
            items: [
              "نام و شمارهٔ ثبت شرکت",
              "نشانی و تلفن",
              "مشخصات سهامداران",
              "موضوعات فعالیت",
            ],
          },
          {
            number: "۰۲",
            title: "گواهی عضویت در اتاق بازرگانی",
            description:
              "این گواهی عضویت شرکت در اتاق بازرگانی عمان را تأیید می‌کند و برای همهٔ شرکت‌ها الزامی است. در عمان، «کارت بازرگانی» با عملکردی دقیقاً مشابه ایران وجود ندارد.",
          },
          {
            number: "۰۳",
            title: "کارت مالیاتی",
            description:
              "دریافت کارت مالیاتی برای شرکت اجباری است. این کارت برای انجام تکالیف مالیاتی، از جمله ارسال اظهارنامهٔ سالیانه، به کار می‌رود و داشتن آن برای اخذ اقامت نیز الزامی است.",
          },
          {
            number: "۰۴",
            title: "مجوز سرمایه‌گذاری",
            description:
              "این مجوز، گواهی فعالیت‌های اقتصادی شرکت است و مجوز شهرداری (ترخیص بلدیه) را نیز در بر می‌گیرد. فعالیت یا فعالیت‌های شرکت (نشاط) پس از اخذ این گواهی فعال می‌شوند.",
          },
        ].map((item) => (
          <article
            key={item.number}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#D4AF37]/60 hover:shadow-md sm:p-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-sm font-bold text-[#D4AF37]">
                {item.number}
              </span>
              <h4 className="text-lg font-bold text-[#000080]">{item.title}</h4>
            </div>
            <p className="leading-8 text-slate-600">{item.description}</p>
            {item.items && (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {item.items.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#D4AF37]" />
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>

    {/* Shareholders residency */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">
          ۳
        </span>
        اقامت سهامداران
      </h3>

      <div className="relative space-y-5 before:absolute before:right-5 before:top-8 before:h-[calc(100%-4rem)] before:w-px before:bg-[#D4AF37]/50">
        {[
          {
            number: "۰۵",
            title: "تأییدیهٔ اجازهٔ کار",
            description:
              "وزارت کار عمان این تأییدیه را برای سهامداران شرکت صادر می‌کند. مأذونیه، اولین و پرهزینه‌ترین مرحلهٔ اقامتی سهامداران است.",
          },
          {
            number: "۰۶",
            title: "ویزای کار",
            description:
              "ویزای کاری ورود به عمان، برای تک‌تک سهامداران از سوی ادارهٔ پلیس صادر می‌شود و آخرین مرحلهٔ غیرحضوری است. سهامداران تا سه ماه برای استفاده از این ویزا فرصت دارند.",
          },
          {
            number: "۰۷",
            title: "ثبت اطلاعات نیروی کار",
            description:
              "پس از ورود سهامداران به عمان با ویزای کار، این برگه ظرف یک تا دو روز کاری صادر می‌شود و برای انجام مراحل بعدی الزامی است.",
          },
          {
            number: "۰۸",
            title: "گواهی معاینهٔ پزشکی",
            description:
              "این گواهی ویژهٔ اتباع خارجی است و آزمایش خون برای تشخیص بیماری‌های مهم، از جمله ایدز و هپاتیت، را شامل می‌شود.",
          },
          {
            number: "۰۹",
            title: "کارت اقامت",
            description:
              "کارت اقامت یک‌ساله یا دوسالهٔ عمان، آخرین مرحلهٔ فرایند اقامتی سهامداران شرکت است.",
          },
        ].map((item) => (
          <article key={item.number} className="relative flex gap-4">
            <span className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#D4AF37] bg-white text-sm font-bold text-[#000080]">
              {item.number}
            </span>
            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <h4 className="mb-2 font-bold text-[#000080]">{item.title}</h4>
              <p className="text-sm leading-8 text-slate-600">{item.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-5">
        <p className="font-bold text-[#000080]">نکته مهم درباره زمان‌بندی</p>
        <p className="mt-2 text-sm leading-8 text-slate-700">
          صدور ویزای کار آخرین مرحلهٔ غیرحضوری است. پس از ورود سهامداران به عمان،
          مراحل ثبت اطلاعات نیروی کار، معاینهٔ پزشکی و دریافت کارت اقامت انجام
          می‌شود.
        </p>
      </div>
    </div>

    {/* Banking */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">
          ۴
        </span>
        خدمات بانکی
      </h3>

      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 inline-flex rounded-lg bg-[#000080]/5 px-3 py-1 text-xs font-bold text-[#000080]">
            مرحله ۱۰
          </span>
          <h4 className="mb-3 text-lg font-bold text-[#000080]">حساب بانکی شخصی</h4>
          <p className="leading-8 text-slate-600">
            برای تک‌تک سهامداران شرکت، حساب بانکی شخصی همراه با ویزاکارت افتتاح
            می‌شود.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 inline-flex rounded-lg bg-[#000080]/5 px-3 py-1 text-xs font-bold text-[#000080]">
            مرحله ۱۱
          </span>
          <h4 className="mb-3 text-lg font-bold text-[#000080]">
            حساب بانکی شرکت و دسته‌چک
          </h4>
          <p className="leading-8 text-slate-600">
            داشتن حساب بانکی برای شرکت‌ها الزامی است. افتتاح حساب شرکت و دریافت
            دسته‌چک به قرارداد اجاره (عقد ایجار) و مجوز شهرداری (ترخیص بلدیه)
            نیاز دارد.
          </p>
        </article>
      </div>
    </div>

    {/* Samples */}
    <div className="overflow-hidden rounded-3xl bg-[#000080] p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#D4AF37]">
            مشاهده مدارک واقعی
          </span>
          <h3 className="mb-3 text-xl font-extrabold sm:text-2xl">
            مشاهدهٔ نمونه‌مدارک
          </h3>
          <p className="max-w-2xl text-sm leading-8 text-white/80">
            نمونهٔ مدارک صادرشده برای مشتریان، در هایلایت‌های «ثبت شرکت عمان ۱
            تا ۴» در صفحهٔ oman.information قابل مشاهده است.
          </p>
        </div>
        <a
          href="https://www.instagram.com/oman.information/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-[#000080] transition hover:bg-[#e6c45b]"
        >
          مشاهده در اینستاگرام
          <span aria-hidden="true">←</span>
        </a>
      </div>
    </div>
  </div>
</section>
<section dir="rtl" className="bg-white py-12 text-right text-slate-700">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای واردات و ترخیص کالا
      </span>
      <h2 className="mb-4 text-2xl font-extrabold leading-relaxed text-[#000080] sm:text-3xl">
        راهنمای ۲۰ مرحلهٔ ترخیص کالا از گمرک
      </h2>
      <p className="text-lg font-medium leading-8 text-slate-600">
        از دریافت پروفرما تا تحویل کالا به انبار
      </p>
    </div>

    <div className="mb-10 rounded-2xl border border-[#D4AF37]/30 bg-[#000080]/[0.03] p-5 leading-8 sm:p-6">
      <p>
        ترخیص کالای وارداتی از گمرک، فرایندی پیوسته و شامل ۲۰ مرحله است. این
        راهنما مراحل را به ترتیب اجرا و در پنج بخش معرفی می‌کند تا بازرگانان و
        فعالان واردات، تصویر روشنی از کل مسیر داشته باشند.
      </p>
    </div>

    {/* Process overview */}
    <div className="mb-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {[
        { number: "۰۱ تا ۰۴", title: "ثبت سفارش و تأمین ارز", icon: "01" },
        { number: "۰۵ تا ۰۶", title: "حمل و دریافت اسناد", icon: "02" },
        { number: "۰۷ تا ۱۱", title: "اظهار و تعیین مسیر گمرکی", icon: "03" },
        { number: "۱۲ تا ۱۶", title: "پرداخت، مجوز و پروانه", icon: "04" },
        { number: "۱۷ تا ۲۰", title: "خروج و تحویل کالا", icon: "05" },
      ].map((item) => (
        <div
          key={item.icon}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#000080] text-sm font-bold text-[#D4AF37]">
            {item.icon}
          </span>
          <p className="mb-1 text-xs font-bold text-[#D4AF37]">
            مراحل {item.number}
          </p>
          <h3 className="font-bold leading-7 text-[#000080]">{item.title}</h3>
        </div>
      ))}
    </div>

    {/* Section tables */}
    {[
      {
        number: "۱",
        title: "ثبت سفارش و تأمین ارز",
        description:
          "این بخش مقدمات خرید خارجی، از دریافت پیش‌فاکتور تا پرداخت وجه به فروشنده را در بر می‌گیرد.",
        steps: [
          ["۱", "اخذ پروفرما از صاحب کالا", "دریافت پیش‌فاکتور شامل مشخصات، قیمت و شرایط فروش کالا"],
          ["۲", "ثبت سفارش در سامانهٔ NTSW", "ثبت درخواست واردات در سامانهٔ جامع تجارت"],
          ["۳", "تخصیص ارز از بانک مرکزی", "دریافت تخصیص ارز موردنیاز برای خرید کالا"],
          ["۴", "حوالهٔ خرید کالا", "انتقال وجه خرید به فروشنده"],
        ],
      },
      {
        number: "۲",
        title: "حمل و دریافت اسناد",
        description:
          "در این بخش، کالا به ایران حمل و اسناد لازم برای شروع تشریفات گمرکی دریافت می‌شود.",
        steps: [
          ["۵", "فرایند بارنامه و حمل کالا به ایران", "صدور بارنامه و ارسال کالا به مقصد"],
          ["۶", "دریافت ترخیصیه و قبض انبار", "اخذ ترخیصیه از شرکت حمل و دریافت قبض انبار کالا"],
        ],
      },
      {
        number: "۳",
        title: "اظهار و تعیین مسیر گمرکی",
        description:
          "کالا در این بخش به گمرک اظهار می‌شود و نحوهٔ بررسی آن مشخص می‌گردد.",
        steps: [
          ["۷", "اظهار در سامانهٔ EPL", "ثبت اظهارنامهٔ کالا در سامانهٔ گمرک"],
          ["۸", "دریافت کوتاژ", "اخذ شمارهٔ ثبت اظهارنامه"],
          ["۹", "تعیین مسیر گمرکی", "مشخص شدن مسیر رسیدگی به اظهارنامه"],
          ["۱۰", "ارزیابی کالا", "ویژهٔ کالاهایی که در مسیر قرمز قرار می‌گیرند"],
          ["۱۱", "بررسی مجدد توسط کارشناس مجازی", "بازبینی تعرفه، ارزش و سایر مشخصات کالا"],
        ],
      },
      {
        number: "۴",
        title: "پرداخت، مجوز و پروانه",
        description:
          "پس از تأیید اظهار، پرداخت‌ها و مجوزها تکمیل و پروانهٔ گمرکی صادر می‌شود.",
        steps: [
          ["۱۲", "واریز حقوق و عوارض گمرکی", "پرداخت وجوه تعیین‌شده برای کالا"],
          ["۱۳", "واریز مالیات علی‌الحساب", "پرداخت ۲٪ مالیات علی‌الحساب"],
          ["۱۴", "اخذ مجوزهای موردنیاز", "دریافت مجوزهای لازم متناسب با نوع کالا"],
          ["۱۵", "دریافت کد رهگیری از بانک عامل", "اخذ کد ساتا"],
          ["۱۶", "صدور پروانهٔ الکترونیک", "صدور پروانهٔ گمرکی به‌صورت الکترونیکی"],
        ],
      },
      {
        number: "۵",
        title: "خروج و تحویل کالا",
        description:
          "در بخش پایانی، کالا از گمرک خارج و به انبار مقصد تحویل می‌شود.",
        steps: [
          ["۱۷", "محاسبهٔ عوارض انبارداری", "تعیین هزینهٔ نگهداری کالا در انبار"],
          ["۱۸", "ورود کامیون و بارگیری کالا", "ورود وسیلهٔ حمل و بارگیری محموله"],
          ["۱۹", "بررسی مجدد در درب خروج", "کنترل کالا از طرف دایرهٔ درب خروج گمرک ایران"],
          ["۲۰", "تحویل کالا به انبار", "تحویل به انبار ذکرشده در سامانهٔ EPL"],
        ],
      },
    ].map((section) => (
      <div key={section.number} className="mb-12">
        <div className="mb-5 flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-lg font-extrabold text-[#D4AF37]">
            {section.number}
          </span>
          <div>
            <h3 className="text-xl font-extrabold leading-8 text-[#000080] sm:text-2xl">
              {section.title}
            </h3>
            <p className="mt-1 text-sm leading-7 text-slate-500">
              {section.description}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-sm">
              <thead>
                <tr className="bg-[#000080] text-white">
                  <th className="w-20 px-4 py-4 text-center font-bold">مرحله</th>
                  <th className="w-1/3 px-4 py-4 text-right font-bold">اقدام</th>
                  <th className="px-4 py-4 text-right font-bold">توضیح</th>
                </tr>
              </thead>
              <tbody>
                {section.steps.map((step, index) => (
                  <tr
                    key={step[0]}
                    className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                  >
                    <td className="px-4 py-4 text-center">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37]/15 font-bold text-[#000080]">
                        {step[0]}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-bold leading-7 text-[#000080]">
                      {step[1]}
                    </td>
                    <td className="px-4 py-4 leading-7 text-slate-600">
                      {step[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    ))}

    {/* Final destination */}
    <div className="overflow-hidden rounded-3xl bg-[#000080] p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37] text-2xl font-black text-[#000080]">
          ✓
        </span>
        <h3 className="text-xl font-extrabold sm:text-2xl">
          پایان فرایند ترخیص کالا
        </h3>
        <p className="max-w-2xl text-sm leading-8 text-white/80">
          با تکمیل ۲۰ مرحله، تشریفات گمرکی به پایان می‌رسد و کالای وارداتی به
          انبار مقصد تحویل داده می‌شود.
        </p>
        <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-white/10 px-5 py-2.5 text-sm font-bold text-[#D4AF37]">
          از پروفرما تا تحویل نهایی کالا
        </div>
      </div>
    </div>
  </div>
</section>
<section className="bg-white py-12 text-slate-700">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای آموزش عالی در عمان
      </span>
      <h2 className="mb-4 text-2xl font-extrabold leading-relaxed text-[#000080] sm:text-3xl">
        راهنمای تحصیل در دانشگاه‌ها و کالج‌های مسقط
      </h2>
      <p className="text-lg font-medium leading-8 text-slate-600">
        ویژهٔ متقاضیان غیرعمانی تحصیل در سلطنت عمان
      </p>
    </div>

    <div className="mb-10 rounded-2xl border border-[#D4AF37]/30 bg-[#000080]/[0.03] p-5 leading-8 sm:p-6">
      <p>
        مسقط، پایتخت عمان، مجموعه‌ای از دانشگاه‌های دولتی، دانشگاه‌های خصوصی و
        کالج‌های خصوصی را در خود جای داده است که دانشجوی غیرعمانی نیز می‌پذیرند.
        این راهنما مراکز آموزشی، شرایط پذیرش، هزینه‌ها و مقررات ویزا و کار را
        به‌اختصار معرفی می‌کند.
      </p>
    </div>

    {/* Universities */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۱</span>
        دانشگاه‌ها و کالج‌های پذیرندهٔ دانشجوی غیرعمانی
      </h3>

      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="px-5 py-4 text-right font-bold">نام فارسی</th>
                <th className="px-5 py-4 text-right font-bold">نام انگلیسی</th>
                <th className="px-5 py-4 text-center font-bold">اختصار</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["دانشگاه سلطان قابوس", "Sultan Qaboos University", "SQU"],
                ["دانشگاه مسقط", "Muscat University", "MU"],
                ["دانشگاه ملی علوم و فناوری", "National University of Science and Technology", "NU"],
                ["دانشگاه عربی باز", "Arab Open University", "AOU"],
                ["کالج خاورمیانه", "Middle East College", "MEC"],
                ["کالج بین‌المللی مهندسی و مدیریت", "International College of Engineering and Management", "ICEM"],
                ["کالج دانشگاهی مجان", "Majan University College", "MUC"],
                ["کالج مدرن تجارت و علوم", "Modern College of Business and Science", "MCBS"],
              ].map((item, index) => (
                <tr key={item[2]} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  <td className="px-5 py-4 font-bold text-[#000080]">{item[0]}</td>
                  <td dir="ltr" className="px-5 py-4 text-left leading-7 text-slate-600">{item[1]}</td>
                  <td className="px-5 py-4 text-center">
                    <span className="inline-flex rounded-lg bg-[#D4AF37]/15 px-3 py-1.5 font-bold text-[#000080]">
                      {item[2]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-5">
        <h4 className="mb-2 font-bold text-[#000080]">مراکز شناخته‌شده</h4>
        <p className="text-sm leading-8 text-slate-700">
          از مراکز شناخته‌شدهٔ این فهرست می‌توان به دانشگاه سلطان قابوس، دانشگاه
          مسقط، دانشگاه ملی علوم و فناوری، کالج خاورمیانه و کالج بین‌المللی
          مهندسی و مدیریت اشاره کرد.
        </p>
      </div>

      <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-8 text-slate-600">
        شرایط پذیرش در هر مرکز، بسته به رشته و مقطع تحصیلی متفاوت است.
      </p>
    </div>

    {/* Education system */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۲</span>
        نظام آموزشی
      </h3>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "زبان تدریس",
            description: "انگلیسی و عربی، بسته به رشتهٔ تحصیلی",
            icon: "🌐",
          },
          {
            title: "مقاطع تحصیلی",
            description: "کاردانی، کارشناسی، کارشناسی ارشد و دکتری",
            icon: "🎓",
          },
          {
            title: "مزایا",
            description: "محیط چندملیتی، تنوع رشته‌ها و امکان تحصیل به زبان انگلیسی",
            icon: "✦",
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-md">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/5 text-xl">
              {item.icon}
            </span>
            <h4 className="mb-2 font-bold text-[#000080]">{item.title}</h4>
            <p className="text-sm leading-8 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </div>

    {/* Admission */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۳</span>
        شرایط و مدارک پذیرش
      </h3>

      <p className="mb-5 leading-8 text-slate-600">
        متقاضیان برای ثبت درخواست پذیرش باید موارد زیر را آماده کنند:
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          "مدرک تحصیلی",
          "ریزنمرات",
          "معادل‌سازی مدرک تحصیلی",
          "پاسپورت",
          "احراز سطح زبان",
        ].map((item, index) => (
          <div key={item} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37]/20 text-sm font-bold text-[#000080]">
              {index + 1}
            </span>
            <span className="font-semibold text-slate-700">{item}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Costs */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۴</span>
        هزینه‌های تحصیل و زندگی
      </h3>

      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="px-5 py-4 text-right font-bold">شرح</th>
                <th className="px-5 py-4 text-right font-bold">مبلغ تقریبی</th>
                <th className="px-5 py-4 text-right font-bold">توضیحات</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white">
                <td className="px-5 py-5 font-bold text-[#000080]">شهریهٔ سالانه</td>
                <td className="whitespace-nowrap px-5 py-5 font-extrabold text-[#000080]">۲٬۵۰۰ تا ۶٬۰۰۰ ریال عمان</td>
                <td className="px-5 py-5 leading-7 text-slate-600">
                  در بسیاری از رشته‌ها؛ برخی رشته‌ها گران‌ترند. مبلغ به رشته،
                  مقطع و دانشگاه بستگی دارد.
                </td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-5 py-5 font-bold text-[#000080]">هزینهٔ زندگی ماهانه</td>
                <td className="whitespace-nowrap px-5 py-5 font-extrabold text-[#000080]">۲۵۰ تا ۵۰۰ ریال عمان</td>
                <td className="px-5 py-5 leading-7 text-slate-600">
                  بدون احتساب شهریه
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 p-5">
          <h4 className="mb-2 font-bold text-[#000080]">بورسیه و تخفیف</h4>
          <p className="text-sm leading-8 text-slate-600">
            بورسیه و تخفیف شهریه مطابق شرایط هر دانشگاه ارائه می‌شود.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5">
          <h4 className="mb-2 font-bold text-[#000080]">محل اسکان</h4>
          <p className="text-sm leading-8 text-slate-600">
            خوابگاه، آپارتمان اشتراکی، آپارتمان مستقل یا زندگی با خانواده
          </p>
        </div>
      </div>
    </div>

    {/* Visa and work */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۵</span>
        ویزای تحصیلی و اشتغال
      </h3>

      <div className="space-y-4">
        {[
          {
            title: "ویزای تحصیلی",
            description:
              "با اعتبار یک تا دو سال، چندبار ورود و قابل تمدید در صورت ادامهٔ تحصیل",
            icon: "✈",
          },
          {
            title: "کار دانشجویی",
            description: "ویزای تحصیلی به‌تنهایی مجوز اشتغال محسوب نمی‌شود.",
            icon: "💼",
          },
          {
            title: "کار پس از تحصیل",
            description:
              "اشتغال پس از پایان تحصیل، مشروط به دریافت مجوز کار و ویزای کاری است.",
            icon: "📄",
          },
        ].map((item) => (
          <article key={item.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#000080]/5 text-xl">
              {item.icon}
            </span>
            <div>
              <h4 className="mb-2 font-bold text-[#000080]">{item.title}</h4>
              <p className="text-sm leading-8 text-slate-600">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>

    {/* Closing */}
    <div className="rounded-3xl bg-[#000080] p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37] text-xl text-[#000080]">
          🎓
        </span>
        <h3 className="text-xl font-extrabold sm:text-2xl">
          مسیر تحصیل در عمان را آگاهانه آغاز کنید
        </h3>
        <p className="max-w-2xl text-sm leading-8 text-white/80">
          انتخاب دانشگاه و رشته، بررسی شرایط پذیرش و آگاهی از هزینه‌ها و مقررات
          اقامت، از مهم‌ترین گام‌های برنامه‌ریزی برای تحصیل در عمان هستند.
        </p>
      </div>
    </div>
  </div>
</section>
<section dir="rtl" className="bg-white py-12 text-slate-700">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای حقوقی و اداری صاحبان شرکت
      </span>
      <h2 className="mb-4 text-2xl font-extrabold leading-relaxed text-[#000080] sm:text-3xl">
        پیامدهای غیبت بیش از ۶ ماه از عمان
      </h2>
      <p className="text-lg font-medium leading-8 text-slate-600">
        راهنمای صاحبان شرکت دربارهٔ اقامت، شرکت، مالیات و حساب بانکی
      </p>
    </div>

    <div className="mb-10 rounded-2xl border border-[#D4AF37]/30 bg-[#000080]/[0.03] p-5 leading-8 sm:p-6">
      <p>
        بسیاری از صاحبان شرکت در عمان از پیامدهای غیبت طولانی خود از این کشور
        آگاه نیستند. حضور نداشتن بیش از شش ماه می‌تواند بر اقامت، وضعیت شرکت و
        حساب بانکی آن اثر بگذارد. این راهنما پیامدها و راهکارهای پیشگیرانه را
        معرفی می‌کند.
      </p>
    </div>

    {/* Overview */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">
          ۱
        </span>
        پیامدها در یک نگاه
      </h3>

      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="px-5 py-4 text-right font-bold">حوزه</th>
                <th className="px-5 py-4 text-right font-bold">وضعیت</th>
                <th className="px-5 py-4 text-right font-bold">پیامد احتمالی</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["اقامت", "غیبت بیش از ۶ ماه از عمان", "ابطال اقامت و نیاز به اقدام مجدد"],
                ["شرکت", "بسته نشدن خودکار، اما نیازمند پیگیری", "جریمه، تعلیق و قرار گرفتن در فهرست سیاه"],
                ["مالیات و تمدیدها", "ادامهٔ تعهدات در زمان غیبت", "جریمه‌های سنگین و تعلیق شرکت"],
                ["حساب بانکی شرکت", "عدم فعالیت طولانی", "غیرفعال شدن حساب"],
              ].map((item, index) => (
                <tr key={item[0]} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  <td className="px-5 py-4 font-bold text-[#000080]">{item[0]}</td>
                  <td className="px-5 py-4 leading-7 text-slate-600">{item[1]}</td>
                  <td className="px-5 py-4 leading-7 font-medium text-slate-700">{item[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Residency */}
    <div className="mb-10">
      <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۲</span>
        وضعیت اقامت
      </h3>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/5 text-xl">🛂</span>
          <h4 className="font-bold text-[#000080]">غیبت بیش از شش ماه</h4>
        </div>
        <p className="leading-8 text-slate-600">
          اگر دارندهٔ اقامت بیش از ۶ ماه خارج از عمان باشد، ممکن است اقامت او
          باطل شود. در این صورت، برای بازگشت باید دوباره اقدام کند.
        </p>
      </div>
    </div>

    {/* Company */}
    <div className="mb-10">
      <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۳</span>
        وضعیت شرکت
      </h3>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/5 text-xl">🏢</span>
          <h4 className="font-bold text-[#000080]">غیبت صاحب شرکت به معنای بسته شدن شرکت نیست</h4>
        </div>
        <p className="leading-8 text-slate-600">
          شرکت با غیبت صاحب آن به‌طور خودکار بسته نمی‌شود. اما اگر امور شرکت
          پیگیری نشود، شرکت جریمه می‌شود و ممکن است به حالت تعلیق درآید و در
          فهرست سیاه قرار گیرد.
        </p>
      </div>
    </div>

    {/* Financial and banking */}
    <div className="mb-14">
      <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۴</span>
        نکات مالی و بانکی
      </h3>

      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/5 text-xl">📑</span>
          <h4 className="mb-3 font-bold text-[#000080]">مالیات و تمدیدها</h4>
          <p className="text-sm leading-8 text-slate-600">
            حتی در صورت حضور نداشتن در عمان، شرکت باید گزارش‌های مالیاتی، شامل
            مالیات بر ارزش افزوده (VAT) و مالیات بر درآمد (Income Tax)، را ثبت
            و در صورت فعالیت، مالیات پرداخت کند.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/5 text-xl">🏦</span>
          <h4 className="mb-3 font-bold text-[#000080]">حساب بانکی شرکت</h4>
          <p className="text-sm leading-8 text-slate-600">
            در صورت عدم فعالیت طولانی، ممکن است حساب به حالت غیرفعال یا Dormant
            درآید یا فعال‌سازی مجدد آن به حضور نیاز داشته باشد.
          </p>
        </article>
      </div>

      <div className="mt-5 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
        <span className="text-xl">⚠️</span>
        <p className="text-sm font-medium leading-8 text-red-800">
          بی‌توجهی به این موارد می‌تواند به جریمه‌های سنگین و حتی تعلیق شرکت
          منجر شود.
        </p>
      </div>
    </div>

    {/* Recommendations */}
    <div className="mb-10">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#000080]">۵</span>
        راهکارهای پیشنهادی
      </h3>

      <p className="mb-5 leading-8 text-slate-600">
        به صاحبان شرکت که بیش از ۶ ماه خارج از عمان هستند، توصیه می‌شود:
      </p>

      <div className="space-y-4">
        {[
          {
            title: "تعیین نماینده یا شریک در عمان",
            description: "تا امور شرکت به‌صورت منظم پیگیری شود.",
          },
          {
            title: "فعال نگه داشتن شرکت",
            description: "با انجام به‌موقع تمدیدها، گزارش‌ها و تعهدات قانونی.",
          },
          {
            title: "جدی گرفتن تمدیدها",
            description: "برای پیشگیری از جریمه، تعلیق و مشکلات قانونی.",
          },
        ].map((item, index) => (
          <article key={item.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/20 font-bold text-[#000080]">
              {index + 1}
            </span>
            <div>
              <h4 className="mb-1 font-bold text-[#000080]">{item.title}</h4>
              <p className="text-sm leading-8 text-slate-600">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>

    {/* Closing */}
    <div className="rounded-3xl bg-[#000080] p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37] text-xl text-[#000080]">
          ✓
        </span>
        <h3 className="text-xl font-extrabold sm:text-2xl">
          پیگیری مستمر، کلید حفظ وضعیت شرکت
        </h3>
        <p className="max-w-2xl text-sm leading-8 text-white/80">
          غیبت طولانی از عمان نباید باعث توقف امور اداری، مالیاتی و بانکی شرکت
          شود. برنامه‌ریزی و پیگیری منظم تعهدات می‌تواند از بروز مشکلات بعدی
          جلوگیری کند.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="bg-white py-12 text-slate-700">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="mb-10 border-r-4 border-[#D4AF37] pr-5">
      <span className="mb-3 inline-block rounded-full bg-[#000080]/5 px-4 py-1.5 text-sm font-semibold text-[#000080]">
        راهنمای خودرو و امور شماره‌گذاری
      </span>
      <h2 className="mb-4 text-2xl font-extrabold leading-relaxed text-[#000080] sm:text-3xl">
        راهنمای تبدیل پلاک منطقه‌ای به پلاک ملی
      </h2>
      <p className="text-lg font-medium leading-8 text-slate-600">
        شرایط، مدارک موردنیاز و مراحل اجرایی
      </p>
    </div>

    <div className="mb-10 rounded-2xl border border-[#D4AF37]/30 bg-[#000080]/[0.03] p-5 leading-8 sm:p-6">
      <p>
        این راهنما اشخاص مجاز به تبدیل پلاک منطقه‌ای به پلاک ملی، شرایط اصلی،
        مدارک موردنیاز و مراحل انجام کار را تشریح می‌کند.
      </p>
    </div>

    {/* Eligible applicants */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15">۱</span>
        اشخاص مجاز به تبدیل پلاک
      </h3>

      <p className="mb-5 leading-8 text-slate-600">
        تمام مالکان خودرو، اعم از اشخاص حقیقی و حقوقی، در صورت احراز شرایط زیر
        می‌توانند برای تبدیل پلاک اقدام کنند:
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "مالکیت",
            description: "متقاضی، مالک رسمی خودرو باشد.",
            icon: "👤",
          },
          {
            title: "وضعیت حقوقی خودرو",
            description: "خودرو در رهن یا توقیف نباشد.",
            icon: "📄",
          },
          {
            title: "الزامات قانونی",
            description: "متقاضی مدارک و شرایط قانونی لازم را داشته باشد.",
            icon: "⚖️",
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#D4AF37]/60 hover:shadow-md">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/5 text-xl">
              {item.icon}
            </span>
            <h4 className="mb-2 font-bold text-[#000080]">{item.title}</h4>
            <p className="text-sm leading-8 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </div>

    {/* Conditions */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15">۲</span>
        شرایط اصلی تبدیل پلاک
      </h3>

      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="w-20 px-4 py-4 text-center font-bold">ردیف</th>
                <th className="px-4 py-4 text-right font-bold">موضوع</th>
                <th className="px-4 py-4 text-right font-bold">شرط لازم</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["۱", "سند مالکیت", "داشتن سند مالکیت خودرو"],
                ["۲", "خلافی و بدهی", "نداشتن خلافی و بدهی معوقه"],
                ["۳", "وضعیت خودرو و پلاک", "سالم بودن خودرو و پلاک فعلی"],
                ["۴", "مراجعهٔ حضوری", "مراجعه به مراکز تعویض پلاک"],
                ["۵", "مدارک و فرم‌ها", "ارائهٔ مدارک لازم و تکمیل فرم‌های مربوطه"],
              ].map((item, index) => (
                <tr key={item[0]} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  <td className="px-4 py-4 text-center font-bold text-[#000080]">{item[0]}</td>
                  <td className="px-4 py-4 font-bold text-[#000080]">{item[1]}</td>
                  <td className="px-4 py-4 leading-7 text-slate-600">{item[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Documents */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15">۳</span>
        مدارک موردنیاز
      </h3>

      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#000080] text-white">
                <th className="w-20 px-4 py-4 text-center font-bold">ردیف</th>
                <th className="px-4 py-4 text-right font-bold">مدرک</th>
                <th className="px-4 py-4 text-right font-bold">توضیحات</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["۱", "کارت ملی مالک", "اصل و کپی"],
                ["۲", "سند خودرو", "اصل و کپی سند مالکیت"],
                ["۳", "برگ سبز خودرو", "ارائهٔ برگ سبز"],
                ["۴", "مدارک پرداخت خلافی", "در صورت وجود خلافی"],
              ].map((item, index) => (
                <tr key={item[0]} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  <td className="px-4 py-4 text-center font-bold text-[#000080]">{item[0]}</td>
                  <td className="px-4 py-4 font-bold text-[#000080]">{item[1]}</td>
                  <td className="px-4 py-4 text-slate-600">{item[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Process */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15">۴</span>
        مراحل تبدیل پلاک
      </h3>

      <div className="relative space-y-4 before:absolute before:right-5 before:top-8 before:h-[calc(100%-4rem)] before:w-px before:bg-[#D4AF37]/50">
        {[
          {
            title: "مراجعه",
            description: "مراجعه به یکی از مراکز تعویض پلاک",
          },
          {
            title: "ثبت درخواست",
            description: "ارائهٔ مدارک لازم و ثبت درخواست",
          },
          {
            title: "پرداخت هزینه‌ها",
            description: "پرداخت هزینه‌های مربوط، شامل تعویض پلاک، صدور پلاک و سایر موارد",
          },
          {
            title: "دریافت و نصب پلاک",
            description: "دریافت پلاک ملی جدید و نصب آن روی خودرو",
          },
        ].map((item, index) => (
          <article key={item.title} className="relative flex gap-4">
            <span className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#D4AF37] bg-white text-sm font-bold text-[#000080]">
              {index + 1}
            </span>
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h4 className="mb-2 font-bold text-[#000080]">{item.title}</h4>
              <p className="text-sm leading-8 text-slate-600">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>

    {/* Important notes */}
    <div className="mb-14">
      <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-[#000080] sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15">۵</span>
        نکات مهم
      </h3>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "هزینه",
            description: "هزینهٔ تبدیل پلاک بسته به نوع خودرو متفاوت است.",
            icon: "💳",
          },
          {
            title: "خلافی",
            description: "در صورت وجود خلافی، ابتدا باید آن را پرداخت کرد.",
            icon: "📋",
          },
          {
            title: "زمان انجام کار",
            description: "این فرایند معمولاً زمان زیادی نمی‌برد و تمام مراحل در همان روز انجام می‌شود.",
            icon: "⏱️",
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <span className="mb-3 block text-2xl">{item.icon}</span>
            <h4 className="mb-2 font-bold text-[#000080]">{item.title}</h4>
            <p className="text-sm leading-8 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div className="overflow-hidden rounded-3xl bg-[#000080] p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#D4AF37]">
            مشاوره و اطلاعات بیشتر
          </span>
          <h3 className="mb-3 text-xl font-extrabold sm:text-2xl">
            برای تبدیل پلاک خودرو راهنمایی می‌خواهید؟
          </h3>
          <p className="max-w-2xl text-sm leading-8 text-white/80">
            برای دریافت اطلاعات بیشتر و مشاوره، با کارشناسان پیشران موتور
            اوراسیا تماس بگیرید.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-[#000080]">
          پیشران موتور اوراسیا
        </div>
      </div>
    </div>
  </div>
</section>
<>
  <section dir="rtl" className="bg-white text-slate-800">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Header */}
      <header className="mb-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#000080] mb-5">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
          راهنمای بازرگانی و تجارت بین‌الملل
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#000080] leading-tight mb-4">
          راهنمای دریافت کارت بازرگانی
        </h1>

        <p className="text-lg sm:text-xl font-semibold text-slate-600 mb-4">
          شرایط، مدارک، استعلامات و زمان صدور؛ ویژهٔ فعالان صادرات و واردات
        </p>

        <div className="border-r-4 border-[#D4AF37] pr-5 py-2">
          <p className="text-slate-600 leading-8">
            این راهنما شرایط اصلی دریافت کارت بازرگانی، مدارک موردنیاز،
            استعلام‌های بین‌دستگاهی و زمان صدور و مدت اعتبار کارت را برای
            متقاضیان فعالیت در حوزهٔ صادرات و واردات تشریح می‌کند.
          </p>
        </div>
      </header>

      {/* Section 1 */}
      <section className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#000080] text-white font-bold">۱</span>
          <h2 className="text-2xl font-bold text-[#000080]">
            شرایط اصلی دریافت کارت بازرگانی
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full min-w-[650px] text-sm text-right">
            <thead className="bg-[#000080] text-white">
              <tr>
                <th className="px-5 py-4 font-bold w-20">ردیف</th>
                <th className="px-5 py-4 font-bold">موضوع</th>
                <th className="px-5 py-4 font-bold">شرط لازم</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["۱", "سن", "حداقل ۲۰ سال"],
                ["۲", "تحصیلات", "حداقل مدرک دیپلم"],
                ["۳", "محل فعالیت", "در اختیار داشتن محل فعالیت معتبر"],
                ["۴", "دفاتر قانونی", "داشتن دفاتر قانونی و اظهارنامهٔ ثبتی"],
                ["۵", "حساب بانکی", "داشتن حساب جاری مورد تأیید بانک مرکزی"],
                ["۶", "سوابق قضایی و تجاری", "نداشتن سوءپیشینهٔ مؤثر و ورشکستگی به تقصیر یا تقلب"],
                ["۷", "وضعیت مالیاتی", "پرداخت یا تعیین تکلیف بدهی مالیاتی"],
                ["۸", "آزمون", "ارائهٔ گواهی موفقیت در آزمون توجیهی بازرگانی"],
                ["۹", "وضعیت گمرکی", "نداشتن بدهی قطعی گمرکی"],
                ["۱۰", "کد اقتصادی", "داشتن کد اقتصادی"],
              ].map(([number, subject, condition]) => (
                <tr key={number} className="even:bg-slate-50 hover:bg-blue-50/60 transition-colors">
                  <td className="px-5 py-4 font-semibold text-[#000080]">{number}</td>
                  <td className="px-5 py-4 font-semibold text-slate-700">{subject}</td>
                  <td className="px-5 py-4 text-slate-600">{condition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2 */}
      <section className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#000080] text-white font-bold">۲</span>
          <h2 className="text-2xl font-bold text-[#000080]">
            مدارک لازم
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full min-w-[650px] text-sm text-right">
            <thead className="bg-[#000080] text-white">
              <tr>
                <th className="px-5 py-4 font-bold w-20">ردیف</th>
                <th className="px-5 py-4 font-bold">دسته</th>
                <th className="px-5 py-4 font-bold">مدرک</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["۱", "ثبتی", "آگهی ثبت شرکت و آخرین تغییرات روزنامهٔ رسمی"],
                ["۲", "ثبتی", "اساسنامهٔ شرکت"],
                ["۳", "آموزشی", "گواهینامهٔ دورهٔ آموزش کارت بازرگانی"],
                ["۴", "صنفی", "تأییدیهٔ اتاق بازرگانی یا اتاق تعاون"],
                ["۵", "مالیاتی", "مفاصاحساب مالیاتی مادهٔ ۱۸۶"],
                ["۶", "تحصیلی", "مدرک تحصیلی"],
                ["۷", "بانکی", "معرفی حساب جاری و گواهی عدم چک برگشتی"],
                ["۸", "قضایی", "گواهی عدم سوءپیشینهٔ مؤثر"],
                ["۹", "گمرکی", "گواهی عدم بدهی گمرکی"],
                ["۱۰", "دفاتر تجاری", "اظهارنامه و گواهی پلمپ دفاتر تجاری"],
                ["۱۱", "محل فعالیت", "سند مالکیت یا اجاره‌نامهٔ دارای کد رهگیری"],
              ].map(([number, category, document]) => (
                <tr key={number} className="even:bg-slate-50 hover:bg-blue-50/60 transition-colors">
                  <td className="px-5 py-4 font-semibold text-[#000080]">{number}</td>
                  <td className="px-5 py-4 font-semibold text-slate-700">{category}</td>
                  <td className="px-5 py-4 text-slate-600">{document}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3 */}
      <section className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#000080] text-white font-bold">۳</span>
          <h2 className="text-2xl font-bold text-[#000080]">
            استعلام‌های بین‌دستگاهی
          </h2>
        </div>

        <p className="text-slate-600 leading-8 mb-7">
          استعلام‌های زیر از دستگاه‌های دولتی و با محوریت درگاه ملی مجوزهای
          کشور صورت می‌گیرد. بیشتر این استعلام‌ها به‌صورت برخط انجام می‌شوند.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "هویت و نشانی",
              description: "احراز هویت ایرانی یا اتباع خارجی، شاهکار، و نشانی و کد پستی",
            },
            {
              title: "وضعیت شغلی و تحصیلی",
              description: "وضعیت کارمندی و اصالت مدرک تحصیلی",
            },
            {
              title: "وضعیت مالی و بانکی",
              description: "بدهی مالیاتی مادهٔ ۱۸۶، چک برگشتی و بدهی غیرجاری، و اصالت حساب بانکی",
            },
            {
              title: "وضعیت قضایی و گمرکی",
              description: "عدم سوءپیشینهٔ مؤثر و عدم بدهی گمرکی",
            },
            {
              title: "اسناد ملکی و حقوقی",
              description: "اصالت سند مالکیت یا اجاره‌نامه، و شناسهٔ ملی و اساسنامهٔ اشخاص حقوقی",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-[#D4AF37]/60 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 text-[#000080] font-bold">
                  {index + 1}
                </span>
                <h3 className="font-bold text-[#000080]">{item.title}</h3>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4 */}
      <section className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#000080] text-white font-bold">۴</span>
          <h2 className="text-2xl font-bold text-[#000080]">
            زمان صدور و مدت اعتبار
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="rounded-2xl border border-slate-200 bg-blue-50/50 p-6 text-center">
            <p className="text-sm text-slate-500 mb-3">زمان لازم برای صدور</p>
            <p className="text-3xl font-extrabold text-[#000080]">۱۵</p>
            <p className="text-sm font-semibold text-slate-600 mt-2">روز کاری</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-blue-50/50 p-6 text-center">
            <p className="text-sm text-slate-500 mb-3">اعتبار کارت</p>
            <p className="text-3xl font-extrabold text-[#000080]">۱</p>
            <p className="text-sm font-semibold text-slate-600 mt-2">سال</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/50 bg-amber-50/50 p-6 text-center">
            <p className="text-sm text-slate-500 mb-3">اعتبار ویژه</p>
            <p className="text-3xl font-extrabold text-[#000080]">تا ۵</p>
            <p className="text-sm font-semibold text-slate-600 mt-2">سال</p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
          <p className="text-sm leading-7 text-slate-600">
            اعتبار تا ۵ سال برای واحدهای تولیدی دارای پروانهٔ بهره‌برداری و
            صادرکنندگان ممتاز و نمونهٔ ملی در نظر گرفته شده است.
          </p>
        </div>
      </section>

      {/* Section 5 - CTA */}
      <section className="rounded-3xl bg-[#000080] p-7 sm:p-10 text-white relative overflow-hidden">
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full border-[25px] border-white/5" />
        <div className="absolute -bottom-20 right-1/3 w-56 h-56 rounded-full bg-white/5" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#D4AF37] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            راهنمای دریافت کارت بازرگانی
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            ثبت درخواست راهنمایی
          </h2>

          <p className="text-blue-100 leading-8 mb-6">
            متقاضیانی که شرایط و مدارک یادشده را دارند و مایل به دریافت کارت
            بازرگانی هستند، می‌توانند در بخش نظرات صفحهٔ آکادمی صادرات واژهٔ
            «کارت» را درج کنند.
          </p>

          <div className="inline-flex items-center gap-3 rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-[#000080]">
            <span>درج واژهٔ «کارت» در بخش نظرات</span>
            <span className="text-xl">←</span>
          </div>
        </div>
      </section>

    </div>
  </section>
</>
          <BookPromo />
        {/* CONTACT */}

        <section id="contact" className="scroll-mt-24">
          <div className="relative bg-[#000080] rounded-[2rem] p-8 md:p-12 overflow-hidden">
            <div className="absolute -top-32 -left-20 w-96 h-96 bg-[#D4AF37]/10 blur-[100px] rounded-full" />

            <div className="relative">
              <div className="text-center mb-12">
                <span className="text-xs font-bold tracking-widest text-[#D4AF37]">
                  CONTACT OUR TEAM
                </span>

                <h2 className="text-2xl md:text-4xl font-black text-white mt-5 mb-5">
                  برای همکاری و دریافت مشاوره با ما در ارتباط باشید
                </h2>

                <p className="max-w-3xl mx-auto text-sm md:text-base text-slate-300 leading-9">
                  برای دریافت اطلاعات درباره خدمات آموزشی،
                  تحصیلی، اقامتی، بازرگانی و فرصت‌های همکاری
                  تجاری، درخواست خود را با کارشناسان مجموعه
                  در میان بگذارید.
                </p>
              </div>

        <div className="grid gap-5 md:grid-cols-5">
  {/* دفتر عمان */}
  <div className="rounded-2xl border border-white/10 bg-white p-6">
    <MapPinIcon className="mb-4 h-8 w-8 text-[#D4AF37]" />
    <h3 className="mb-3 font-bold text-[#000080]">دفتر عمان</h3>
    <p className="text-sm leading-8 text-[#000080]">
      {company.address}
    </p>
  </div>

  {/* ایمیل */}
  <div className="rounded-2xl border border-white/10 bg-white p-6">
    <EnvelopeIcon className="mb-4 h-8 w-8 text-[#D4AF37]" />
    <h3 className="mb-3 font-bold text-[#000080]">ایمیل</h3>
    <a
      href={`mailto:${company.email}`}
      className="break-all text-sm text-[#000080] transition-colors hover:text-[#D4AF37]"
    >
      {company.email}
    </a>
  </div>

  {/* شماره تماس */}
  <div className="rounded-2xl border border-white/10 bg-white p-6">
    <PhoneIcon className="mb-4 h-8 w-8 text-[#D4AF37]" />
    <h3 className="mb-3 font-bold text-[#000080]">شماره تماس</h3>
    <a
      href="tel:+96891424686"
      dir="ltr"
      className="inline-block text-sm text-[#000080] transition-colors hover:text-[#D4AF37]"
    >
      +968 91424686
    </a>
        <a
      href="tel:+96895330139"
      dir="ltr"
      className="inline-block text-sm text-[#000080] transition-colors hover:text-[#D4AF37]"
    >
      +968 95330139
    </a>
  </div>

  {/* واتساپ */}
  <div className="rounded-2xl border border-white/10 bg-white p-6">
    <ChatBubbleLeftRightIcon className="mb-4 h-8 w-8 text-[#D4AF37]" />
    <h3 className="mb-3 font-bold text-[#000080]">واتساپ</h3>
    <a
      href="https://wa.me/96895330139"
      target="_blank"
      rel="noopener noreferrer"
      dir="ltr"
      className="inline-block text-sm text-[#000080] transition-colors hover:text-[#D4AF37]"
    >
      +968 95330139
    </a>
  </div>

  {/* اینستاگرام */}
  <div className="rounded-2xl border border-white/10 bg-white p-6">
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.8"
  className="mb-4 h-8 w-8 text-[#D4AF37]"
>
  <rect x="3" y="3" width="18" height="18" rx="5" />
  <circle cx="12" cy="12" r="4" />
  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
</svg>
    <h3 className="mb-3 font-bold text-[#000080]">اینستاگرام</h3>
    <a
      href="https://www.instagram.com/Dt.oman/"
      target="_blank"
      rel="noopener noreferrer"
      dir="ltr"
      className="inline-block text-sm text-[#000080] transition-colors hover:text-[#D4AF37]"
    >
      @Dt.oman
    </a>
  </div>
</div>

<div className="mt-10 text-center">
  <a
    href={`mailto:${company.email}`}
    className="inline-flex items-center gap-3 rounded-xl bg-[#D4AF37] px-9 py-4 font-extrabold text-[#000080] transition-all hover:bg-white"
  >
    ارسال درخواست همکاری
    <ArrowTopRightOnSquareIcon className="h-5 w-5" />
  </a>
</div>
</div>
          </div>
        </section>

        {/* DISCLAIMER */}

        <div className="mt-12 border-t border-slate-200 pt-7">
          <p className="text-[11px] md:text-xs text-slate-500 leading-8 text-justify">
            توضیح خدمات: خدمات معرفی‌شده در این صفحه با توجه به
            نوع درخواست، شرایط متقاضی، مقررات کشور مقصد و امکان
            همکاری با تأمین‌کنندگان یا ارائه‌دهندگان خدمات انجام
            می‌شوند. ثبت شرکت، اخذ اقامت، پذیرش تحصیلی و خرید ملک
            منوط به احراز شرایط قانونی و تأیید مراجع ذی‌صلاح است.
            معرفی کالاها و برندها به‌منزله اعلام نمایندگی انحصاری
            یا تضمین موجودی و قیمت نیست و شرایط هر سفارش باید
            به‌صورت جداگانه بررسی شود. معاملات بازارهای مالی
            از جمله CFD و فارکس دارای ریسک بوده و ممکن است
            منجر به از دست رفتن سرمایه شوند. مطالب این صفحه
            جنبه معرفی خدمات دارند و توصیه حقوقی، مهاجرتی،
            سرمایه‌گذاری یا تضمین نتیجه محسوب نمی‌شوند.
          </p>
        </div>

        {/* <PhotoGallery /> */}
      </div>
    </main>
  );
}
