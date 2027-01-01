
export const metadata = {
  title: "حسابداری چیست؟ انواع، اصول، نرم‌افزار و بازار کار",
  description:
    "حسابداری چیست و از کجا شروع کنیم؟ آشنایی با انواع حسابداری، بدهکار و بستانکار، صورت‌های مالی، نرم‌افزارها و بازار کار به زبان ساده.",
  keywords: [
    "حسابداری چیست",
    "آموزش حسابداری",
    "انواع حسابداری",
    "بدهکار و بستانکار",
    "چرخه حسابداری",
    "صورت‌های مالی",
    "نرم‌افزار حسابداری",
    "بازار کار حسابداری",
  ],
};

const accountingTypes = [
  {
    title: "حسابداری مالی",
    description:
      "ثبت رویدادها و تهیه صورت‌های مالی برای استفاده‌کنندگان مختلف مانند مدیران، سرمایه‌گذاران و بانک‌ها.",
  },
  {
    title: "حسابداری مدیریت",
    description:
      "تهیه گزارش و تحلیل اطلاعات مالی برای کمک به تصمیم‌گیری مدیران و برنامه‌ریزی کسب‌وکار.",
  },
  {
    title: "حسابداری صنعتی یا بهای تمام‌شده",
    description:
      "محاسبه هزینه تولید کالا و خدمات و بررسی عوامل مؤثر بر بهای تمام‌شده.",
  },
  {
    title: "حسابداری مالیاتی",
    description:
      "محاسبه، تنظیم و گزارش امور مالیاتی و آماده‌سازی اطلاعات موردنیاز برای انجام تکالیف مالیاتی.",
  },
  {
    title: "حسابداری حقوق و دستمزد",
    description:
      "محاسبه حقوق، مزایا، کسورات، اضافه‌کاری و بیمه کارکنان.",
  },
  {
    title: "حسابداری دولتی",
    description:
      "ثبت و کنترل منابع و مصارف دستگاه‌های عمومی و سازمان‌های دولتی.",
  },
  {
    title: "حسابداری پیمانکاری",
    description:
      "پیگیری درآمد، هزینه‌ها و وضعیت مالی قراردادها و پروژه‌های پیمانکاری.",
  },
];

const debitCreditRows = [
  ["دارایی", "بدهکار"],
  ["هزینه", "بدهکار"],
  ["بدهی", "بستانکار"],
  ["سرمایه", "بستانکار"],
  ["درآمد", "بستانکار"],
];

const accountingCycle = [
  {
    number: "01",
    title: "جمع‌آوری اسناد",
    description:
      "فاکتور، رسید، چک و قرارداد بررسی و اطلاعات مالی موردنیاز استخراج می‌شود.",
  },
  {
    number: "02",
    title: "ثبت سند و دفتر روزنامه",
    description:
      "رویدادهای مالی به ترتیب تاریخ و بر اساس اصول حسابداری ثبت می‌شوند.",
  },
  {
    number: "03",
    title: "انتقال به دفاتر",
    description:
      "اطلاعات ثبت‌شده در دفتر کل و معین طبقه‌بندی و مرتب می‌شوند.",
  },
  {
    number: "04",
    title: "تهیه تراز آزمایشی و اصلاحات",
    description:
      "برابری حساب‌ها کنترل می‌شود و ثبت‌های اصلاحی موردنیاز انجام می‌گیرد.",
  },
  {
    number: "05",
    title: "تهیه صورت‌های مالی و بستن حساب‌ها",
    description:
      "نتیجه فعالیت دوره گزارش می‌شود و حساب‌های موقت بسته می‌شوند.",
  },
];

const financialStatements = [
  [
    "صورت وضعیت مالی (ترازنامه)",
    "کسب‌وکار در یک تاریخ مشخص چه دارد و چقدر بدهکار است؟",
  ],
  [
    "صورت سود و زیان",
    "در یک دوره، سود به دست آمده است یا زیان؟",
  ],
  [
    "صورت جریان‌های نقدی",
    "پول از کجا آمده و کجا خرج شده است؟",
  ],
  [
    "صورت تغییرات حقوق مالکانه",
    "سهم مالکان در طول دوره چه تغییری کرده است؟",
  ],
];

