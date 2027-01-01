
import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";
import BookPromo from "../../components/bookPromo/page";

const articles = [
  {
    id: 1,
    image: "/assets/maghalat/maghale9arz.webp",
    title: "تاریخچه پیدایش بازار فارکس: از مبادلات ابتدایی تا بازار جهانی ارز",
    author: "سیداحمد موسوی",
    href: "/IntroCourse/cryptocurrency/cryptoEssayNine",
  },
  {
    id: 2,
    image: "/assets/maghalat/maghale8arz.webp",
    title: "اهمیت حفظ امنیت در دنیای ارزهای دیجیتال",
    author: "سیداحمد موسوی",
    href: "/IntroCourse/cryptocurrency/cryptoEssayEight",
  },
  {
    id: 3,
    image: "/assets/maghalat/maghale6arz.webp",
    title: "نقش روانشناسی در معاملات فارکس و ترید",
    author: "سیداحمد موسوی",
    href: "/IntroCourse/cryptocurrency/cryptoEssaySix",
  },
  {
    id: 4,
    image: "/assets/maghalat/maghale7arz.webp",
    title: "اهمیت مدیریت ریسک و سرمایه در بازار فارکس",
    author: "سیداحمد موسوی",
    href: "/IntroCourse/cryptocurrency/cryptoEssaySeven",
  },
  {
    id: 5,
    image: "/assets/maghalat/انتخاب استراتژی معاملاتی.webp",
    title: "استراتژی‌ معاملاتی",
    author: "ایلیا درخشان",
    href: "/IntroCourse/cryptocurrency/cryptoEssayOne",
  },
  {
    id: 6,
    image: "/assets/maghalat/maghale2arz.webp",
    title: "خرید نهنگ ها",
    author: "ایلیا درخشان",
    href: "/IntroCourse/cryptocurrency/cryptoEssayTwo",
  },
  {
    id: 7,
    image: "/assets/maghalat/maghale3arz.webp",
    title: "تأثیر جنگ‌ها بر بازارهای مالی و اقتصادی",
    author: "سیداحمد موسوی",
    href: "/IntroCourse/cryptocurrency/cryptoEssayThree",
  },
  {
    id: 8,
    image: "/assets/maghalat/maghale4arz.webp",
    title: "بلاکچین چیست و انواع آن کدامند؟",
    author: "سیداحمد موسوی",
    href: "/IntroCourse/cryptocurrency/cryptoEssayFour",
  },
  {
    id: 9,
    image: "/assets/maghalat/maghale5arz.webp",
    title: "صندوق سرمایه‌گذاری",
    author: "ایلیا درخشان",
    href: "/IntroCourse/cryptocurrency/cryptoEssayFive",
  },
];

const tradingTools = [
  {
    id: 1,
    title: "TradingBoard",
    alt: "TradingBoard",
    href: "/assets/tools/TradingBoard_MT5_V242 (1).ex5",
  },
  {
    id: 2,
    title: "Glory",
    alt: "Glory Money Management",
    href: "/assets/tools/Glory Money Management (1) (1).ex5",
  },
  {
    id: 3,
    title: "Candle Time",
    alt: "Candle Time",
    href: "/assets/tools/candletime.ex5",
  },
];

