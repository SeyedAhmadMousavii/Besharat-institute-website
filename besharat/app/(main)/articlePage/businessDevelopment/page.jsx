import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "MBA چیست؟ مدیریت ارشد کسب‌وکار و توسعه فردی",
  description:
    "MBA چیست و چه ارتباطی با توسعه فردی دارد؟ با سرفصل‌ها، تفاوت MBA و DBA، فرصت‌های شغلی و مسیر شروع یادگیری به زبان ساده آشنا شوید.",
  keywords: [
    "مدیریت ارشد کسب‌وکار MBA",
    "MBA چیست",
    "دوره MBA",
    "توسعه فردی چیست",
    "تفاوت MBA و DBA",
    "مهارت‌های مدیریتی",
    "رشد فردی",
    "بازار کار MBA",
  ],
};

export default function MBA() {
  const tableStyle =
    "w-full min-w-[500px] border-collapse text-right text-sm md:text-base";
  const thStyle =
    "border border-gray-200 bg-[#000080] px-4 py-3 text-white font-bold";
  const tdStyle =
    "border border-gray-200 px-4 py-3 leading-8 text-[#1A1A2E]";

  const faq = [
    {
      question: "آیا برای یادگیری MBA باید مدیر باشم؟",
      answer:
        "خیر. کارمندان، دانشجویان و افرادی که قصد راه‌اندازی کسب‌وکار دارند نیز می‌توانند از این دانش استفاده کنند.",
    },
    {
      question: "آیا MBA به مدرک دانشگاهی مدیریت نیاز دارد؟",
      answer:
        "به نوع دوره بستگی دارد. دانشگاه‌ها شرایط پذیرش مشخصی دارند، اما شرط ورود به دوره‌های حرفه‌ای را مؤسسه برگزارکننده تعیین می‌کند.",
    },
    {
      question: "آیا برای MBA به ریاضی قوی نیاز داریم؟",
      answer:
        "برای بسیاری از مباحث کاربردی، درصد، نسبت و تحلیل ساده اعداد کافی است. MBA دانشگاهی ممکن است به آمار و روش‌های کمی بیشتری نیاز داشته باشد.",
    },
    {
      question: "اول MBA بخوانم یا توسعه فردی؟",
      answer:
        "یادگیری هم‌زمان این دو مفید است. اگر مشکل اصلی شما اعتمادبه‌نفس، ارتباط یا نظم شخصی است، با توسعه فردی شروع کنید؛ اگر با فروش، مالی یا برنامه‌ریزی کسب‌وکار درگیرید، مبانی MBA اولویت دارد.",
    },
    {
      question: "آیا توسعه فردی همان روان‌درمانی است؟",
      answer:
        "خیر. توسعه فردی بر یادگیری مهارت تمرکز دارد و جایگزین مشاوره یا درمان تخصصی نیست. اگر اضطراب، افسردگی یا فشار روانی زندگی شما را مختل کرده است، از روان‌شناس یا روان‌پزشک کمک بگیرید.",
    },
  ];

  return (
    <article
      dir="rtl"
      className="container mx-auto bg-white p-5 text-[#1A1A2E] md:p-8"
    >
      <div className="mx-auto mb-8 w-full md:w-2/3">
        <Image
          src="/assets/maghalat/businessDevelopment.webp"
          alt="مدیریت ارشد کسب‌وکار (MBA) و توسعه فردی"
          width={900}
          height={500}
          className="h-auto w-full rounded-2xl object-cover"
          priority
        />
      </div>

      <h1 className="mb-6 text-center text-2xl font-extrabold leading-relaxed text-[#D4AF37] md:text-3xl">
        مدیریت ارشد کسب‌وکار (MBA) و توسعه فردی چیست؟
      </h1>

      <p className="mb-5 text-justify text-base leading-9">
        بسیاری از کسب‌وکارها ایده خوبی دارند، اما در برنامه‌ریزی، فروش یا
        مدیریت پول دچار مشکل می‌شوند. از سوی دیگر، مدیرانی هستند که دانش کافی
        دارند، اما در ارتباط با تیم، کنترل استرس یا مدیریت زمان به مشکل
        برمی‌خورند. مدیریت ارشد کسب‌وکار (MBA) و توسعه فردی دو مهارت مکمل برای
        حل این دو مسئله‌اند.
      </p>

      <p className="mb-8 text-justify text-base leading-9">
        در این مقاله می‌خوانید MBA چیست، چه چیزهایی می‌آموزد، چرا کنار توسعه
        فردی مؤثرتر است و چگونه می‌توانید یادگیری را شروع کنید.
      </p>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        MBA چیست؟
      </h2>

      <p className="mb-5 text-justify leading-9">
        MBA مخفف عبارت Master of Business Administration و به معنای مدیریت
        ارشد کسب‌وکار است. این رشته نگاهی جامع به اداره سازمان دارد و حوزه‌هایی
        مانند استراتژی، بازاریابی، مالی، منابع انسانی و عملیات را به هم پیوند
        می‌دهد.
      </p>

      <div className="mb-8 rounded-xl border border-[#D4AF37]/30 bg-[#F8F9FA] p-5">
        <p className="text-justify leading-9">
          هدف MBA این است که فرد به‌جای دیدن یک بخش، کل کسب‌وکار را ببیند و بر
          پایه داده و تحلیل تصمیم بگیرد.
        </p>
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        تفاوت MBA دانشگاهی و دوره حرفه‌ای MBA
      </h2>

      <div className="mb-8 overflow-x-auto rounded-xl">
        <table className={tableStyle}>
          <thead>
            <tr>
              <th className={thStyle}>MBA دانشگاهی</th>
              <th className={thStyle}>دوره حرفه‌ای MBA</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["مدرک رسمی کارشناسی ارشد", "گواهی پایان دوره آموزشی"],
              [
                "دارای شرایط پذیرش دانشگاه",
                "شرایط ورود را مؤسسه تعیین می‌کند",
              ],
              [
                "مباحث نظری و پژوهشی گسترده‌تر",
                "تمرکز بیشتر بر مهارت و کاربرد",
              ],
              [
                "مناسب ادامه تحصیل و مسیر دانشگاهی",
                "مناسب ارتقای مهارت شغلی و کسب‌وکار",
              ],
            ].map((row, index) => (
              <tr key={index} className="even:bg-gray-50">
                <td className={tdStyle}>{row[0]}</td>
                <td className={tdStyle}>{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-8 rounded-xl border-r-4 border-[#D4AF37] bg-[#FFFDF5] p-5">
        <p className="text-justify leading-9">
          پیش از ثبت‌نام در هر دوره، نوع مدرک، مرجع صادرکننده و میزان اعتبار آن
          را برای هدف خود بررسی کنید.
        </p>
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        تفاوت MBA و DBA چیست؟
      </h2>

      <p className="mb-8 text-justify leading-9">
        MBA بر دانش عمومی مدیریت و اداره کسب‌وکار تمرکز دارد. DBA (مخفف Doctor
        of Business Administration) سطحی بالاتر است و بیشتر برای مدیران
        باتجربه‌ای طراحی می‌شود که می‌خواهند مسائل پیچیده سازمانی را عمیق‌تر
        بررسی کنند.
      </p>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        در MBA چه چیزهایی یاد می‌گیریم؟
      </h2>

      <p className="mb-5 text-justify leading-9">
        دوره‌های MBA معمولاً مجموعه‌ای از مهارت‌های مدیریتی و تجاری را پوشش
        می‌دهند. مهم‌ترین حوزه‌های آموزشی این رشته عبارت‌اند از:
      </p>

      <div className="mb-8 overflow-x-auto rounded-xl">
        <table className={tableStyle}>
          <thead>
            <tr>
              <th className={thStyle}>حوزه</th>
              <th className={thStyle}>مهارت‌های اصلی</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["استراتژی", "تحلیل محیط و رقبا، تعیین مسیر رشد"],
              [
                "بازاریابی و فروش",
                "شناخت مشتری، برندینگ، بازاریابی دیجیتال",
              ],
              [
                "مدیریت مالی",
                "بودجه‌بندی، جریان نقدی، تحلیل صورت‌های مالی",
              ],
              [
                "منابع انسانی",
                "جذب، آموزش، ارزیابی و نگهداشت کارکنان",
              ],
              [
                "مدیریت پروژه",
                "کنترل زمان، هزینه، منابع و ریسک",
              ],
              [
                "کارآفرینی",
                "اعتبارسنجی ایده، مدل و طرح کسب‌وکار",
              ],
              [
                "تجارت بین‌الملل",
                "صادرات، واردات و مذاکرات تجاری",
              ],
            ].map((row, index) => (
              <tr key={index} className="even:bg-gray-50">
                <td className={`${tdStyle} font-bold`}>{row[0]}</td>
                <td className={tdStyle}>{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        توسعه فردی چیست؟
      </h2>

      <p className="mb-5 text-justify leading-9">
        توسعه فردی (Personal Development) فرایندی آگاهانه و مداوم برای شناخت
        خود، بهبود مهارت‌ها و حرکت به سوی هدف‌های شخصی و شغلی است. مهم‌ترین
        بخش‌های آن عبارت‌اند از:
      </p>

      <div className="mb-8 grid gap-4 md:grid-cols-2">
        {[
          {
            title: "خودشناسی",
            description:
              "شناخت ارزش‌ها، توانمندی‌ها و نقاط قابل بهبود.",
          },
          {
            title: "هوش هیجانی",
            description:
              "درک و مدیریت احساسات خود و توجه به احساس دیگران.",
          },
          {
            title: "ارتباط مؤثر",
            description:
              "فن بیان، شنیدن فعال، مذاکره و متقاعدسازی.",
          },
          {
            title: "مدیریت زمان",
            description:
              "اولویت‌بندی، تمرکز و کاهش اهمال‌کاری.",
          },
          {
            title: "مهارت‌های زندگی",
            description:
              "حل مسئله، تفکر انتقادی و تاب‌آوری.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-[#F8F9FA] p-5"
          >
            <h3 className="mb-2 font-bold text-[#000080]">
              {item.title}
            </h3>
            <p className="leading-8">{item.description}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        چرا MBA و توسعه فردی مکمل یکدیگرند؟
      </h2>

      <p className="mb-5 text-justify leading-9">
        MBA به شما می‌آموزد چه تصمیمی برای کسب‌وکار بگیرید؛ توسعه فردی کمک
        می‌کند آن تصمیم را درست بیان و اجرا کنید. جدول زیر این ارتباط را نشان
        می‌دهد:
      </p>

      <div className="mb-6 overflow-x-auto rounded-xl">
        <table className={tableStyle}>
          <thead>
            <tr>
              <th className={thStyle}>موقعیت کاری</th>
              <th className={thStyle}>ترکیب دو مهارت</th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "مذاکره با مشتری",
                "شناخت بازار و قیمت + فن بیان و شنیدن فعال",
              ],
              [
                "مدیریت تیم",
                "اصول منابع انسانی + همدلی و مدیریت تعارض",
              ],
              [
                "شرایط بحرانی",
                "مدیریت ریسک + کنترل استرس و تاب‌آوری",
              ],
              [
                "برنامه رشد سازمان",
                "تدوین استراتژی + هدف‌گذاری و انضباط فردی",
              ],
              [
                "معرفی ایده",
                "طرح کسب‌وکار + اعتمادبه‌نفس و سخنوری",
              ],
            ].map((row, index) => (
              <tr key={index} className="even:bg-gray-50">
                <td className={`${tdStyle} font-bold`}>{row[0]}</td>
                <td className={tdStyle}>{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-8 rounded-xl border border-[#D4AF37]/30 bg-[#FFFDF5] p-5">
        <h3 className="mb-3 font-bold text-[#000080]">یک مثال ساده</h3>
        <p className="text-justify leading-9">
          مدیر فروشگاهی با تحلیل اعداد متوجه می‌شود که یکی از محصولات سودآور
          نیست. دانش مالی مشکل را نشان می‌دهد، اما گفت‌وگو با تیم، شنیدن
          مخالفت‌ها و اجرای تغییر به مهارت ارتباطی و رهبری نیاز دارد.
        </p>
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        این مسیر برای چه کسانی مناسب است؟
      </h2>

      <p className="mb-4 text-justify leading-9">
        یادگیری MBA و توسعه فردی فقط مختص مدیران ارشد نیست. افراد مختلف با
        اهداف شغلی متفاوت می‌توانند از این مهارت‌ها استفاده کنند:
      </p>

      <ul className="mb-8 list-disc space-y-3 pr-7 leading-8 marker:text-[#D4AF37]">
        <li>
          مدیران و سرپرستان که می‌خواهند تیم و سازمان را بهتر هدایت کنند.
        </li>
        <li>
          صاحبان کسب‌وکار که به دنبال نظم مالی و رشد پایدارند.
        </li>
        <li>کارآفرینان که قصد دارند ایده خود را راه‌اندازی کنند.</li>
        <li>کارمندان که برای ارتقای شغلی آماده می‌شوند.</li>
        <li>
          فارغ‌التحصیلان رشته‌های دیگر که به دانش مدیریتی نیاز دارند.
        </li>
        <li>فریلنسرها که باید فروش، زمان و مالی خود را مدیریت کنند.</li>
      </ul>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        فرصت‌های شغلی
      </h2>

      <p className="mb-5 text-justify leading-9">
        ترکیب دانش مدیریت و مهارت فردی می‌تواند در زمینه‌های شغلی مختلف به
        شما کمک کند؛ از جمله:
      </p>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {[
          "مدیریت و توسعه کسب‌وکار",
          "مدیریت فروش و بازاریابی",
          "مدیریت منابع انسانی",
          "مدیریت پروژه",
          "مشاوره کسب‌وکار",
          "راه‌اندازی کسب‌وکار شخصی",
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-lg border border-gray-200 bg-[#F8F9FA] p-4"
          >
            <span className="text-lg text-[#D4AF37]">●</span>
            <span className="font-medium">{item}</span>
          </div>
        ))}
      </div>

      <div className="mb-8 rounded-xl border-r-4 border-[#D4AF37] bg-[#F8F9FA] p-5">
        <p className="text-justify leading-9">
          گذراندن دوره به‌تنهایی استخدام یا ارتقا را تضمین نمی‌کند. تجربه
          عملی، سابقه کار و توانایی اجرای آموخته‌ها نقش تعیین‌کننده دارند.
        </p>
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        چگونه یادگیری را شروع کنیم؟
      </h2>

      <p className="mb-5 text-justify leading-9">
        برای شروع یادگیری MBA و توسعه فردی، بهتر است یک مسیر مشخص و مرحله‌ای
        داشته باشید:
      </p>

      <div className="mb-8 space-y-4">
        {[
          {
            title: "هدف خود را مشخص کنید",
            description:
              "ارتقای شغلی، راه‌اندازی کسب‌وکار یا بهبود مدیریت فعلی؟",
          },
          {
            title: "مهارت‌های خود را ارزیابی کنید",
            description:
              "سه نقطه قوت و سه نقطه قابل بهبود را بنویسید.",
          },
          {
            title: "مبانی را بیاموزید",
            description:
              "با مدیریت، بازاریابی، مالی و ارتباط مؤثر شروع کنید.",
          },
          {
            title: "روی یک پروژه واقعی تمرین کنید",
            description:
              "برای کسب‌وکار خود یا یک ایده، طرح ساده‌ای بنویسید.",
          },
          {
            title: "بازخورد بگیرید و اصلاح کنید",
            description:
              "هر ماه پیشرفت خود را بررسی و هدف بعدی را تعیین کنید.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="flex gap-4 rounded-xl border border-gray-200 p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#000080] font-bold text-white">
              {index + 1}
            </div>
            <div>
              <h3 className="mb-1 font-bold text-[#000080]">
                {item.title}
              </h3>
              <p className="leading-8">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        تمرین یک‌هفته‌ای برای شروع
      </h2>

      <p className="mb-5 text-justify leading-9">
        برای اینکه یادگیری را از حالت تئوری خارج کنید، می‌توانید تمرین‌های
        ساده زیر را به مدت یک هفته انجام دهید:
      </p>

      <div className="mb-8 rounded-xl bg-[#F8F9FA] p-5">
        <ul className="list-disc space-y-3 pr-6 leading-8 marker:text-[#D4AF37]">
          <li>
            هر روز سه کار مهم را بنویسید و از مهم‌ترین آن‌ها شروع کنید.
          </li>
          <li>
            همه درآمدها و هزینه‌های کسب‌وکار یا زندگی خود را ثبت کنید.
          </li>
          <li>
            در یک گفت‌وگوی مهم، پیش از پاسخ دادن، حرف طرف مقابل را خلاصه کنید.
          </li>
          <li>
            در پایان هفته بنویسید چه چیزی نتیجه داد و چه چیزی باید تغییر کند.
          </li>
        </ul>
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        اشتباهات رایج در این مسیر
      </h2>

      <p className="mb-4 text-justify leading-9">
        در مسیر یادگیری مدیریت و توسعه فردی، بعضی اشتباهات می‌توانند باعث
        شوند با وجود صرف زمان و هزینه، پیشرفت قابل‌توجهی نداشته باشید:
      </p>

      <ul className="mb-8 list-disc space-y-3 pr-7 leading-8 marker:text-[#D4AF37]">
        <li>تمرکز بر مدرک به‌جای مهارت</li>
        <li>یادگیری مداوم بدون اجرا</li>
        <li>تعیین هدف‌های کلی و غیرقابل اندازه‌گیری</li>
        <li>بی‌توجهی به مهارت‌های مالی</li>
        <li>نادیده گرفتن ارتباط و هوش هیجانی</li>
        <li>انتظار نتیجه فوری</li>
      </ul>

      <h2 className="mb-5 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        سوالات متداول
      </h2>

      <div className="mb-8 space-y-4">
        {faq.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 p-5"
          >
            <h3 className="mb-3 font-bold leading-8 text-[#000080]">
              {item.question}
            </h3>
            <p className="text-justify leading-8">{item.answer}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-4 border-r-4 border-[#D4AF37] pr-3 text-xl font-bold text-[#000080]">
        جمع‌بندی
      </h2>

      <p className="mb-5 text-justify leading-9">
        دانش مدیریت بدون مهارت فردی به‌سختی اجرا می‌شود و انگیزه بدون دانش نیز
        همیشه به نتیجه نمی‌رسد. ترکیب MBA و توسعه فردی کمک می‌کند هم کسب‌وکار
        را بهتر بشناسید و هم خود را برای هدایت آن آماده کنید.
      </p>

      <p className="mb-5 text-justify leading-9">
        دپارتمان مدیریت ارشد کسب‌وکار (MBA) و توسعه فردی آموزشگاه بین‌المللی
        بشارت این دو حوزه را در کنار هم ارائه می‌کند. برای آگاهی از سرفصل‌ها،
        نوع گواهی، زمان‌بندی و شرایط ثبت‌نام با مشاوران آموزشگاه تماس بگیرید.
      </p>

      <div className="mb-8 rounded-2xl border border-[#D4AF37]/40 bg-[#000080] p-6 text-center text-white md:p-8">
        <h3 className="mb-3 text-xl font-bold text-[#D4AF37]">
          مسیر رشد و پیشرفت خود را آغاز کنید
        </h3>
        <p className="mb-5 leading-8">
          روی توانمندی‌های خود سرمایه‌گذاری کنید و مسیر رشد را هوشمندانه بسازید.
        </p>
        <Link
          href="/contact"
          className="inline-block rounded-xl bg-[#D4AF37] px-7 py-3 font-bold text-[#000080] transition hover:bg-white"
        >
          تماس با مشاوران آموزشگاه
        </Link>
      </div>
    </article>
  );
}