const softwareItems = [
  {
    title: "اکسل (Excel)",
    description:
      "برای محاسبات، گزارش‌سازی، تحلیل داده و کنترل حساب‌ها کاربرد دارد.",
    examples: "Microsoft Excel",
  },
  {
    title: "نرم‌افزارهای بازرگانی و فروشگاهی",
    description:
      "ثبت خرید، فروش، انبار و حساب مشتریان را ساده‌تر می‌کنند.",
    examples: "هلو و محک",
  },
  {
    title: "نرم‌افزارهای مالی شرکتی",
    description:
      "برای مدیریت حسابداری، خزانه‌داری، انبار و حقوق و دستمزد در شرکت‌ها استفاده می‌شوند.",
    examples: "سپیدار",
  },
  {
    title: "سامانه‌های مالیاتی و بیمه",
    description:
      "برای ارسال اطلاعات و انجام تکالیف قانونی مرتبط با مالیات و بیمه به کار می‌روند.",
    examples: "سامانه‌های رسمی مالیاتی و بیمه",
  },
];

const learningSteps = [
  {
    title: "گام اول؛ مفاهیم پایه",
    description:
      "معادله حسابداری، ماهیت حساب‌ها، بدهکار و بستانکار و ثبت اسناد را یاد بگیرید.",
  },
  {
    title: "گام دوم؛ حسابداری مقدماتی و تکمیلی",
    description:
      "با دفاتر، تراز آزمایشی، ثبت‌های اصلاحی و صورت‌های مالی آشنا شوید.",
  },
  {
    title: "گام سوم؛ اکسل و نرم‌افزار مالی",
    description:
      "ثبت‌ها و گزارش‌ها را با داده‌های یک شرکت فرضی در اکسل و نرم‌افزار حسابداری تمرین کنید.",
  },
  {
    title: "گام چهارم؛ مباحث بازار کار",
    description:
      "حقوق و دستمزد، بیمه، مالیات و انبارداری را بیاموزید.",
  },
  {
    title: "گام پنجم؛ تجربه عملی",
    description:
      "با کارآموزی و انجام یک دوره مالی کامل، مهارت‌های خود را در محیط واقعی تقویت کنید.",
  },
];

const jobPositions = [
  "کمک‌حسابدار و حسابدار",
  "صندوق‌دار و مسئول خزانه",
  "حسابدار انبار",
  "کارشناس حقوق و دستمزد",
  "حسابدار صنعتی یا پیمانکاری",
  "کارشناس مالیاتی",
  "رئیس حسابداری و مدیر مالی، پس از کسب تجربه کافی",
];

const accountantSkills = [
  "دقت و نظم",
  "امانت‌داری و رازداری",
  "مهارت تحلیل اعداد",
  "مسئولیت‌پذیری و زمان‌بندی",
  "ارتباط مؤثر با مدیر و همکاران",
  "پیگیری تغییرات قوانین",
];

const commonMistakes = [
  "مخلوط کردن حساب شخصی و حساب کسب‌وکار",
  "ثبت نکردن هزینه‌های کوچک",
  "نگهداری نامرتب اسناد و فاکتورها",
  "به تعویق انداختن ثبت‌ها تا پایان ماه یا سال",
  "تطبیق ندادن حساب‌ها با صورت‌حساب بانک",
  "تهیه نکردن نسخه پشتیبان از اطلاعات",
  "تکیه بر قوانین و نرخ‌های سال‌های گذشته",
];

const faqs = [
  {
    question: "آیا برای یادگیری حسابداری باید ریاضی قوی داشته باشم؟",
    answer:
      "خیر. چهار عمل اصلی، درصد و دقت در محاسبه برای شروع کافی است. درک منطق ثبت‌ها از محاسبات پیچیده مهم‌تر است.",
  },
  {
    question: "آیا بدون مدرک دانشگاهی می‌توان حسابدار شد؟",
    answer:
      "برای برخی موقعیت‌های مقدماتی، مهارت عملی و گواهی دوره می‌تواند کافی باشد. بعضی شرکت‌ها و مسیرهای حرفه‌ای به مدرک دانشگاهی، سابقه یا مجوز مشخص نیاز دارند.",
  },
  {
    question: "یادگیری حسابداری چقدر زمان می‌برد؟",
    answer:
      "به هدف و میزان تمرین شما بستگی دارد. مفاهیم پایه را زودتر می‌آموزید، اما آمادگی برای کار به تمرین مداوم و تجربه عملی نیاز دارد.",
  },
  {
    question: "اول حسابداری یاد بگیرم یا نرم‌افزار؟",
    answer:
      "ابتدا مفاهیم پایه را بیاموزید و سپس آن‌ها را هم‌زمان در نرم‌افزار تمرین کنید.",
  },
  {
    question: "آیا هوش مصنوعی جای حسابدار را می‌گیرد؟",
    answer:
      "بخشی از کارهای تکراری مانند ورود و دسته‌بندی داده‌ها خودکار می‌شود. تحلیل، قضاوت حرفه‌ای، کنترل خطا و مسئولیت گزارش‌ها همچنان به انسان نیاز دارد.",
  },
  {
    question: "آیا صاحبان کسب‌وکار هم باید حسابداری بدانند؟",
    answer:
      "لازم نیست همه جزئیات را بدانند، اما آشنایی با سود و زیان، جریان نقدی و صورت‌های مالی به تصمیم‌گیری بهتر و کنترل کسب‌وکار کمک می‌کند.",
  },
];