const IntroDigitalCurrency = () => {
  return (
    <main className="bg-white p-4 text-[#1A1A2E] sm:p-6 font-fa">
      <div className="container mb-12 p-4 md:flex md:items-center md:justify-around">
        <div className="flex w-full flex-col justify-center p-2">
          <h1 className="mb-12 flex justify-center text-center text-3xl font-bold text-[#000080]">
            ارز دیجیتال
          </h1>

          <div className="flex w-full justify-around gap-2">
            <div className="m-auto flex flex-col items-center justify-between">
              <ClockIcon className="w-12 text-[#D4AF37]" />
              <p className="text-[#1A1A2E]">40 ساعت</p>
            </div>

            <div className="m-auto flex flex-col items-center justify-between">
              <PresentationChartLineIcon className="w-12 text-[#D4AF37]" />
              <p className="text-[#1A1A2E]">20 جلسه</p>
            </div>

            <div className="m-auto flex flex-col items-center justify-between">
              <AcademicCapIcon className="mx-auto flex w-12 justify-center text-[#D4AF37]" />
              <p className="text-[#1A1A2E]">+1000 دانشجو</p>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border-2 border-[#D4AF37]/30 shadow-lg md:mt-0 md:w-[600px]">
          <video
            src="https://besharatacademy.com/media/videos/digital.mp4"
            controls
            preload="metadata"
            className="w-full rounded-3xl"
          >
            مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.
          </video>
        </div>
      </div>

      <section className="mx-auto max-w-7xl space-y-4 leading-8">
        <p>
          دوره «تحلیلگر بازارهای مالی بین‌الملل» یک برنامه آموزشی جامع و هدفمند
          است که با رویکردی کاربردی و به‌روز، به آموزش مفاهیم کلیدی و مهارت‌های
          ضروری برای فعالیت حرفه‌ای در بازارهای جهانی، از جمله فارکس و ارزهای
          دیجیتال، می‌پردازد. این دوره به‌گونه‌ای طراحی شده که شرکت‌کنندگان را
          از سطح پایه تا سطح پیشرفته همراهی کند و آن‌ها را برای تحلیل،
          تصمیم‌گیری و معامله‌گری در بازارهای مالی جهانی آماده سازد.
        </p>

        <p>
          در این دوره، مفاهیم اولیه اقتصاد و سازوکار بازارهای بین‌المللی به
          زبان ساده توضیح داده می‌شود تا شرکت‌کنندگان، چه آشنایی قبلی داشته
          باشند و چه به‌تازگی وارد این مسیر شده باشند، بتوانند با درک صحیح از
          ساختار بازار، قدم‌های ابتدایی را محکم و مطمئن بردارند. سپس وارد
          مباحث تخصصی‌تر خواهیم شد؛ از شناخت انواع بازارها و نمادها گرفته تا
          نحوه عملکرد بروکرها و شیوه‌های افتتاح حساب و مدیریت سرمایه.
        </p>

        <p>
          یکی از ویژگی‌های مهم این دوره، پرداختن عمیق و دقیق به انواع تحلیل‌های
          رایج در بازارهای مالی است. تحلیل تکنیکال، تحلیل فاندامنتال و تحلیل
          روانشناسی بازار، سه ستون اصلی تصمیم‌گیری در بازارهای مالی هستند که
          در این دوره به‌صورت کامل آموزش داده می‌شوند. ابزارها و اندیکاتورهای
          مهم، روش‌های تحلیل نمودار، بررسی اخبار اقتصادی، درک تأثیر رویدادهای
          جهانی و واکنش‌های قیمتی بازار، همگی به‌صورت عملی و پروژه‌محور بررسی
          می‌شوند.
        </p>

        <p>
          در کنار تحلیل، آشنایی با سبک‌های مختلف معاملاتی یکی دیگر از بخش‌های
          مهم این دوره است. شرکت‌کنندگان با روش‌هایی همچون اسکلپ، دی‌تریدر،
          سوئینگ‌تریدر و پوزیشن‌تریدر آشنا می‌شوند و می‌آموزند که بر اساس تیپ
          شخصیتی و سبک زندگی خود، مناسب‌ترین استراتژی معاملاتی را انتخاب و
          اجرا کنند. این بخش کمک می‌کند تا افراد از سردرگمی بین سبک‌های مختلف
          خارج شوند و مسیر مشخص‌تری برای فعالیت حرفه‌ای خود در بازار انتخاب
          کنند.
        </p>

        <p>
          محتوای آموزشی این دوره صرفاً محدود به ارزهای دیجیتال نیست، بلکه بخش
          ویژه‌ای نیز به بازار فارکس اختصاص دارد. بازار تبادل ارزهای خارجی
          (Forex) یکی از بزرگ‌ترین و پرحجم‌ترین بازارهای مالی در دنیاست که
          فرصت‌های زیادی را برای سرمایه‌گذاری و معامله‌گری فراهم می‌کند. در
          این دوره، ساختار فارکس، نحوه معامله جفت‌ارزها، استفاده از تقویم
          اقتصادی، بررسی نرخ بهره و اخبار مهم جهانی به‌صورت دقیق آموزش داده
          می‌شود.
        </p>

        <p>
          دوره «تحلیلگر بازارهای مالی بین‌الملل» در قالب ۲۰ جلسه آموزشی برگزار
          می‌شود که هر جلسه به‌صورت گام‌به‌گام و با هدف درک عمیق‌تر مفاهیم
          طراحی شده است. جلسات هم شامل مباحث تئوری هستند و هم شامل تمرینات
          عملی و مثال‌های واقعی از بازار. این ترکیب باعث می‌شود تا مفاهیم
          نه‌تنها در ذهن مخاطب تثبیت شود، بلکه توانایی اجرای آن‌ها در فضای
          واقعی بازار نیز شکل بگیرد.
        </p>

        <p>
          یکی از نقاط قوت اصلی این دوره، حضور اساتید مجرب و حرفه‌ای در حوزه
          بازارهای مالی است. اساتیدی که علاوه‌بر دانش تئوری، سابقه طولانی
          فعالیت در بازارهای جهانی را دارند و خود نیز به‌صورت فعال معامله‌گر
          هستند. این اساتید دارای کارت مربی‌گری رسمی و مدارک بین‌المللی در
          زمینه آموزش بازارهای مالی هستند و با تجربه ارزشمند خود، نکات کلیدی
          و ناگفته‌های معامله‌گری را به دانشجویان منتقل می‌کنند.
        </p>

        <p>
          فضای آموزشی این دوره به‌گونه‌ای طراحی شده که شرکت‌کنندگان بتوانند
          در کنار یادگیری، با مدرسین و دیگر دانش‌پذیران تعامل داشته باشند،
          سؤالات خود را مطرح کنند و پاسخ‌های دقیق و عملی دریافت نمایند. همچنین
          در طول دوره، پشتیبانی مستمر علمی فراهم شده است تا فرآیند یادگیری،
          منسجم و مستمر باقی بماند.
        </p>

        <p>
          در پایان دوره، شرکت‌کنندگان توانایی تحلیل و بررسی بازارهای مالی
          بین‌المللی را پیدا می‌کنند و می‌توانند بر اساس دانش و تجربه‌ای که به
          دست آورده‌اند، وارد بازار شوند و استراتژی‌های خود را با اطمینان
          پیاده‌سازی کنند. همچنین امکان دریافت گواهی‌نامه معتبر پایان دوره
          برای شرکت‌کنندگان فراهم است تا بتوانند از آن در مسیر شغلی و حرفه‌ای
          خود استفاده نمایند.
        </p>

        <p>
          اگر به‌دنبال یادگیری حرفه‌ای، اصولی و علمی بازارهای مالی بین‌المللی
          هستید، این دوره می‌تواند نقطه آغاز مسیر شما باشد. چه علاقه‌مند به
          بازار فارکس باشید و چه به دنیای رمزارزها جذب شده باشید، این دوره
          مسیر یادگیری‌تان را هموار می‌کند و شما را برای ورود جدی و حرفه‌ای به
          این حوزه مهیّا می‌سازد.
        </p>
      </section>

     <BookPromo />

      <section className="mx-auto max-w-7xl">
        <h2 className="text-center text-2xl font-bold text-[#D4AF37] sm:text-3xl">
          ابزارهای مورد نیاز یک تریدر
        </h2>

        <div className="flex flex-wrap justify-center gap-6 py-12">
          {tradingTools.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              download
              className="w-32 rounded-xl border-2 border-[#E8E8F0] bg-white p-4 text-center shadow transition hover:scale-105 hover:border-[#D4AF37]"
            >
              <Image
                src="/assets/trading.webp"
                alt={tool.alt}
                width={64}
                height={64}
                className="mx-auto h-16 w-16 object-contain"
              />
              <p className="mt-2 font-bold text-[#000080]">{tool.title}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-2 py-4 md:px-8">
        <div className="mb-8 flex items-center gap-3">
          <Image
            src="/assets/maghalatIcon.webp"
            alt="مقالات"
            width={112}
            height={112}
            className="h-auto w-20 md:w-28"
          />

          <h2 className="text-3xl font-extrabold text-[#000080] md:text-4xl">
            مقـــــالات
          </h2>
        </div>

        <div id="custom-animation" className="mt-8">
          <div className="grid grid-cols-1 justify-items-center gap-6 font-fa sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="flex w-full max-w-[320px] flex-col justify-between rounded-3xl border border-[#E8E8F0] bg-white p-2 shadow-lg transition-all hover:scale-[1.03]"
              >
                <div>
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={280}
                    height={160}
                    className="mb-4 h-[160px] w-full rounded-3xl object-cover shadow-xl"
                  />

                  <h3 className="mb-4 line-clamp-2 h-[56px] text-lg font-bold text-[#000080]">
                    {article.title}
                  </h3>

                  <div className="flex items-center justify-between p-2">
                    <p className="mb-2 text-[#1A1A2E]">
                      نویسنده: {article.author}
                    </p>
                  </div>
                </div>

                <div className="mt-2">
                  <Link
                    href={article.href}
                    className="block w-full rounded-full bg-[#D4AF37] p-2 text-center text-base text-white shadow-md transition-all hover:bg-[#B8960F] hover:shadow-lg"
                  >
                    بخوانیم
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default IntroDigitalCurrency;
