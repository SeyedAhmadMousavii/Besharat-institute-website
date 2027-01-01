
export const metadata = {
  title: "فناوری اطلاعات (IT) چیست؟ معرفی رشته‌های کامپیوتر",
  description:
    "فناوری اطلاعات یا IT چیست؟ معرفی کامل ۲۲ رشته کامپیوتر از ICDL و شبکه تا برنامه‌نویسی، گرافیک و هوش مصنوعی، همراه با سرفصل و بازار کار.",
  keywords: [
    "فناوری اطلاعات چیست",
    "رشته‌های کامپیوتر",
    "دوره‌های کامپیوتر",
    "IT چیست",
    "رشته‌های فناوری اطلاعات",
    "کاربرد فناوری اطلاعات",
    "آموزش IT",
    "بازار کار IT",
    "تفاوت IT و علوم کامپیوتر",
    "امنیت اطلاعات",
  ],
};

const groups = [
  {
    title: "رشته‌های عمومی و اداری",
    courses: [
      {
        number: 1,
        title: "مهارت‌های هفت‌گانه کامپیوتر (ICDL)",
        description:
          "نقطه شروع ورود به دنیای کامپیوتر است و مهارت‌هایی را آموزش می‌دهد که در بیشتر محیط‌های کاری لازم‌اند.",
        learn: "مفاهیم پایه، ویندوز، ورد، اکسل، پاورپوینت، اکسس و اینترنت",
        tools: "Windows و Microsoft Office",
        career: "کارمند اداری، منشی و اپراتور کامپیوتر",
      },
      {
        number: 2,
        title: "اکسل پیشرفته و گزارش‌سازی",
        description:
          "برای کسانی مناسب است که با عدد، فهرست و گزارش سروکار دارند و می‌خواهند کارهای تکراری را سریع‌تر انجام دهند.",
        learn: "توابع، جدول محوری، نمودار، داشبورد و مبانی ماکرو",
        tools: "Excel و Power Query",
        career: "کارشناس اداری، مالی، فروش و کنترل موجودی",
      },
    ],
  },
  {
    title: "رشته‌های سخت‌افزار، شبکه و امنیت",
    courses: [
      {
        number: 3,
        title: "سخت‌افزار و تعمیر کامپیوتر",
        description:
          "در این رشته با قطعات کامپیوتر، نحوه مونتاژ و روش اصولی پیدا کردن خرابی آشنا می‌شوید.",
        learn: "شناخت قطعات، مونتاژ، نصب سیستم‌عامل، عیب‌یابی و نگهداری",
        tools: "ابزار تعمیر، مولتی‌متر و نرم‌افزارهای تست",
        career: "تکنسین سخت‌افزار، تعمیرکار و کارشناس پشتیبانی",
      },
      {
        number: 4,
        title: "شبکه‌های کامپیوتری",
        description:
          "متخصص شبکه، ارتباط پایدار و امن میان کامپیوترها، سرورها و اینترنت را برقرار می‌کند.",
        learn: "مفاهیم شبکه، آدرس‌دهی IP، سوئیچ، روتر، شبکه بی‌سیم و عیب‌یابی",
        tools: "تجهیزات Cisco و MikroTik",
        career: "کارشناس شبکه و مدیر شبکه",
      },
      {
        number: 5,
        title: "مدیریت سرور، لینوکس و رایانش ابری",
        description:
          "سرورها میزبان سایت‌ها، نرم‌افزارها و اطلاعات سازمان‌اند. این رشته راه‌اندازی و نگهداری آن‌ها را آموزش می‌دهد.",
        learn: "نصب سرور، مدیریت کاربران، مجازی‌سازی، پشتیبان‌گیری و مبانی ابر",
        tools: "Windows Server و Linux و Docker",
        career: "مدیر سیستم، کارشناس زیرساخت و مسیر DevOps",
      },
      {
        number: 6,
        title: "امنیت سایبری",
        description:
          "هدف این رشته، شناسایی ضعف‌ها و حفاظت قانونی و مسئولانه از سامانه‌ها و داده‌هاست.",
        learn: "مبانی امنیت، کنترل دسترسی، رمزنگاری، امن‌سازی و پاسخ به رخداد",
        tools: "دیواره آتش و ابزارهای پایش شبکه",
        career: "کارشناس امنیت اطلاعات و تحلیلگر مرکز عملیات امنیت",
      },
      {
        number: 7,
        title: "اینترنت اشیا (IoT)",
        description:
          "اینترنت اشیا دستگاه‌ها و حسگرها را به شبکه متصل می‌کند؛ مانند خانه هوشمند یا پایش دمای انبار.",
        learn: "حسگرها، میکروکنترلر، برنامه‌نویسی پایه و ارسال داده",
        tools: "Arduino و Raspberry Pi",
        career: "طراح نمونه اولیه و تکنسین سامانه‌های هوشمند",
      },
    ],
  },
  {
    title: "رشته‌های برنامه‌نویسی و توسعه نرم‌افزار",
    courses: [
      {
        number: 8,
        title: "برنامه‌نویسی پایتون",
        description:
          "پایتون به دلیل ساختار خوانا، گزینه مناسبی برای شروع برنامه‌نویسی است و در وب، داده و هوش مصنوعی کاربرد دارد.",
        learn: "متغیر، شرط، حلقه، تابع، شیءگرایی و کار با فایل",
        tools: "Python و VS Code",
        career: "برنامه‌نویس و کارشناس خودکارسازی",
      },
      {
        number: 9,
        title: "طراحی وب (Front-End)",
        description:
          "در این رشته بخش قابل مشاهده وب‌سایت را می‌سازید؛ از چیدمان صفحه تا دکمه‌ها و فرم‌ها.",
        learn: "ساختار صفحه، سبک‌دهی، طراحی واکنش‌گرا و تعامل با کاربر",
        tools: "HTML و CSS و JavaScript و React",
        career: "توسعه‌دهنده Front-End و طراح وب",
      },
      {
        number: 10,
        title: "برنامه‌نویسی سمت سرور (Back-End)",
        description:
          "این رشته به بخش پشت صحنه سایت می‌پردازد؛ جایی که حساب‌ها، سفارش‌ها و اطلاعات مدیریت می‌شوند.",
        learn: "منطق برنامه، پایگاه داده، ساخت API و امنیت پایه",
        tools: "PHP و Laravel یا Python و Django",
        career: "توسعه‌دهنده Back-End",
      },
      {
        number: 11,
        title: "طراحی سایت با وردپرس",
        description:
          "با وردپرس می‌توان بدون برنامه‌نویسی گسترده، وب‌سایت شرکتی، وبلاگ یا فروشگاه ساخت.",
        learn: "نصب، قالب، افزونه، فروشگاه، امنیت و پشتیبان‌گیری",
        tools: "WordPress و WooCommerce",
        career: "طراح و مدیر سایت، فریلنسر",
      },
      {
        number: 12,
        title: "برنامه‌نویسی موبایل",
        description:
          "ساخت اپلیکیشن برای تلفن همراه و تبلت، از طراحی صفحه‌ها تا اتصال به سرور.",
        learn: "رابط کاربری، ذخیره داده، اتصال به API و انتشار برنامه",
        tools: "Kotlin یا Flutter",
        career: "توسعه‌دهنده اپلیکیشن موبایل",
      },
      {
        number: 13,
        title: "برنامه‌نویسی ویندوز با سی‌شارپ",
        description:
          "برای ساخت نرم‌افزارهای اداری، فروشگاهی و سازمانی کاربرد دارد.",
        learn: "مبانی زبان، شیءگرایی، فرم‌ها، گزارش و اتصال به پایگاه داده",
        tools: "Visual Studio و SQL Server",
        career: "برنامه‌نویس نرم‌افزارهای سازمانی",
      },
      {
        number: 14,
        title: "بازی‌سازی",
        description:
          "ترکیبی از برنامه‌نویسی، طراحی و داستان‌پردازی برای ساخت بازی‌های دوبعدی و سه‌بعدی است.",
        learn: "طراحی مرحله، حرکت شخصیت، فیزیک، صدا و خروجی گرفتن",
        tools: "Unity یا Unreal Engine",
        career: "برنامه‌نویس بازی و طراح مرحله",
      },
    ],
  },
  {
    title: "رشته‌های داده و هوش مصنوعی",
    courses: [
      {
        number: 15,
        title: "پایگاه داده (SQL)",
        description:
          "تقریباً هر سامانه‌ای اطلاعات خود را در پایگاه داده نگه می‌دارد. این رشته طراحی و مدیریت آن را آموزش می‌دهد.",
        learn: "طراحی جدول، پرس‌وجو، رابطه‌ها، بهینه‌سازی و پشتیبان‌گیری",
        tools: "SQL Server و MySQL",
        career: "توسعه‌دهنده و مدیر پایگاه داده",
      },
      {
        number: 16,
        title: "تحلیل داده",
        description:
          "تحلیلگر داده، عددهای خام را به گزارش و پیشنهاد قابل فهم تبدیل می‌کند.",
        learn: "پاک‌سازی داده، آمار پایه، مصورسازی و ساخت داشبورد",
        tools: "Excel و SQL و Power BI و Python",
        career: "تحلیلگر داده و کارشناس گزارش‌گیری",
      },
      {
        number: 17,
        title: "هوش مصنوعی",
        description:
          "این رشته دو مسیر دارد: استفاده کاربردی از ابزارهای هوشمند و ساخت مدل با برنامه‌نویسی.",
        learn: "پرامپت‌نویسی، تولید محتوا، یادگیری ماشین و ارزیابی مدل",
        tools: "ابزارهای مولد، Python و کتابخانه‌های یادگیری ماشین",
        career: "کارشناس به‌کارگیری هوش مصنوعی و متخصص یادگیری ماشین",
      },
    ],
  },
  {
    title: "رشته‌های طراحی، چندرسانه‌ای و بازاریابی دیجیتال",
    courses: [
      {
        number: 18,
        title: "گرافیک رایانه‌ای",
        description:
          "طراحی تصویرهایی که پیام یک برند یا محتوا را منتقل می‌کنند.",
        learn: "اصول رنگ و ترکیب‌بندی، ویرایش عکس، لوگو، پوستر و صفحه‌آرایی",
        tools: "Photoshop و Illustrator و InDesign",
        career: "طراح گرافیک و طراح شبکه‌های اجتماعی",
      },
      {
        number: 19,
        title: "طراحی رابط و تجربه کاربری (UI/UX)",
        description:
          "هدف آن ساخت سایت و اپلیکیشنی است که زیبا، ساده و قابل استفاده باشد.",
        learn: "شناخت کاربر، وایرفریم، نمونه اولیه و آزمون با کاربر",
        tools: "Figma",
        career: "طراح UI و طراح UX",
      },
      {
        number: 20,
        title: "تدوین ویدئو و موشن‌گرافیک",
        description:
          "برای تولید ویدئوهای آموزشی، تبلیغاتی و محتوای شبکه‌های اجتماعی کاربرد دارد.",
        learn: "تدوین، اصلاح رنگ، صدا، زیرنویس و متحرک‌سازی",
        tools: "Premiere Pro و After Effects",
        career: "تدوینگر و طراح موشن",
      },
      {
        number: 21,
        title: "طراحی سه‌بعدی و انیمیشن",
        description:
          "ساخت مدل، صحنه و حرکت برای تبلیغات، بازی، انیمیشن و نمایش محصول.",
        learn: "مدل‌سازی، متریال، نورپردازی، متحرک‌سازی و رندر",
        tools: "Blender یا 3ds Max یا Maya",
        career: "مدل‌ساز سه‌بعدی و انیماتور",
      },
      {
        number: 22,
        title: "دیجیتال مارکتینگ و سئو",
        description:
          "آموزش جذب مخاطب و مشتری از موتورهای جست‌وجو، شبکه‌های اجتماعی و تبلیغات اینترنتی.",
        learn: "سئو، تولید محتوا، تبلیغات، شبکه‌های اجتماعی و تحلیل نتایج",
        tools: "Google Search Console و Google Analytics",
        career: "کارشناس سئو، محتوا و بازاریابی دیجیتال",
      },
    ],
  },
];

