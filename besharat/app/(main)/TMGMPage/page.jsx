"use client";

import {
  ShieldCheckIcon,
  BuildingLibraryIcon,
  BanknotesIcon,
  ChartBarIcon,
  ComputerDesktopIcon,
  BoltIcon,
  TrophyIcon,
  AcademicCapIcon,
  UserGroupIcon,
  CheckBadgeIcon,
  GlobeAltIcon,
  ArrowTopRightOnSquareIcon,
  SignalIcon,
  NewspaperIcon,
  CalendarDaysIcon,
  CpuChipIcon,
  ArrowsRightLeftIcon,
  DevicePhoneMobileIcon,
  PresentationChartLineIcon,
  ClockIcon,
  CurrencyDollarIcon,
  SparklesIcon,
  LockClosedIcon,
  ChartPieIcon,
  PlayCircleIcon,
  ArrowTrendingUpIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const officialLinks = {
  home: "https://www.tmgm.com/en",
  accounts: "https://www.tmgm.com/en/trading/account-types",
  regulation: "https://www.tmgm.com/en/about/regulatory-supervision",
  tradingCentral: "https://www.tmgm.com/eng/platform/trading-central",
  acuity: "https://www.tmgm.com/en/platform/acuity",
  copyTrading: "https://www.tmgm.com/en-eu/platform/copy-trading",
  webinars: "https://www.tmgm.com/en/academy/webinars",
  mt4: "https://www.tmgm.com/en/platform/metatrader-4",
  mt5: "https://www.tmgm.com/eng/platform/metatrader-5",
  cent: "https://www.tmgm.com/en/trading/cent-account",
};

const licenses = [
  {
    name: "ASIC",
    country: "استرالیا",
    number: "436416",
    description:
      "Australian Securities and Investments Commission",
  },
  {
    name: "VFSC",
    country: "وانواتو",
    number: "40356",
    description: "Vanuatu Financial Services Commission",
  },
  {
    name: "FSA",
    country: "سیشل",
    number: "SD224",
    description: "Financial Services Authority",
  },
  {
    name: "FSC",
    country: "موریس",
    number: "GB22201012",
    description: "Financial Services Commission",
  },
];

const accounts = [
  {
    name: "EDGE",
    subtitle: "مناسب معامله‌گران فعال و حرفه‌ای",
    spread: "از ۰٫۰ پیپ",
    commission: "۷ دلار",
    commissionNote: "برای هر لات رفت‌وبرگشت در فارکس",
    features: [
      "اسپرد شناور از ۰٫۰ پیپ",
      "کمیسیون معاملاتی",
      "پشتیبانی از MT4 و MT5",
      "امکان استفاده از اکسپرت‌ها",
      "امکان استفاده از حساب اسلامی",
      "مناسب استراتژی‌های کوتاه‌مدت",
    ],
    featured: true,
  },
  {
    name: "CLASSIC",
    subtitle: "مناسب معامله‌گران تازه‌کار و عمومی",
    spread: "از ۱٫۰ پیپ",
    commission: "بدون کمیسیون",
    commissionNote: "در معاملات معمول حساب Classic",
    features: [
      "اسپرد شناور از ۱٫۰ پیپ",
      "بدون کمیسیون معاملاتی",
      "پشتیبانی از MT4 و MT5",
      "امکان استفاده از اکسپرت‌ها",
      "امکان استفاده از حساب اسلامی",
      "ساختار قیمت‌گذاری ساده‌تر",
    ],
    featured: false,
  },
];

const markets = [
  {
    icon: CurrencyDollarIcon,
    title: "فارکس",
    english: "Forex",
    description:
      "دسترسی به جفت‌ارزهای اصلی، فرعی و منتخب بازار ارز جهانی با امکان استفاده از استراتژی‌های مختلف معاملاتی.",
  },
  {
    icon: SparklesIcon,
    title: "فلزات گران‌بها",
    english: "Precious Metals",
    description:
      "معامله ابزارهایی مانند طلا و نقره در قالب قراردادهای CFD و بهره‌گیری از نوسانات بازار فلزات.",
  },
  {
    icon: ChartBarIcon,
    title: "شاخص‌های بازار",
    english: "Indices",
    description:
      "امکان معامله شاخص‌های مهم بازارهای مالی بین‌المللی و تحلیل روند کلی بازارهای سهام.",
  },
  {
    icon: BoltIcon,
    title: "انرژی و نفت",
    english: "Energy",
    description:
      "دسترسی به ابزارهای معاملاتی مرتبط با نفت و بازار انرژی در قالب قراردادهای مشتقه.",
  },
  {
    icon: GlobeAltIcon,
    title: "ارزهای دیجیتال",
    english: "Cryptocurrencies",
    description:
      "معامله CFD برخی رمزارزهای منتخب بدون نیاز به نگهداری مستقیم دارایی دیجیتال.",
  },
  {
    icon: BuildingLibraryIcon,
    title: "سهام شرکت‌ها",
    english: "Shares",
    description:
      "دسترسی به ابزارهای مشتقه مرتبط با سهام شرکت‌های بین‌المللی و بهره‌گیری از تغییرات قیمت آن‌ها.",
  },
];

const platforms = [
  {
    title: "MetaTrader 4",
    subtitle: "محیط معاملاتی شناخته‌شده",
    description:
      "پلتفرمی محبوب برای تحلیل تکنیکال، مدیریت سفارش‌ها، استفاده از اندیکاتورها و اجرای معاملات خودکار با Expert Advisors.",
    icon: ChartBarIcon,
    link: officialLinks.mt4,
  },
  {
    title: "MetaTrader 5",
    subtitle: "ابزارهای تحلیلی پیشرفته‌تر",
    description:
      "نسخه پیشرفته‌تر متاتریدر با ابزارهای نموداری گسترده، مدیریت سفارش‌های متنوع، تقویم معاملاتی و امکانات تحلیل چندبازاری.",
    icon: PresentationChartLineIcon,
    link: officialLinks.mt5,
  },
  {
    title: "TMGM App",
    subtitle: "مدیریت معاملات در موبایل",
    description:
      "دسترسی به حساب و خدمات معاملاتی از طریق اپلیکیشن اختصاصی TMGM و مدیریت فعالیت‌ها در دستگاه‌های همراه.",
    icon: DevicePhoneMobileIcon,
  },
];

const tradingTools = [
  {
    title: "Trading Central",
    subtitle: "سیگنال‌ها و ایده‌های معاملاتی",
    icon: SignalIcon,
    description:
      "دسترسی به تحلیل‌های تکنیکال، ایده‌های معاملاتی و ستاپ‌های مبتنی بر استراتژی‌های بررسی‌شده، همراه با اخبار بازار، تحلیل احساسات معامله‌گران و شناسایی روندهای پرطرفدار.",
    features: [
      "Technical Signals",
      "Featured Ideas",
      "Market News",
      "Market Sentiment",
    ],
    link: officialLinks.tradingCentral,
  },
  {
    title: "Acuity",
    subtitle: "تحلیل داده‌محور بازار",
    icon: CpuChipIcon,
    description:
      "مجموعه‌ای از ابزارهای تحلیلی و اطلاعاتی برای بررسی بازار، اخبار، رویدادهای اقتصادی و شناسایی فرصت‌های معاملاتی.",
    features: [
      "AnalysisIQ",
      "NewsIQ",
      "Economic Calendar",
      "Research Terminal",
    ],
    link: officialLinks.acuity,
  },
  {
    title: "Copy Trading",
    subtitle: "کپی‌کردن معاملات دیگران",
    icon: ArrowsRightLeftIcon,
    description:
      "امکان دنبال‌کردن استراتژی ارائه‌دهندگان منتخب و کپی‌شدن معاملات آن‌ها در حساب دنبال‌کننده، مطابق تنظیمات و میزان تخصیص سرمایه.",
    features: [
      "Strategy Providers",
      "Followers",
      "Real-time Copying",
      "Account Control",
    ],
    link: officialLinks.copyTrading,
  },
  {
    title: "ForexVPS",
    subtitle: "زیرساخت اجرای معاملات خودکار",
    icon: ComputerDesktopIcon,
    description:
      "امکان استفاده از سرور مجازی برای اجرای مداوم Expert Advisors و ربات‌های معاملاتی، بدون وابستگی دائمی به روشن‌بودن رایانه شخصی.",
    features: [
      "VPS Hosting",
      "Automated Trading",
      "Expert Advisors",
      "24/7 Operation",
    ],
  },
];

const advantages = [
  {
    icon: BoltIcon,
    title: "شرایط معاملاتی رقابتی",
    description:
      "ارائه حساب‌هایی با ساختار قیمت‌گذاری متفاوت، اسپرد شناور و امکان انتخاب مدل مناسب با سبک و حجم معاملات.",
  },
  {
    icon: GlobeAltIcon,
    title: "دسترسی به بازارهای جهانی",
    description:
      "دسترسی به مجموعه‌ای از ابزارهای معاملاتی در بازار فارکس، فلزات، شاخص‌ها، انرژی، سهام و رمزارزها.",
  },
  {
    icon: SignalIcon,
    title: "ابزارهای تحلیل و سیگنال",
    description:
      "بهره‌گیری از سرویس‌هایی مانند Trading Central و Acuity برای دریافت ایده‌های معاملاتی، تحلیل بازار و اطلاعات اقتصادی.",
  },
  {
    icon: ShieldCheckIcon,
    title: "ساختار نظارتی چندگانه",
    description:
      "فعالیت گروه TMGM از طریق شخصیت‌های حقوقی دارای مجوزهای نظارتی در حوزه‌های قضایی مختلف.",
  },
  {
    icon: AcademicCapIcon,
    title: "منابع آموزشی تخصصی",
    description:
      "دسترسی به مقالات، دوره‌های آموزشی، راهنماها و وبینارهای تخصصی از طریق TMGM Academy.",
  },
  {
    icon: ClockIcon,
    title: "دسترسی به پلتفرم‌های معاملاتی",
    description:
      "امکان مدیریت معاملات از طریق نسخه‌های دسکتاپ، موبایل و وب پلتفرم‌های معاملاتی پشتیبانی‌شده.",
  },
];

const academyFeatures = [
  {
    icon: PlayCircleIcon,
    title: "وبینارهای زنده",
    description:
      "جلسات آنلاین آموزشی با حضور متخصصان بازارهای مالی، بررسی روندها، مطالعات موردی و آموزش استراتژی‌های معاملاتی.",
  },
  {
    icon: NewspaperIcon,
    title: "اخبار و تحلیل بازار",
    description:
      "مطالعه اخبار مالی، تحلیل‌های بازار و اطلاعات مرتبط با رویدادهای اثرگذار بر دارایی‌های معاملاتی.",
  },
  {
    icon: AcademicCapIcon,
    title: "مقالات و دوره‌های آموزشی",
    description:
      "منابع آموزشی برای آشنایی با مفاهیم پایه، ابزارهای معاملاتی و روش‌های تحلیل بازارهای مالی.",
  },
];

const securityItems = [
  {
    icon: BuildingLibraryIcon,
    title: "تفکیک وجوه مشتریان",
    description:
      "TMGM اعلام کرده است که وجوه مشتریان مطابق الزامات مجوز مربوطه در حساب‌های جداگانه نزد مؤسسات مالی مجاز نگهداری می‌شوند. در اطلاعات نظارتی این شرکت به National Australia Bank یا NAB نیز اشاره شده است.",
  },
  {
    icon: ShieldCheckIcon,
    title: "بیمه مسئولیت حرفه‌ای",
    description:
      "TMGM از پوشش بیمه مسئولیت حرفه‌ای تا سقف ۱۰ میلیون دلار استرالیا خبر داده است. این پوشش تابع شرایط، استثناها و مفاد بیمه‌نامه است و به معنای تضمین بازگشت سرمایه معاملاتی نیست.",
  },
  {
    icon: LockClosedIcon,
    title: "نظارت و حسابرسی",
    description:
      "TMGM از وجود حسابرسی مستقل خارجی برای بررسی الزامات نظارتی و فرایندهای عملیاتی گروه خبر می‌دهد.",
  },
];

const besharatBenefits = [
  {
    icon: AcademicCapIcon,
    title: "آموزش پیش از ورود به بازار",
    description:
      "آموزش مفاهیم بازارهای مالی، تحلیل تکنیکال، مدیریت سرمایه، مدیریت ریسک و روان‌شناسی معامله‌گری پیش از ورود به معاملات واقعی.",
  },
  {
    icon: UserGroupIcon,
    title: "راهنمایی در افتتاح حساب",
    description:
      "همراهی کارشناسان آموزشگاه در آشنایی با مراحل ثبت‌نام، بررسی مدارک، انتخاب نوع حساب و پیگیری فرایند افتتاح حساب.",
  },
  {
    icon: PresentationChartLineIcon,
    title: "آشنایی با ابزارهای TMGM",
    description:
      "راهنمایی برای استفاده از پلتفرم‌های معاملاتی، ابزارهای تحلیلی، تقویم اقتصادی، سرویس‌های سیگنال و قابلیت‌های کپی‌ترید.",
  },
  {
    icon: ShieldCheckIcon,
    title: "پشتیبانی آموزشی",
    description:
      "ارائه راهنمایی آموزشی و پاسخ‌گویی به پرسش‌های کاربران در مسیر یادگیری و آشنایی با محیط معاملاتی.",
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
        className={`text-center text-2xl md:text-4xl font-black leading-relaxed ${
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

function InfoCard({ icon: Icon, title, description, dark = false }) {
  return (
    <div
      className={`group rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
        dark
          ? "bg-white/[0.06] border-white/10 hover:bg-white/[0.1]"
          : "bg-white border-slate-200 hover:border-[#D4AF37]/60 hover:shadow-xl"
      }`}
    >
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
          dark ? "bg-[#D4AF37]/15" : "bg-[#000080]/5"
        }`}
      >
        <Icon className="w-7 h-7 text-[#D4AF37]" />
      </div>

      <h3
        className={`font-extrabold text-lg mb-3 ${
          dark ? "text-white" : "text-[#000080]"
        }`}
      >
        {title}
      </h3>

      <p
        className={`text-sm leading-8 text-justify ${
          dark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

function ExternalLink({ href, children, light = false }) {
  if (!href) return null;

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

export default function TMGMPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F6F7FA] text-slate-800 overflow-hidden"
    >
      {/* Hero */}

      <section className="relative bg-[#000080] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute -top-32 -left-20 w-[500px] h-[500px] rounded-full border border-white" />
          <div className="absolute -top-20 -left-8 w-[400px] h-[400px] rounded-full border border-white" />
          <div className="absolute -bottom-64 -right-20 w-[550px] h-[550px] rounded-full border border-white" />
        </div>

        <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-14">
            <div>
              <div className="inline-flex items-center gap-3 border border-[#D4AF37]/40 bg-white/5 rounded-full px-5 py-2 mb-8">
                <GlobeAltIcon className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-xs md:text-sm font-bold tracking-widest text-[#E6C45A]">
                  GLOBAL CFD BROKER
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black leading-[1.6] mb-7">
                معامله در بازارهای جهانی با
                <span className="block text-[#D4AF37] mt-1 text-center" dir="ltr">
                  TMGM
                </span>
              </h1>

              <p className="max-w-2xl text-slate-300 text-sm md:text-lg leading-9 text-justify">
                TMGM یا Trademax Global Markets یک مجموعه خدمات
                معاملاتی بین‌المللی است که از سال ۲۰۱۳ فعالیت خود را
                آغاز کرده است. این بروکر با ارائه دسترسی به بازارهای
                مختلف از طریق قراردادهای مابه‌التفاوت (CFD)،
                پلتفرم‌های MetaTrader، ابزارهای تحلیل بازار و
                راهکارهای معاملاتی متنوع، محیطی یکپارچه برای
                معامله‌گران با سبک‌های مختلف فراهم می‌کند.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <a
                  href={officialLinks.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#D4AF37] text-[#000080] font-extrabold px-7 py-4 rounded-xl hover:bg-white transition-all"
                >
                  وب‌سایت رسمی TMGM
                  <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                </a>

                <a
                  href="#accounts"
                  className="inline-flex items-center gap-3 border border-white/25 text-white font-bold px-7 py-4 rounded-xl hover:bg-white/10 transition-all"
                >
                  بررسی حساب‌ها
                  <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-[#D4AF37]/10 blur-3xl rounded-full" />

              <div className="relative bg-white/[0.06] border border-white/10 rounded-[2rem] p-7 md:p-9 backdrop-blur-xl">
                <div className="flex justify-between items-center mb-9">
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">
                      GLOBAL TRADING
                    </span>
                    <span className="text-3xl font-black tracking-wider" dir="ltr">
                      TMGM
                    </span>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/15 flex items-center justify-center">
                    <ChartPieIcon className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["2013", "سال آغاز فعالیت"],
                    ["MT4 / MT5", "پلتفرم معاملاتی"],
                    ["0.0 Pips", "اسپرد شروع حساب EDGE"],
                    ["Multi-Asset", "بازارهای معاملاتی"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="bg-white border border-white/10 rounded-2xl p-5"
                    >
                      <strong
                        className="block text-xl md:text-2xl text-[#000080] font-black mb-2"
                        dir="ltr"
                      >
                        {value}
                      </strong>
                      <span className="text-xs text-slate-400">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-white/10 pt-5 flex items-center gap-3">
                  <ShieldCheckIcon className="w-6 h-6 text-[#D4AF37] shrink-0" />
                  <p className="text-xs leading-7 text-slate-300">
                    دارای شخصیت‌های حقوقی تحت نظارت نهادهای مالی
                    مختلف؛ نوع نهاد طرف قرارداد به محل اقامت مشتری
                    و شرایط افتتاح حساب بستگی دارد.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#F6F7FA] to-transparent" />
      </section>

      {/* Featured Services: Live Trading & Signals */}

      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 -mt-7 mb-24">
        <div className="text-center mb-9">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 px-5 py-2 text-xs font-black tracking-wider text-[#927016]">
            <SparklesIcon className="w-4 h-4" />
            خدمات ویژه معاملاتی
          </span>

          <h2 className="mt-5 text-2xl md:text-3xl font-black text-[#000080]">
            دو امکان ویژه برای همراهی در مسیر معامله‌گری
          </h2>

          <p className="mt-3 text-sm md:text-base leading-8 text-slate-500 max-w-2xl mx-auto">
            تجربه‌ای فراتر از دسترسی به بازار؛ با لایو ترید و
            دریافت سیگنال‌ها و ایده‌های معاملاتی.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Live Trading Card */}

          <div className="group relative overflow-hidden rounded-[2rem] bg-[#000080] p-7 md:p-9 shadow-xl shadow-[#000080]/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/15 blur-3xl transition-all duration-500 group-hover:bg-[#D4AF37]/25" />

            <div className="absolute left-7 top-7 opacity-[0.08]">
              <PresentationChartLineIcon className="h-36 w-36 text-white" />
            </div>

            <div className="relative">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/15">
                  <PresentationChartLineIcon className="h-9 w-9 text-[#E6C45A]" />
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-red-300/30 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-200">
                  <span className="h-2 w-2 rounded-full bg-red-400 animate-pulse" />
                  LIVE TRADING
                </span>
              </div>

              <span className="text-xs font-bold tracking-[0.2em] text-[#D4AF37]" dir="ltr">
                REAL-TIME MARKET EXPERIENCE
              </span>

              <h3 className="mt-3 text-2xl md:text-3xl font-black leading-relaxed text-white">
                لایو ترید
              </h3>

              <p className="mt-5 text-sm md:text-base leading-9 text-slate-300 text-justify">
                مشاهده و بررسی زنده بازارهای مالی در کنار تحلیل
                نمودارها و بررسی موقعیت‌های معاملاتی. در لایو ترید،
                فرایند تحلیل و تصمیم‌گیری معاملاتی به‌صورت عملی
                دنبال می‌شود تا مخاطبان با نحوه بررسی بازار،
                شناسایی موقعیت‌ها و مدیریت معاملات آشنا شوند.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  "بررسی زنده نمودارها و روند بازار",
                  "تحلیل موقعیت‌های معاملاتی در لحظه",
                  "آشنایی عملی با فرایند تصمیم‌گیری",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckBadgeIcon className="h-5 w-5 shrink-0 text-[#D4AF37]" />
                    <span className="text-sm text-white/90">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3 text-[#E6C45A]">
                  <PlayCircleIcon className="h-6 w-6" />
                  <span className="text-sm font-bold">
                    یادگیری در بستر شرایط واقعی بازار
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Trading Signals Card */}

          <div className="group relative overflow-hidden rounded-[2rem] border-2 border-[#D4AF37]/50 bg-white p-7 md:p-9 shadow-xl shadow-[#D4AF37]/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl transition-all duration-500 group-hover:bg-[#D4AF37]/20" />

            <div className="absolute left-7 top-7 opacity-[0.06]">
              <SignalIcon className="h-36 w-36 text-[#000080]" />
            </div>

            <div className="relative">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15">
                  <SignalIcon className="h-9 w-9 text-[#B99428]" />
                </div>

                <span className="inline-flex items-center gap-2 rounded-full bg-[#000080]/[0.06] px-4 py-2 text-xs font-bold text-[#000080]">
                  <ArrowTrendingUpIcon className="h-4 w-4 text-[#B99428]" />
                  TRADING SIGNALS
                </span>
              </div>

              <span className="text-xs font-bold tracking-[0.2em] text-[#B99428]" dir="ltr">
                MARKET OPPORTUNITIES
              </span>

              <h3 className="mt-3 text-2xl md:text-3xl font-black leading-relaxed text-[#000080]">
                ارائه سیگنال معاملاتی
              </h3>

              <p className="mt-5 text-sm md:text-base leading-9 text-slate-600 text-justify">
                دسترسی به سیگنال‌ها و ایده‌های معاملاتی با هدف
                شناسایی موقعیت‌های بالقوه در بازارهای مالی.
                سیگنال‌ها می‌توانند به‌عنوان نقطه شروعی برای
                بررسی شرایط بازار، تحلیل نمودار و ارزیابی
                فرصت‌های معاملاتی مورد استفاده قرار گیرند.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  "ارائه ایده‌ها و موقعیت‌های معاملاتی",
                  "بررسی فرصت‌های بازارهای مالی",
                  "کمک به ساختارمند شدن فرایند تحلیل",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckBadgeIcon className="h-5 w-5 shrink-0 text-[#B99428]" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <div className="flex items-center gap-3 text-[#000080]">
                  <MagnifyingGlassIcon className="h-6 w-6 text-[#B99428]" />
                  <span className="text-sm font-bold">
                    ایده‌های معاملاتی برای بررسی و تصمیم‌گیری آگاهانه
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-5 text-center text-xs leading-7 text-slate-400">
          سیگنال‌ها و تحلیل‌های معاملاتی جنبه اطلاع‌رسانی و آموزشی
          دارند و تضمین‌کننده سود یا نتیجه مشخص در معاملات نیستند.
          تصمیم‌گیری نهایی و مدیریت ریسک بر عهده معامله‌گر است.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">

        {/* Introduction */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="ABOUT TMGM"
            title="آشنایی با بروکر TMGM"
            subtitle="ترکیبی از دسترسی به بازارهای بین‌المللی، فناوری معاملاتی و ابزارهای تحلیلی برای معامله‌گران"
          />

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-3xl p-7 md:p-10 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-black text-[#000080] mb-5">
                یک بستر معاملاتی چندبازاری
              </h3>

              <p className="text-sm md:text-base leading-9 text-slate-600 text-justify">
                شرکت Trademax Global Markets با نام تجاری TMGM
                از سال ۲۰۱۳ در حوزه خدمات معاملاتی فعالیت می‌کند.
                این مجموعه امکان معامله ابزارهای مالی مختلف را در
                قالب CFD فراهم کرده و از پلتفرم‌هایی مانند
                MetaTrader 4 و MetaTrader 5 پشتیبانی می‌کند.
                معامله‌گران می‌توانند با توجه به استراتژی، میزان
                سرمایه، سطح تجربه و ساختار هزینه موردنظر خود،
                حساب معاملاتی مناسب را انتخاب کنند.
              </p>

              <p className="text-sm md:text-base leading-9 text-slate-600 text-justify mt-4">
                علاوه بر زیرساخت اجرای معاملات، ابزارهای تحلیلی
                مانند Trading Central و Acuity، امکان کپی‌ترید،
                منابع آموزشی و وبینارهای تخصصی نیز در مجموعه
                خدمات این بروکر قرار دارند.
              </p>
            </div>

            <div className="bg-[#000080] rounded-3xl p-8 text-white flex flex-col justify-between">
              <div>
                <span className="text-xs text-[#D4AF37] font-bold tracking-widest">
                  TRADING ECOSYSTEM
                </span>

                <h3 className="text-2xl font-black leading-relaxed mt-5 mb-4">
                  فراتر از یک حساب معاملاتی
                </h3>

                <p className="text-sm leading-8 text-slate-300">
                  از ابزارهای تحلیل و سیگنال گرفته تا پلتفرم‌های
                  معاملاتی، کپی‌ترید و آموزش بازارهای مالی؛
                  خدمات TMGM بخش‌های مختلف فرایند معامله‌گری
                  را پوشش می‌دهد.
                </p>
              </div>

              <div className="mt-8">
                <ExternalLink href={officialLinks.home} light>
                  معرفی خدمات در سایت رسمی
                </ExternalLink>
              </div>
            </div>
          </div>
        </section>

        {/* Markets */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="GLOBAL MARKETS"
            title="بازارهای قابل معامله در TMGM"
            subtitle="دسترسی به مجموعه‌ای از ابزارهای مالی بین‌المللی در قالب قراردادهای مابه‌التفاوت"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {markets.map((market) => (
              <div
                key={market.english}
                className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-[#D4AF37]/70 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#000080]/5 flex items-center justify-center group-hover:bg-[#D4AF37]/15 transition-colors">
                    <market.icon className="w-7 h-7 text-[#B99428]" />
                  </div>

                  <span
                    className="text-[11px] font-bold text-slate-400 tracking-wider"
                    dir="ltr"
                  >
                    {market.english}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-[#000080] mb-3">
                  {market.title}
                </h3>

                <p className="text-sm text-slate-500 leading-8 text-justify">
                  {market.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Accounts */}

        <section id="accounts" className="mb-24 scroll-mt-24">
          <SectionTitle
            eyebrow="ACCOUNT TYPES"
            title="انواع حساب‌های معاملاتی"
            subtitle="ساختار حساب‌های TMGM برای پاسخ‌گویی به نیازهای متفاوت معامله‌گران طراحی شده است."
          />

          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {accounts.map((account) => (
              <div
                key={account.name}
                className={`relative bg-white rounded-3xl p-7 md:p-9 border-2 transition-all hover:shadow-xl ${
                  account.featured
                    ? "border-[#D4AF37] shadow-lg"
                    : "border-slate-200"
                }`}
              >
                {account.featured && (
                  <span className="absolute top-6 left-6 bg-[#D4AF37]/15 text-[#000080] text-xs font-extrabold px-4 py-2 rounded-full">
                    انتخاب حرفه‌ای
                  </span>
                )}

                <div className="w-14 h-14 bg-[#000080]/5 rounded-2xl flex items-center justify-center mb-6">
                  <ChartBarIcon className="w-8 h-8 text-[#B99428]" />
                </div>

                <h3
                  className="text-3xl font-black text-[#000080]"
                  dir="ltr"
                >
                  {account.name}
                </h3>

                <p className="text-sm text-slate-500 mt-2 mb-8">
                  {account.subtitle}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  <div className="bg-[#F6F7FA] rounded-xl p-4">
                    <span className="text-xs text-slate-500 block mb-2">
                      اسپرد
                    </span>
                    <strong className="text-xl text-[#000080]">
                      {account.spread}
                    </strong>
                  </div>

                  <div className="bg-[#F6F7FA] rounded-xl p-4">
                    <span className="text-xs text-slate-500 block mb-2">
                      کمیسیون
                    </span>
                    <strong className="text-xl text-[#000080]">
                      {account.commission}
                    </strong>
                    <span className="block text-[10px] text-slate-400 mt-1">
                      {account.commissionNote}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {account.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckBadgeIcon className="w-5 h-5 text-[#B99428] shrink-0" />
                      <span className="text-sm text-slate-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto mt-7 bg-[#000080] rounded-2xl p-7 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-[#D4AF37] text-xs font-bold">
                CENT ACCOUNT
              </span>

              <h3 className="text-xl font-extrabold text-white mt-2">
                حساب سنت برای شروع با واحدهای کوچک‌تر
              </h3>

              <p className="text-sm text-slate-300 leading-8 mt-3 max-w-2xl">
                حساب Cent موجودی را بر اساس سنت دلار نمایش می‌دهد
                و برای معامله‌گرانی که قصد دارند با اندازه قرارداد
                کوچک‌تر فعالیت کنند، گزینه‌ای متفاوت محسوب می‌شود.
                شرایط واریز، ابزارهای قابل معامله و پلتفرم آن
                با حساب‌های استاندارد یکسان نیست.
              </p>
            </div>

            <ExternalLink href={officialLinks.cent} light>
              جزئیات حساب Cent
            </ExternalLink>
          </div>

          <div className="max-w-5xl mx-auto mt-6 bg-white border border-slate-200 rounded-2xl p-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
              {[
                ["۱۰۰ دلار", "حداقل واریز حساب‌های اصلی"],
                ["۰٫۰۱ لات", "حداقل حجم معمول معامله"],
                ["تا ۱:۱۰۰۰", "اهرم اعلام‌شده در برخی شرایط"],
                ["Swap Free", "گزینه حساب بدون سواپ"],
              ].map(([value, label]) => (
                <div key={label}>
                  <strong className="block text-xl font-black text-[#000080] mb-2">
                    {value}
                  </strong>
                  <span className="text-xs text-slate-500">{label}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-slate-400 leading-7 mt-6 text-justify">
              شرایط حساب، میزان اهرم، حداقل واریز، کمیسیون و
              ابزارهای قابل معامله با توجه به شخصیت حقوقی طرف
              قرارداد، محل اقامت مشتری و شرایط روز ممکن است
              متفاوت باشد. اطلاعات نهایی باید از مشخصات حساب
              و اسناد رسمی TMGM بررسی شود.
            </p>
          </div>

          <div className="text-center mt-7">
            <ExternalLink href={officialLinks.accounts}>
              مشاهده شرایط رسمی حساب‌ها
            </ExternalLink>
          </div>
        </section>

        {/* Platforms */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="TRADING PLATFORMS"
            title="پلتفرم‌های معاملاتی"
            subtitle="دسترسی به محیط‌های معاملاتی شناخته‌شده برای تحلیل نمودار، مدیریت سفارش‌ها و اجرای معاملات"
          />

          <div className="grid md:grid-cols-3 gap-5">
            {platforms.map((platform) => (
              <div
                key={platform.title}
                className="bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-[#000080]/5 rounded-2xl flex items-center justify-center mb-6">
                  <platform.icon className="w-8 h-8 text-[#B99428]" />
                </div>

                <h3
                  className="text-xl font-black text-[#000080]"
                  dir="ltr"
                >
                  {platform.title}
                </h3>

                <p className="text-xs text-[#B99428] font-bold mt-2">
                  {platform.subtitle}
                </p>

                <p className="text-sm text-slate-500 leading-8 text-justify mt-5">
                  {platform.description}
                </p>

                {platform.link && (
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <ExternalLink href={platform.link}>
                      اطلاعات بیشتر
                    </ExternalLink>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Trading Tools */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="ADVANCED TRADING TOOLS"
            title="ابزارهای تخصصی تحلیل و معامله"
            subtitle="اکوسیستم TMGM تنها به اجرای سفارش محدود نمی‌شود؛ ابزارهای تحلیلی، اطلاعاتی و معاملاتی متنوعی نیز در اختیار کاربران قرار می‌گیرد."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {tradingTools.map((tool, index) => (
              <div
                key={tool.title}
                className="bg-white rounded-3xl border border-slate-200 p-7 md:p-8 hover:border-[#D4AF37]/60 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#000080]/5 flex items-center justify-center shrink-0">
                      <tool.icon className="w-7 h-7 text-[#B99428]" />
                    </div>

                    <div>
                      <h3
                        className="text-xl font-black text-[#000080]"
                        dir="ltr"
                      >
                        {tool.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-2">
                        {tool.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-black text-slate-300">
                    0{index + 1}
                  </span>
                </div>

                <p className="text-sm leading-8 text-slate-600 text-justify">
                  {tool.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {tool.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-[10px] md:text-xs font-semibold bg-[#F6F7FA] text-[#000080] border border-slate-100 rounded-lg px-3 py-2"
                      dir="ltr"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {tool.link && (
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <ExternalLink href={tool.link}>
                      بررسی جزئیات سرویس
                    </ExternalLink>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#000080] rounded-3xl p-7 md:p-10 text-white">
            <div className="grid md:grid-cols-[1fr_auto] items-center gap-8">
              <div>
                <span className="text-[#D4AF37] text-xs font-bold tracking-widest">
                  SIGNALS & MARKET INSIGHTS
                </span>

                <h3 className="text-2xl md:text-3xl font-black mt-4 mb-4">
                  سیگنال، تحلیل و ایده‌های معاملاتی
                </h3>

                <p className="text-sm text-slate-300 leading-9 text-justify max-w-3xl">
                  با استفاده از سرویس‌هایی مانند Trading Central
                  و Acuity، معامله‌گران می‌توانند به تحلیل‌های
                  تکنیکال، ایده‌های معاملاتی، اخبار بازار،
                  داده‌های احساسات بازار و تقویم رویدادهای
                  اقتصادی دسترسی داشته باشند. این ابزارها
                  برای پشتیبانی از فرایند تصمیم‌گیری طراحی
                  شده‌اند و جایگزین تحلیل شخصی یا مدیریت ریسک
                  معامله‌گر نیستند.
                </p>
              </div>

              <div className="w-20 h-20 rounded-3xl bg-[#D4AF37]/15 flex items-center justify-center">
                <SignalIcon className="w-11 h-11 text-[#D4AF37]" />
              </div>
            </div>
          </div>
        </section>

        {/* Education */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="TMGM ACADEMY"
            title="آموزش و وبینارهای تخصصی"
            subtitle="منابع آموزشی و جلسات آنلاین برای ارتقای دانش معامله‌گران در بازارهای مالی"
          />

          <div className="grid md:grid-cols-3 gap-5">
            {academyFeatures.map((item) => (
              <InfoCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-white border border-slate-200 rounded-3xl p-7 md:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-black text-[#000080] mb-3">
                شرکت در وبینارهای TMGM
              </h3>

              <p className="text-sm text-slate-500 leading-8 max-w-2xl">
                TMGM جلسات آنلاین آموزشی با حضور متخصصان برگزار
                می‌کند که موضوعاتی مانند تحلیل بازار، استراتژی‌های
                معاملاتی و مدیریت ریسک را پوشش می‌دهند.
              </p>
            </div>

            <a
              href={officialLinks.webinars}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#000080] text-[#D4AF37] px-6 py-4 rounded-xl font-bold hover:bg-[#D4AF37] hover:text-[#000080] transition-all"
            >
              مشاهده وبینارها
              <ArrowTopRightOnSquareIcon className="w-5 h-5" />
            </a>
          </div>
        </section>

        {/* Execution */}

        <section className="mb-24">
          <div className="relative bg-[#000080] rounded-[2rem] p-8 md:p-12 overflow-hidden">
            <div className="absolute top-0 left-0 w-80 h-80 bg-[#D4AF37]/10 blur-[100px] rounded-full" />

            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#D4AF37]">
                  TRADING TECHNOLOGY
                </span>

                <h2 className="text-2xl md:text-4xl font-black text-white leading-relaxed mt-5 mb-6">
                  فناوری معاملاتی و اجرای سفارش‌ها
                </h2>

                <p className="text-sm md:text-base text-slate-300 leading-9 text-justify">
                  کیفیت زیرساخت معاملاتی، سرعت انتقال سفارش،
                  نقدشوندگی و شرایط قیمت‌گذاری از عوامل مهم
                  در تجربه معامله‌گری هستند. TMGM بر استفاده
                  از فناوری معاملاتی، دسترسی به نقدینگی و
                  اجرای سریع سفارش‌ها تأکید دارد.
                </p>

                <p className="text-sm md:text-base text-slate-300 leading-9 text-justify mt-4">
                  معامله‌گران می‌توانند با استفاده از پلتفرم‌های
                  MT4 و MT5، ابزارهای مدیریت سفارش و امکانات
                  معاملات خودکار، فرایند معاملاتی خود را
                  متناسب با استراتژی‌شان مدیریت کنند.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  [BoltIcon, "اجرای سریع سفارش"],
                  [ChartBarIcon, "قیمت‌گذاری رقابتی"],
                  [GlobeAltIcon, "دسترسی به بازارها"],
                  [CpuChipIcon, "زیرساخت معاملاتی"],
                ].map(([Icon, title]) => (
                  <div
                    key={title}
                    className="bg-white/[0.07] border border-white/10 rounded-2xl p-6 text-center"
                  >
                    <Icon className="w-9 h-9 text-[#D4AF37] mx-auto mb-4" />
                    <span className="text-sm font-bold text-white">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Regulation */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="REGULATORY SUPERVISION"
            title="مجوزها و نظارت‌های مالی"
            subtitle="TMGM اعلام کرده است که فعالیت گروه از طریق شخصیت‌های حقوقی مختلف تحت نظارت نهادهای مالی در حوزه‌های قضایی متفاوت انجام می‌شود."
          />

          <div className="bg-white border border-slate-200 rounded-3xl p-7 md:p-10 mb-7">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-[#D4AF37]/15 rounded-2xl flex items-center justify-center shrink-0">
                <ShieldCheckIcon className="w-8 h-8 text-[#B99428]" />
              </div>

              <div>
                <h3 className="text-xl font-black text-[#000080] mb-3">
                  نظارت بر فعالیت‌های مالی
                </h3>

                <p className="text-sm md:text-base text-slate-600 leading-9 text-justify">
                  نهادهای نظارتی مالی با تعیین الزامات مربوط به
                  فعالیت شرکت‌ها، نگهداری وجوه مشتریان و رعایت
                  مقررات، بر بخش‌هایی از فعالیت مؤسسات مالی
                  نظارت می‌کنند. TMGM در وب‌سایت رسمی خود
                  اطلاعات مربوط به مجوزهای ASIC، VFSC، FSA
                  و FSC را منتشر کرده است.
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {licenses.map((license) => (
              <div
                key={license.name}
                className="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:border-[#D4AF37]/70 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-full bg-[#000080]/5 flex items-center justify-center mx-auto mb-4">
                  <CheckBadgeIcon className="w-8 h-8 text-[#B99428]" />
                </div>

                <h3
                  className="text-2xl font-black text-[#000080]"
                  dir="ltr"
                >
                  {license.name}
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                  {license.country}
                </p>

                <p
                  className="text-[10px] text-slate-400 leading-5 mt-3"
                  dir="ltr"
                >
                  {license.description}
                </p>

                <div className="border-t border-slate-100 mt-5 pt-4">
                  <span className="text-[10px] text-slate-400 block mb-2">
                    شماره مجوز / ثبت اعلام‌شده
                  </span>

                  <strong
                    className="text-sm text-[#000080]"
                    dir="ltr"
                  >
                    {license.number}
                  </strong>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <ExternalLink href={officialLinks.regulation}>
              مشاهده اطلاعات نظارتی در وب‌سایت TMGM
            </ExternalLink>
          </div>
        </section>

        {/* Security */}

        <section className="mb-24">
          <SectionTitle
            eyebrow="CLIENT PROTECTION"
            title="سازوکارهای حفاظت از وجوه مشتریان"
            subtitle="آشنایی با سیاست‌های اعلام‌شده TMGM در زمینه نگهداری وجوه و پوشش‌های مسئولیت حرفه‌ای"
          />

          <div className="grid md:grid-cols-3 gap-5">
            {securityItems.map((item) => (
              <InfoCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </section>

        {/* Besharat */}

        <section className="mb-24">
          <div className="relative bg-[#000080] rounded-[2rem] p-8 md:p-12 overflow-hidden">
            <div className="absolute -top-32 -left-20 w-96 h-96 bg-[#D4AF37]/10 blur-[100px] rounded-full" />

            <div className="relative">
              <div className="text-center mb-12">
                <span className="text-xs font-bold tracking-[0.2em] text-[#D4AF37]">
                  BESHARAT ACADEMY
                </span>

                <h2 className="text-2xl md:text-4xl font-black text-white leading-relaxed mt-5">
                  چرا افتتاح حساب TMGM از طریق بشارت؟
                </h2>

                <p className="max-w-3xl mx-auto text-sm md:text-base text-slate-300 leading-9 mt-5">
                  آموزشگاه بین‌المللی بشارت با هدف ایجاد مسیر
                  آموزشی و پشتیبانی منسجم، در کنار علاقه‌مندان
                  به بازارهای مالی قرار می‌گیرد؛ از مرحله یادگیری
                  مفاهیم اولیه تا آشنایی با ابزارهای معاملاتی
                  و فرایند افتتاح حساب.
                </p>

                <div className="w-20 h-1 bg-[#D4AF37] rounded-full mx-auto mt-6" />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {besharatBenefits.map((item) => (
                  <InfoCard
                    key={item.title}
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                    dark
                  />
                ))}
              </div>

              <div className="mt-10 border-t border-white/10 pt-8 text-center">
                <p className="text-sm text-slate-300 leading-8 mb-6">
                  برای آشنایی با دوره‌های آموزشی، شرایط افتتاح حساب
                  و دریافت راهنمایی از کارشناسان بشارت با ما در ارتباط باشید.
                </p>

                <a
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-[#D4AF37] text-[#000080] font-extrabold px-8 py-4 rounded-xl hover:bg-white transition-all"
                >
                  ارتباط با کارشناسان بشارت
                  <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}

        <section>
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 md:p-14 text-center shadow-sm">
            <div className="w-16 h-16 bg-[#D4AF37]/15 rounded-2xl flex items-center justify-center mx-auto mb-7">
              <AcademicCapIcon className="w-9 h-9 text-[#B99428]" />
            </div>

            <span className="text-xs font-bold tracking-widest text-[#B99428]">
              START YOUR JOURNEY
            </span>

            <h2 className="text-2xl md:text-4xl font-black text-[#000080] mt-4 mb-5">
              پیش از معامله، آگاهانه انتخاب کنید
            </h2>

            <p className="max-w-3xl mx-auto text-sm md:text-base text-slate-500 leading-9 mb-9">
              انتخاب بروکر و حساب معاملاتی باید بر اساس شرایط
              واقعی حساب، هزینه‌ها، قوانین نهاد طرف قرارداد،
              ابزارهای موردنیاز و سطح ریسک‌پذیری انجام شود.
              برای دریافت اطلاعات بیشتر درباره خدمات TMGM
              و راهنمایی آموزشی با آموزشگاه بشارت تماس بگیرید.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#000080] text-[#D4AF37] px-8 py-4 rounded-xl font-bold hover:bg-[#D4AF37] hover:text-[#000080] transition-all"
              >
                مشاوره و ارتباط با بشارت
                <ArrowTopRightOnSquareIcon className="w-5 h-5" />
              </a>

              <a
                href={officialLinks.home}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-300 text-[#000080] px-8 py-4 rounded-xl font-bold hover:border-[#D4AF37] transition-all"
              >
                وب‌سایت رسمی TMGM
                <ArrowTopRightOnSquareIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        {/* Disclaimer */}

        <div className="mt-12 border-t border-slate-200 pt-7">
          <p className="text-[11px] md:text-xs text-slate-500 leading-8 text-justify">
            سلب مسئولیت و هشدار ریسک: معاملات فارکس و قراردادهای
            مابه‌التفاوت (CFD) دارای ریسک بالایی هستند و ممکن است
            منجر به از دست رفتن بخشی یا تمام سرمایه شوند. استفاده
            از اهرم مالی می‌تواند میزان سود و زیان را به‌طور
            قابل‌توجهی افزایش دهد. دسترسی به محصولات، شرایط
            معاملاتی، میزان اهرم، مجوز نظارتی و خدمات ممکن است
            با توجه به کشور محل اقامت مشتری و شخصیت حقوقی طرف
            قرارداد متفاوت باشد. اطلاعات این صفحه صرفاً جهت
            معرفی عمومی خدمات TMGM است و نباید به‌عنوان توصیه
            سرمایه‌گذاری، تضمین سود یا دعوت به انجام معامله
            تلقی شود. سیگنال‌ها و ایده‌های معاملاتی نیز
            تضمین‌کننده نتیجه معاملات نیستند. پیش از افتتاح
            حساب، اسناد حقوقی، شرایط معاملاتی و افشای ریسک
            منتشرشده در وب‌سایت رسمی بروکر را مطالعه کنید.
          </p>
        </div>
      </div>
    </main>
  );
}