function ArticleSection({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mb-16 scroll-mt-28">
      {eyebrow && (
        <span className="mb-3 block text-xs font-bold tracking-widest text-[#B28B2E]">
          {eyebrow}
        </span>
      )}
      <h2 className="mb-6 border-r-4 border-[#D4AF37] pr-4 text-xl font-black leading-9 text-[#000080] md:text-2xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function InfoTable({ headers, rows }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full min-w-[420px] border-collapse text-right text-sm">
        <thead className="bg-[#000080] text-white">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-5 py-4 font-bold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="border-t border-slate-100 px-5 py-4 leading-8 text-slate-600"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NumberCard({ number, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-lg">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-sm font-black text-[#D4AF37]">
          {number}
        </span>
        <h3 className="font-black leading-7 text-[#000080]">{title}</h3>
      </div>
      <p className="text-sm leading-8 text-slate-600">{description}</p>
    </div>
  );
}

export default function AccountingArticle() {
  const toc = [
    ["definition", "حسابداری چیست؟"],
    ["importance", "اهمیت حسابداری"],
    ["accounting-audit", "تفاوت حسابداری و حسابرسی"],
    ["types", "انواع حسابداری"],
    ["basic-concepts", "مفاهیم پایه حسابداری"],
    ["accounting-cycle", "چرخه حسابداری"],
    ["financial-statements", "صورت‌های مالی"],
    ["software", "نرم‌افزارهای حسابداری"],
    ["learning-path", "مسیر یادگیری حسابداری"],
    ["job-market", "بازار کار حسابداری"],
    ["skills", "ویژگی‌های حسابدار موفق"],
    ["mistakes", "اشتباهات رایج"],
    ["faq", "سؤالات متداول"],
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-[#F8F9FC] pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-8 md:px-8">
        {/* HERO */}
        <header className="relative mb-12 overflow-hidden rounded-[2rem] bg-[#000080] px-6 py-12 text-white md:px-12 md:py-16">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border-[35px] border-[#D4AF37]/10" />
          <div className="absolute -bottom-28 right-1/3 h-72 w-72 rounded-full bg-white/[0.03]" />

          <div className="relative z-10 max-w-3xl">
            <span className="mb-5 inline-flex rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#E9C96B]">
              راهنمای جامع حسابداری
            </span>

            <h1 className="mb-6 text-3xl font-black leading-[1.8] md:text-5xl">
              حسابداری چیست؟
              <span className="block text-[#D4AF37]">
                راهنمای کامل از صفر تا بازار کار
              </span>
            </h1>

            <p className="text-sm leading-9 text-slate-200 md:text-base">
              هر کسب‌وکاری، از یک فروشگاه کوچک تا یک شرکت بزرگ، باید بداند
              چقدر درآمد دارد، پولش کجا خرج می‌شود و در پایان سود کرده است
              یا زیان. حسابداری پاسخ این پرسش‌ها را با عدد و مدرک روشن
              می‌کند.
            </p>

            <p className="mt-4 text-sm leading-9 text-slate-300">
              در این مقاله با مفهوم حسابداری، انواع آن، اصول پایه،
              نرم‌افزارها، مسیر یادگیری و بازار کار حسابداری آشنا می‌شوید.
            </p>
          </div>
        </header>

        {/* TABLE OF CONTENTS */}
        <nav className="mb-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-5 text-lg font-black text-[#000080]">
            فهرست مطالب
          </h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {toc.map(([id, title], index) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:bg-[#000080] hover:text-white"
              >
                <span className="font-black text-[#B28B2E]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {title}
              </a>
            ))}
          </div>
        </nav>

        <div className="mx-auto max-w-4xl">
          {/* DEFINITION */}
          <ArticleSection id="definition" title="حسابداری چیست؟">
            <p className="text-justify text-sm leading-9 text-slate-600 md:text-base">
              حسابداری (Accounting) فرایند شناسایی، ثبت، طبقه‌بندی،
              خلاصه‌سازی و گزارش رویدادهای مالی است. خرید کالا، فروش،
              پرداخت حقوق و دریافت وام نمونه‌هایی از این رویدادها هستند.
            </p>
            <div className="mt-6 rounded-2xl border-r-4 border-[#D4AF37] bg-[#000080]/[0.04] p-5">
              <p className="text-sm font-bold leading-8 text-[#000080]">
                نتیجه کار حسابدار، گزارش‌هایی است که به مدیران،
                سرمایه‌گذاران، بانک‌ها و سازمان‌های مرتبط کمک می‌کند
                آگاهانه تصمیم بگیرند.
              </p>
            </div>
          </ArticleSection>

          {/* IMPORTANCE */}
          <ArticleSection
            id="importance"
            title="چرا حسابداری برای کسب‌وکارها مهم است؟"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["شناخت سود و زیان", "مشخص می‌کند کسب‌وکار واقعاً سودآور است یا فقط فروش بالایی دارد."],
                ["کنترل هزینه‌ها", "هزینه‌های غیرضروری را آشکار می‌کند."],
                ["مدیریت نقدینگی", "زمان دریافت‌ها و پرداخت‌ها را قابل پیش‌بینی می‌کند."],
                ["انجام تکالیف قانونی", "اطلاعات لازم برای امور مالیاتی و بیمه را فراهم می‌کند."],
                ["برنامه‌ریزی", "پایه بودجه‌بندی و تصمیم برای رشد کسب‌وکار است."],
              ].map(([title, description], index) => (
                <NumberCard
                  key={title}
                  number={index + 1}
                  title={title}
                  description={description}
                />
              ))}
            </div>
          </ArticleSection>

          {/* ACCOUNTING VS AUDITING */}
          <ArticleSection
            id="accounting-audit"
            title="تفاوت حسابداری و حسابرسی"
          >
            <InfoTable
              headers={["حسابداری", "حسابرسی"]}
              rows={[
                ["ثبت و گزارش رویدادهای مالی", "بررسی و ارزیابی گزارش‌های مالی"],
                ["فعالیتی مستمر در طول سال", "معمولاً در دوره‌های مشخص"],
                ["تهیه صورت‌های مالی", "اظهارنظر درباره صورت‌های مالی"],
                ["توسط حسابدار و واحد مالی", "در حسابرسی مستقل، توسط شخص یا مؤسسه بیرونی"],
              ]}
            />
          </ArticleSection>

          {/* TYPES */}
          <ArticleSection id="types" title="انواع حسابداری">
            <p className="mb-6 text-sm leading-9 text-slate-600">
              حسابداری شاخه‌های مختلفی دارد و هر شاخه برای پاسخ به نیاز
              مشخصی از کسب‌وکارها، سازمان‌ها و مدیران طراحی شده است.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {accountingTypes.map((item, index) => (
                <NumberCard
                  key={item.title}
                  number={index + 1}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </ArticleSection>

          {/* BASIC CONCEPTS */}
          <ArticleSection
            id="basic-concepts"
            title="مفاهیم پایه حسابداری به زبان ساده"
          >
            <h3 className="mb-4 text-lg font-black text-[#000080]">
              معادله اصلی حسابداری
            </h3>
            <p className="mb-5 text-sm leading-9 text-slate-600">
              پایه حسابداری یک رابطه ساده است:
            </p>

            <div className="rounded-3xl bg-[#000080] px-5 py-8 text-center text-white">
              <span className="mb-3 block text-xs font-bold tracking-widest text-[#D4AF37]">
                ACCOUNTING EQUATION
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xl font-black md:text-3xl">
                <span>دارایی</span>
                <span className="text-[#D4AF37]">=</span>
                <span>بدهی</span>
                <span className="text-[#D4AF37]">+</span>
                <span>سرمایه</span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
              <h4 className="mb-3 font-black text-[#000080]">
                یک مثال ساده
              </h4>
              <p className="text-sm leading-9 text-slate-600">
                فردی با ۵۰۰ میلیون تومان سرمایه و ۲۰۰ میلیون تومان وام،
                فروشگاهی راه می‌اندازد. دارایی کسب‌وکار ۷۰۰ میلیون تومان
                است؛ یعنی ۲۰۰ میلیون بدهی به‌علاوه ۵۰۰ میلیون سرمایه.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-slate-50 p-3">
                  <span className="block text-xs text-slate-500">دارایی</span>
                  <strong className="mt-2 block text-sm text-[#000080]">۷۰۰ میلیون</strong>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <span className="block text-xs text-slate-500">بدهی</span>
                  <strong className="mt-2 block text-sm text-[#000080]">۲۰۰ میلیون</strong>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <span className="block text-xs text-slate-500">سرمایه</span>
                  <strong className="mt-2 block text-sm text-[#000080]">۵۰۰ میلیون</strong>
                </div>
              </div>
            </div>

            <h3 className="mb-4 mt-10 text-lg font-black text-[#000080]">
              بدهکار و بستانکار یعنی چه؟
            </h3>
            <p className="text-sm leading-9 text-slate-600">
              در حسابداری دوطرفه، هر رویداد دست‌کم در دو حساب ثبت می‌شود
              و جمع بدهکار و بستانکار همیشه برابر است. جدول زیر نشان
              می‌دهد افزایش هر حساب در کدام طرف ثبت می‌شود:
            </p>

            <InfoTable
              headers={["نوع حساب", "افزایش در طرف"]}
              rows={debitCreditRows}
            />

            <div className="rounded-2xl border-r-4 border-[#D4AF37] bg-white p-5">
              <h4 className="mb-3 font-black text-[#000080]">
                مثال خرید تجهیزات
              </h4>
              <p className="text-sm leading-9 text-slate-600">
                اگر فروشگاه ۵۰ میلیون تومان تجهیزات را نقدی بخرد، حساب
                تجهیزات ۵۰ میلیون بدهکار و حساب بانک ۵۰ میلیون بستانکار
                می‌شود. جمع دارایی‌ها تغییر نمی‌کند؛ فقط شکل دارایی عوض
                شده است.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl bg-emerald-50 p-4">
                  <span className="block text-xs text-emerald-700">بدهکار</span>
                  <strong className="mt-2 block text-sm text-emerald-800">
                    تجهیزات: ۵۰ میلیون
                  </strong>
                </div>
                <div className="rounded-xl bg-amber-50 p-4">
                  <span className="block text-xs text-amber-700">بستانکار</span>
                  <strong className="mt-2 block text-sm text-amber-800">
                    بانک: ۵۰ میلیون
                  </strong>
                </div>
              </div>
            </div>
          </ArticleSection>

          {/* ACCOUNTING CYCLE */}
          <ArticleSection
            id="accounting-cycle"
            title="چرخه حسابداری چگونه انجام می‌شود؟"
          >
            <div className="space-y-4">
              {accountingCycle.map((step) => (
                <div
                  key={step.number}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-sm font-black text-[#D4AF37]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="mb-2 font-black text-[#000080]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-8 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-9 text-slate-600">
              امروزه نرم‌افزارها بخش زیادی از انتقال و محاسبه را خودکار
              انجام می‌دهند، اما تشخیص ثبت درست همچنان به دانش حسابدار
              وابسته است.
            </p>
          </ArticleSection>

          {/* FINANCIAL STATEMENTS */}
          <ArticleSection
            id="financial-statements"
            title="صورت‌های مالی اصلی"
          >
            <InfoTable
              headers={["صورت مالی", "به چه پرسشی پاسخ می‌دهد؟"]}
              rows={financialStatements}
            />

            <div className="mt-6 rounded-2xl border-r-4 border-[#D4AF37] bg-[#000080]/[0.04] p-5">
              <h3 className="mb-2 font-black text-[#000080]">
                نکته مهم: سود با پول نقد یکی نیست.
              </h3>
              <p className="text-sm leading-9 text-slate-600">
                ممکن است شرکتی به‌صورت نسیه بفروشد و سود داشته باشد، اما
                برای پرداخت حقوق کارکنان نقدینگی کافی نداشته باشد.
              </p>
            </div>
          </ArticleSection>

          {/* SOFTWARE */}
          <ArticleSection
            id="software"
            title="نرم‌افزارهای کاربردی حسابداری"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {softwareItems.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#000080] text-sm font-black text-[#D4AF37]">
                      {index + 1}
                    </span>
                    <h3 className="font-black leading-7 text-[#000080]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-8 text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-7 text-slate-500">
                    نمونه ابزارها:{" "}
                    <strong className="text-[#000080]">{item.examples}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border-r-4 border-[#D4AF37] bg-white p-5">
              <p className="text-sm leading-9 text-slate-600">
                پیش از یادگیری نرم‌افزار، اصول ثبت حسابداری را بیاموزید.
                کسی که مفاهیم را بداند، راحت‌تر با نرم‌افزارهای مختلف کار
                می‌کند.
              </p>
            </div>
          </ArticleSection>

          {/* LEARNING PATH */}
          <ArticleSection
            id="learning-path"
            title="آموزش حسابداری را از کجا شروع کنیم؟"
          >
            <div className="space-y-4">
              {learningSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-lg font-black text-[#D4AF37]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-2 font-black text-[#000080]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-8 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ArticleSection>

          {/* JOB MARKET */}
          <ArticleSection id="job-market" title="بازار کار حسابداری">
            <p className="mb-6 text-sm leading-9 text-slate-600">
              بیشتر کسب‌وکارها به ثبت و کنترل امور مالی نیاز دارند؛ به
              همین دلیل حسابداری در صنایع گوناگون کاربرد دارد. برخی از
              موقعیت‌های شغلی عبارت‌اند از:
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {jobPositions.map((job) => (
                <div
                  key={job}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600"
                >
                  <span className="text-[#B28B2E]">◆</span>
                  {job}
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-9 text-slate-600">
              میزان درآمد به تجربه، شهر، نوع شرکت و تسلط بر مالیات،
              بیمه، اکسل و نرم‌افزارهای مالی بستگی دارد. گذراندن دوره
              به‌تنهایی استخدام را تضمین نمی‌کند، اما همراه با تمرین و
              کارآموزی شما را برای ورود به کار آماده‌تر می‌کند.
            </p>
          </ArticleSection>

          {/* SKILLS */}
          <ArticleSection
            id="skills"
            title="ویژگی‌های یک حسابدار موفق"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {accountantSkills.map((skill, index) => (
                <div
                  key={skill}
                  className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37]/15 text-sm font-black text-[#9A741D]">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-600">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </ArticleSection>

          {/* COMMON MISTAKES */}
          <ArticleSection
            id="mistakes"
            title="اشتباهات رایج در حسابداری"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <ul className="space-y-4">
                {commonMistakes.map((mistake, index) => (
                  <li
                    key={mistake}
                    className="flex items-start gap-3 text-sm leading-8 text-slate-600"
                  >
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-black text-red-600">
                      {index + 1}
                    </span>
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>
          </ArticleSection>

          {/* FAQ */}
          <ArticleSection
            id="faq"
            title="سؤالات متداول درباره حسابداری"
          >
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-[#D4AF37]/60"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black leading-8 text-[#000080]">
                    {faq.question}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#000080]/5 text-lg text-[#B28B2E] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-9 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </ArticleSection>

          {/* CONCLUSION */}
          <section className="mb-12 rounded-3xl bg-[#000080] p-7 text-white md:p-10">
            <span className="mb-3 block text-xs font-bold tracking-widest text-[#D4AF37]">
              CONCLUSION
            </span>

            <h2 className="mb-5 text-2xl font-black">جمع‌بندی</h2>

            <p className="text-justify text-sm leading-9 text-slate-200">
              حسابداری زبان مشترک کسب‌وکارهاست. با یادگیری مفاهیم پایه،
              تمرین با اکسل و نرم‌افزار مالی و کسب تجربه عملی می‌توانید
              این مهارت را به مسیری شغلی تبدیل کنید یا امور مالی کسب‌وکار
              خود را بهتر مدیریت کنید.
            </p>

            <div className="mt-7 rounded-2xl border border-[#D4AF37]/30 bg-white/[0.06] p-5">
              <p className="text-sm leading-9 text-slate-100">
                حسابداری از نخستین حوزه‌های فعالیت آموزشگاه بین‌المللی
                بشارت بوده است؛ مجموعه‌ای که از سال ۱۳۷۹ در زمینه آموزش
                مهارت فعالیت می‌کند. برای آگاهی از سرفصل‌ها، نوع گواهی،
                زمان‌بندی و شرایط ثبت‌نام دوره‌های حسابداری با مشاوران
                آموزشگاه تماس بگیرید.
              </p>

              <a
                href="/contact"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#D4AF37] px-7 py-3 text-sm font-black text-[#000080] transition hover:bg-[#E8C65C]"
              >
                ارتباط با مشاوران آموزشگاه
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