const prerequisiteRows = [
  ["عمومی و اداری", "بدون پیش‌نیاز"],
  ["سخت‌افزار و شبکه", "آشنایی با ویندوز و اینترنت"],
  ["سرور و امنیت", "مفاهیم شبکه و سیستم‌عامل"],
  ["برنامه‌نویسی", "کار با کامپیوتر و تفکر منطقی"],
  ["داده", "اکسل و آمار پایه"],
  ["ساخت مدل هوش مصنوعی", "پایتون، ریاضی و آمار"],
  ["طراحی و چندرسانه‌ای", "کار با کامپیوتر و علاقه به طراحی"],
  ["بازاریابی دیجیتال", "اینترنت و مهارت نوشتن"],
];

const applicationRows = [
  ["بانکداری", "پرداخت الکترونیکی و خدمات آنلاین"],
  ["آموزش", "کلاس مجازی و مدیریت یادگیری"],
  ["سلامت", "پرونده الکترونیک و نوبت‌دهی اینترنتی"],
  ["تجارت", "فروشگاه اینترنتی و مدیریت مشتریان"],
  ["حمل‌ونقل", "خرید بلیت، مسیریابی و رهگیری بار"],
  ["صنعت", "کنترل تولید و مدیریت انبار"],
  ["خدمات عمومی", "درگاه‌ها و سامانه‌های اینترنتی"],
];

const advantageRows = [
  ["سرعت بیشتر در انجام کارها", "خطر حملات سایبری"],
  ["دسترسی آسان‌تر به اطلاعات", "نگرانی درباره حریم خصوصی"],
  ["کاهش کارهای تکراری", "هزینه راه‌اندازی و نگهداری"],
  ["ارتباط و همکاری از راه دور", "وابستگی به اینترنت و تجهیزات"],
  ["تصمیم‌گیری بر پایه داده", "نیاز دائمی به یادگیری"],
];

const choiceRows = [
  ["حل مشکل و کمک به دیگران", "پشتیبانی و سخت‌افزار"],
  ["ساختن و منطق", "برنامه‌نویسی"],
  ["زیرساخت و تجهیزات", "شبکه و رایانش ابری"],
  ["رنگ، تصویر و خلاقیت", "گرافیک، UI/UX و تدوین"],
  ["ارتباط با مخاطب و فروش", "دیجیتال مارکتینگ و سئو"],
  ["عدد، الگو و تحلیل", "تحلیل داده"],
  ["کشف ضعف‌ها و حفاظت از سامانه‌ها", "امنیت سایبری"],
];

const faqs = [
  {
    question: "IT مخفف چیست؟",
    answer:
      "IT مخفف عبارت Information Technology به معنای فناوری اطلاعات است.",
  },
  {
    question: "آیا برای ورود به IT باید برنامه‌نویسی بلد باشم؟",
    answer:
      "خیر. شاخه‌هایی مانند پشتیبانی و سخت‌افزار را می‌توان بدون برنامه‌نویسی شروع کرد؛ هرچند آشنایی با آن در ادامه مسیر مفید است.",
  },
  {
    question: "آیا بدون مدرک دانشگاهی می‌توان وارد این حوزه شد؟",
    answer:
      "در بسیاری از موقعیت‌ها مهارت و نمونه‌کار نقش مهمی دارد، اما برخی سازمان‌ها مدرک دانشگاهی یا گواهی مشخص می‌خواهند.",
  },
  {
    question: "یادگیری فناوری اطلاعات چقدر زمان می‌برد؟",
    answer:
      "به شاخه، هدف و میزان تمرین شما بستگی دارد. مهارت‌های پایه را زودتر می‌آموزید، اما تخصص به تمرین و پروژه مداوم نیاز دارد.",
  },
  {
    question: "تفاوت ICDL و IT چیست؟",
    answer:
      "ICDL مهارت‌های پایه کار با کامپیوتر را آموزش می‌دهد، اما IT حوزه‌ای گسترده و تخصصی است. ICDL می‌تواند نقطه شروع مناسبی برای ورود به IT باشد.",
  },
  {
    question: "آیا هوش مصنوعی جای متخصصان IT را می‌گیرد؟",
    answer:
      "هوش مصنوعی برخی کارهای تکراری را خودکار می‌کند، اما طراحی، نظارت، امنیت و حل مسائل پیچیده همچنان به متخصص نیاز دارد.",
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
                  className="border-t border-slate-100 px-5 py-4 leading-7 text-slate-600"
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

function CourseCard({ course }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-sm font-black text-[#D4AF37]">
          {String(course.number).padStart(2, "0")}
        </span>
        <h3 className="text-base font-black leading-8 text-[#000080]">
          {course.title}
        </h3>
      </div>

      <p className="mb-5 text-sm leading-8 text-slate-600">
        {course.description}
      </p>

      <div className="space-y-3 border-t border-slate-100 pt-4 text-sm leading-7">
        <div>
          <span className="font-black text-[#000080]">چه یاد می‌گیرید؟</span>
          <p className="mt-1 text-slate-600">{course.learn}</p>
        </div>
        <div>
          <span className="font-black text-[#000080]">ابزارها:</span>
          <p className="mt-1 text-slate-600">{course.tools}</p>
        </div>
        <div>
          <span className="font-black text-[#000080]">مسیر شغلی:</span>
          <p className="mt-1 text-slate-600">{course.career}</p>
        </div>
      </div>
    </article>
  );
}

export default function InformationTechnologyArticle() {
  const toc = [
    ["definition", "فناوری اطلاعات چیست؟"],
    ["components", "اجزای اصلی فناوری اطلاعات"],
    ["it-cs", "تفاوت IT و علوم کامپیوتر"],
    ["computer-fields", "معرفی ۲۲ رشته کامپیوتر"],
    ["prerequisites", "پیش‌نیاز هر گروه"],
    ["applications", "کاربردهای فناوری اطلاعات"],
    ["advantages", "مزایا و چالش‌ها"],
    ["security", "امنیت اطلاعات"],
    ["learning-path", "از کجا شروع کنیم؟"],
    ["career-choice", "کدام شاخه مناسب شماست؟"],
    ["job-market", "بازار کار فناوری اطلاعات"],
    ["future", "آینده فناوری اطلاعات"],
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
              راهنمای جامع فناوری اطلاعات
            </span>

            <h1 className="mb-6 text-3xl font-black leading-[1.8] md:text-5xl">
              فناوری اطلاعات چیست؟
              <span className="mt-4 block text-[#D4AF37]">
                معرفی کامل رشته‌های کامپیوتر
              </span>
            </h1>

            <p className="text-sm leading-9 text-slate-200 md:text-base">
              وقتی کارت بانکی می‌کشید، نوبت پزشک را اینترنتی می‌گیرید یا
              فایلی را برای همکارتان می‌فرستید، مجموعه‌ای از سخت‌افزار،
              نرم‌افزار، شبکه و داده پشت صحنه کار می‌کند. به این مجموعه و
              دانش مدیریت آن فناوری اطلاعات یا IT می‌گوییم.
            </p>

            <p className="mt-4 text-sm leading-9 text-slate-300">
              در این مقاله با مفهوم فناوری اطلاعات، اجزا، همه رشته‌های مهم
              کامپیوتر، کاربردها، مسیر یادگیری و بازار کار آن آشنا می‌شوید.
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
          <ArticleSection id="definition" title="فناوری اطلاعات چیست؟">
            <p className="text-justify text-sm leading-9 text-slate-600 md:text-base">
              فناوری اطلاعات که با نام IT (مخفف Information Technology)
              شناخته می‌شود، به‌کارگیری کامپیوتر، نرم‌افزار و شبکه برای
              ذخیره، پردازش، انتقال و حفاظت از اطلاعات است.
            </p>
            <div className="mt-6 rounded-2xl border-r-4 border-[#D4AF37] bg-[#000080]/[0.04] p-5">
              <p className="text-sm font-bold leading-8 text-[#000080]">
                هدف IT این است که اطلاعات درست، در زمان مناسب و به‌شکلی امن
                در اختیار افراد مجاز قرار بگیرد.
              </p>
            </div>
          </ArticleSection>

          {/* COMPONENTS */}
          <ArticleSection id="components" title="اجزای اصلی فناوری اطلاعات">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["سخت‌افزار", "کامپیوتر، سرور، تلفن همراه و تجهیزات ذخیره‌سازی"],
                ["نرم‌افزار", "سیستم‌عامل، برنامه‌های اداری، وب‌سایت‌ها و اپلیکیشن‌ها"],
                ["شبکه", "ارتباط دستگاه‌ها با یکدیگر و با اینترنت"],
                ["داده", "اطلاعاتی که ثبت، پردازش و تحلیل می‌شود"],
                ["افراد", "کاربران و متخصصانی که از سامانه‌ها استفاده و پشتیبانی می‌کنند"],
                ["فرایندها", "روش‌ها و قوانینی که استفاده درست و امن را ممکن می‌کنند"],
              ].map(([title, description], index) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#000080] text-sm font-black text-[#D4AF37]">
                      {index + 1}
                    </span>
                    <h3 className="font-black text-[#000080]">{title}</h3>
                  </div>
                  <p className="text-sm leading-8 text-slate-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </ArticleSection>

          {/* IT VS CS */}
          <ArticleSection
            id="it-cs"
            title="تفاوت فناوری اطلاعات و علوم کامپیوتر"
          >
            <InfoTable
              headers={["فناوری اطلاعات (IT)", "علوم کامپیوتر (CS)"]}
              rows={[
                ["به‌کارگیری و مدیریت فناوری", "مطالعه مبانی محاسبات و الگوریتم‌ها"],
                ["تمرکز بر نیاز کاربران و سازمان", "تمرکز بر نظریه و طراحی راه‌حل‌های محاسباتی"],
                ["شبکه، پشتیبانی، امنیت و زیرساخت", "الگوریتم، ساختار داده و هوش مصنوعی"],
                ["ریاضی در حد کاربردی", "ریاضی و منطق عمیق‌تر"],
              ]}
            />
            <p className="text-sm leading-9 text-slate-600">
              این دو حوزه هم‌پوشانی زیادی دارند و بسیاری از متخصصان در هر دو
              زمینه مهارت پیدا می‌کنند.
            </p>
          </ArticleSection>

          {/* 22 COMPUTER FIELDS */}
          <ArticleSection
            id="computer-fields"
            eyebrow="COMPUTER & IT FIELDS"
            title="معرفی کامل رشته‌های کامپیوتر و فناوری اطلاعات"
          >
            <p className="mb-8 text-sm leading-9 text-slate-600">
              دپارتمان فناوری اطلاعات طیف گسترده‌ای از رشته‌ها را در بر
              می‌گیرد. در این بخش، ۲۲ رشته در پنج گروه معرفی می‌شود تا با
              سرفصل‌ها، ابزارها و مسیر شغلی هرکدام آشنا شوید.
            </p>

            <div className="space-y-12">
              {groups.map((group, groupIndex) => (
                <div key={group.title}>
                  <div className="mb-6 flex items-center gap-3">
                    <span className="h-8 w-1.5 rounded-full bg-[#D4AF37]" />
                    <h3 className="text-lg font-black leading-8 text-[#000080]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    {group.courses.map((course) => (
                      <CourseCard key={course.number} course={course} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ArticleSection>

          {/* PREREQUISITES */}
          <ArticleSection id="prerequisites" title="پیش‌نیاز هر گروه چیست؟">
            <InfoTable
              headers={["گروه", "پیش‌نیاز پیشنهادی"]}
              rows={prerequisiteRows}
            />
          </ArticleSection>

          {/* APPLICATIONS */}
          <ArticleSection id="applications" title="کاربردهای فناوری اطلاعات">
            <InfoTable
              headers={["حوزه", "نمونه کاربرد"]}
              rows={applicationRows}
            />
          </ArticleSection>

          {/* ADVANTAGES */}
          <ArticleSection
            id="advantages"
            title="مزایا و چالش‌های فناوری اطلاعات"
          >
            <InfoTable
              headers={["مزایا", "چالش‌ها"]}
              rows={advantageRows}
            />
          </ArticleSection>

          {/* SECURITY */}
          <ArticleSection id="security" title="امنیت اطلاعات؛ نکاتی که همه باید بدانند">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <ul className="space-y-4">
                {[
                  "برای هر حساب، رمز عبور متفاوت و طولانی انتخاب کنید.",
                  "ورود دومرحله‌ای را فعال کنید.",
                  "کد تأیید و رمز خود را در اختیار هیچ‌کس قرار ندهید.",
                  "روی لینک‌های ناشناس کلیک نکنید و نشانی سایت را پیش از ورود بررسی کنید.",
                  "سیستم‌عامل و نرم‌افزارها را به‌روز نگه دارید.",
                  "از فایل‌های مهم نسخه پشتیبان تهیه کنید و یک نسخه را جدا از کامپیوتر اصلی نگه دارید.",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-8 text-slate-600">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15 text-xs font-black text-[#9A741D]">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ArticleSection>

          {/* LEARNING PATH */}
          <ArticleSection
            id="learning-path"
            title="آموزش فناوری اطلاعات را از کجا شروع کنیم؟"
          >
            <div className="space-y-4">
              {[
                ["مهارت‌های پایه را تقویت کنید", "کار با ویندوز، فایل‌ها، اینترنت، ورد و اکسل را در قالب ICDL بیاموزید."],
                ["با سخت‌افزار و شبکه آشنا شوید", "بدانید کامپیوتر و اینترنت چگونه کار می‌کنند."],
                ["شاخه‌های مختلف را امتحان کنید", "کمی برنامه‌نویسی، شبکه و طراحی وب را تجربه کنید."],
                ["یک مسیر تخصصی انتخاب کنید", "بر پایه علاقه و نیاز بازار روی یک شاخه تمرکز کنید."],
                ["پروژه و نمونه‌کار بسازید", "یک سایت ساده، شبکه کوچک یا گزارش داده‌ای تهیه کنید."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-lg font-black text-[#D4AF37]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-2 font-black text-[#000080]">{title}</h3>
                    <p className="text-sm leading-8 text-slate-600">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ArticleSection>

          {/* CAREER CHOICE */}
          <ArticleSection id="career-choice" title="کدام شاخه IT برای شما مناسب است؟">
            <InfoTable
              headers={["اگر علاقه دارید به...", "این مسیر را بررسی کنید"]}
              rows={choiceRows}
            />
          </ArticleSection>

          {/* JOB MARKET */}
          <ArticleSection id="job-market" title="بازار کار فناوری اطلاعات">
            <p className="mb-5 text-sm leading-9 text-slate-600">
              بیشتر سازمان‌ها برای اداره سامانه‌ها، شبکه و اطلاعات خود به
              نیروی متخصص نیاز دارند. برخی از موقعیت‌های شغلی این حوزه
              عبارت‌اند از:
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "کارشناس پشتیبانی و Help Desk",
                "تکنسین سخت‌افزار",
                "کارشناس شبکه",
                "برنامه‌نویس و توسعه‌دهنده وب",
                "مدیر پایگاه داده",
                "کارشناس امنیت اطلاعات",
                "تحلیلگر داده",
                "مدیر فناوری اطلاعات، پس از کسب تجربه کافی",
              ].map((job) => (
                <div key={job} className="flex items-center gap-3 rounded-xl bg-white p-4 text-sm text-slate-600 shadow-sm">
                  <span className="text-[#B28B2E]">◆</span>
                  {job}
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-9 text-slate-600">
              برخی از این شغل‌ها، مانند برنامه‌نویسی و طراحی وب، امکان
              دورکاری یا همکاری پروژه‌ای هم دارند. درآمد و سرعت پیشرفت به
              تخصص، تجربه، نمونه‌کار و زبان انگلیسی بستگی دارد و گذراندن
              دوره به‌تنهایی استخدام را تضمین نمی‌کند.
            </p>

            <h3 className="mb-4 mt-8 text-lg font-black text-[#000080]">
              مهارت‌های لازم برای موفقیت در IT
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "تفکر منطقی و حل مسئله",
                "یادگیری مداوم",
                "دقت و صبر در عیب‌یابی",
                "آشنایی با زبان انگلیسی فنی",
                "ارتباط مؤثر با کاربران و همکاران",
                "پایبندی به امنیت و محرمانگی اطلاعات",
              ].map((skill) => (
                <div key={skill} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                  {skill}
                </div>
              ))}
            </div>
          </ArticleSection>

          {/* FUTURE */}
          <ArticleSection id="future" title="آینده فناوری اطلاعات">
            <p className="text-sm leading-9 text-slate-600">
              هوش مصنوعی، رایانش ابری، اینترنت اشیا و خودکارسازی از روندهای
              مهم این حوزه‌اند. با گسترش خدمات دیجیتال، امنیت سایبری و
              حفاظت از داده‌ها نیز اهمیت بیشتری پیدا می‌کند.
            </p>
            <p className="mt-4 text-sm leading-9 text-slate-600">
              ابزارها به‌سرعت تغییر می‌کنند، اما درک مفاهیم پایه و توانایی
              یادگیری، مهارت‌هایی ماندگارند.
            </p>
          </ArticleSection>

          {/* FAQ */}
          <ArticleSection id="faq" title="سؤالات متداول درباره فناوری اطلاعات">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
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
              فناوری اطلاعات زیرساخت بسیاری از خدمات امروزی است و شاخه‌های
              متنوعی برای علاقه‌مندان مختلف دارد. با مهارت‌های پایه شروع
              کنید، یک مسیر را انتخاب کنید و آموخته‌های خود را با پروژه
              واقعی بسنجید.
            </p>

            <div className="mt-7 rounded-2xl border border-[#D4AF37]/30 bg-white/[0.06] p-5">
              <p className="text-sm leading-9 text-slate-100">
                آموزشگاه بین‌المللی بشارت فعالیت خود را در سال ۱۳۷۹ با
                آموزش فناوری اطلاعات در حوزه نرم‌افزار و سخت‌افزار آغاز
                کرده است. برای آگاهی از رشته‌های در حال ثبت‌نام، سرفصل‌ها،
                نوع گواهی، زمان‌بندی و شرایط ثبت‌نام دوره‌های کامپیوتر با
                مشاوران آموزشگاه تماس بگیرید.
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
