import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const IntroInternationalTrade = () => {
  return (
    <div className="text-[#1A1A2E] p-6 bg-white">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-6 flex justify-center text-[#000080] text-center">
            مهارت‌های بازرگانی و تجارت بین‌الملل
          </h1>

          <p className="text-center text-[#D4AF37] font-semibold mb-10">
            آموزشگاه بین‌المللی بشارت
          </p>

          <div className="flex justify-around w-full">
            <div className="flex-col justify-between align-middle m-auto">
              <ClockIcon className="text-[#D4AF37] w-12" />
              <p className="text-[#1A1A2E]">40 ساعت</p>
            </div>

            <div className="flex-col justify-between align-middle m-auto">
              <PresentationChartLineIcon className="text-[#D4AF37] w-12" />
              <p className="text-[#1A1A2E]">20 جلسه</p>
            </div>

            <div className="flex-col justify-between align-middle m-auto">
              <AcademicCapIcon className="text-[#D4AF37] w-12 flex justify-center m-auto" />
              <p className="ml-1 text-[#1A1A2E]">+1000 دانشجو</p>
            </div>
          </div>
        </div>

        <div className="md:w-[600px] rounded-3xl shadow-lg border-2 border-[#D4AF37]/30">
          <video
            src="https://besharatacademy.com/media/videos/"
            controls
            className="w-full rounded-3xl"
          ></video>
        </div>
      </div>

      <h2 className="font-bold text-2xl text-[#000080] mb-4">
        معرفی دوره جامع مهارت‌های بازرگانی و تجارت بین‌الملل
      </h2>

      <p className="leading-relaxed mb-4">
        دوره جامع مهارت‌های بازرگانی و تجارت بین‌الملل یک برنامه آموزشی
        کاربردی و پروژه‌محور است که با هدف آموزش فرآیندهای واقعی صادرات،
        واردات و تجارت جهانی طراحی شده است.
      </p>

      <p className="leading-relaxed mb-4">
        در این دوره، شرکت‌کنندگان از مرحله شناسایی بازارهای هدف و فرصت‌های
        تجاری تا مذاکره، انعقاد قرارداد، حمل‌ونقل بین‌المللی، تأمین ارز،
        مدیریت ریسک و دریافت وجوه بین‌المللی با تمامی مراحل تجارت خارجی
        آشنا می‌شوند.
      </p>

      <p className="leading-relaxed mb-8">
        محتوای دوره بر اساس استانداردهای روز تجارت بین‌الملل و نیازهای
        فعالان اقتصادی تدوین شده و با ارائه مثال‌ها و سناریوهای عملی،
        شرکت‌کنندگان را برای ورود حرفه‌ای به بازارهای بین‌المللی و توسعه
        فعالیت‌های صادراتی و وارداتی آماده می‌کند.
      </p>

      <h2 className="font-bold text-2xl text-[#000080] mb-4">
        چرا آموزشگاه بین‌المللی بشارت؟
      </h2>

      <p className="leading-relaxed mb-4">
        آموزشگاه بین‌المللی بشارت با رویکرد توسعه دانش تخصصی، مهارت‌آموزی
        و توانمندسازی فعالان اقتصادی، بستری برای یادگیری مهارت‌های کاربردی
        در حوزه کسب‌وکار و تجارت بین‌الملل فراهم کرده است.
      </p>

      <p className="leading-relaxed mb-8">
        هدف ما ارائه آموزش‌هایی متناسب با نیازهای واقعی بازار، توسعه
        توانمندی‌های حرفه‌ای و آماده‌سازی علاقه‌مندان برای حضور مؤثر در
        عرصه تجارت داخلی و بین‌المللی است.
      </p>

      <h2 className="font-bold text-2xl text-[#000080] mb-4">
        چرا این دوره متفاوت است؟
      </h2>

      <p className="leading-relaxed mb-4">
        بسیاری از دوره‌های بازرگانی فقط مفاهیم کلی صادرات و واردات را آموزش
        می‌دهند؛ اما در فضای واقعی تجارت، دانستن مفاهیم کافی نیست.
      </p>

      <p className="leading-relaxed mb-3">
        در این دوره یاد می‌گیرید:
      </p>

      <ul className="list-disc pr-6 space-y-2 leading-relaxed mb-4">
        <li>چطور بازار هدف را انتخاب کنید.</li>
        <li>چطور خریدار خارجی پیدا کنید.</li>
        <li>
          چطور قیمت، ریسک، حمل، بیمه و پرداخت را مدیریت کنید.
        </li>
        <li>
          چطور در قراردادهای بین‌المللی گرفتار بندهای خطرناک نشوید.
        </li>
        <li>
          چطور بین روش‌های پرداخت، اینکوترمز، مسیر حمل و تأمین ارز تصمیم
          درست بگیرید.
        </li>
        <li>
          چطور یک معامله خارجی را از مذاکره تا دریافت وجه مدیریت کنید.
        </li>
      </ul>

      <p className="leading-relaxed mb-4">
        این دوره دقیقاً برای همین نیازها طراحی شده است؛ برای تبدیل دانش
        پراکنده به یک مهارت اجرایی و قابل استفاده در بازار واقعی.
      </p>

      <p className="font-bold text-[#D4AF37] text-lg mb-8">
        از همین حالا برای تجارت کسب‌وکارتان اقدام کنید.
      </p>

      <h2 className="font-bold text-2xl text-[#000080] mb-4">
        بعد از پایان دوره چه چیزی به دست می‌آورید؟
      </h2>

      <p className="leading-relaxed mb-4">
        در پایان این دوره، شما فقط با مفاهیم تجارت بین‌الملل آشنا نیستید؛
        بلکه می‌توانید یک معامله خارجی را با دید حرفه‌ای تحلیل، طراحی و
        مدیریت کنید.
      </p>

      <p className="leading-relaxed mb-3">
        شما یاد می‌گیرید:
      </p>

      <ul className="list-disc pr-6 space-y-2 leading-relaxed mb-8">
        <li>
          چگونه بازارهای هدف را شناسایی و فرصت‌های صادراتی را ارزیابی کنید.
        </li>
        <li>
          چگونه استراتژی ورود به بازار خارجی را متناسب با محصول، صنعت و
          ظرفیت کسب‌وکار خود طراحی کنید.
        </li>
        <li>
          با چه روش‌هایی مشتریان و شرکای تجاری بین‌المللی پیدا کنید.
        </li>
        <li>
          قواعد Incoterms 2020 را در معاملات واقعی به‌درستی به کار بگیرید.
        </li>
        <li>
          چگونه روش حمل‌ونقل، بیمه، مسیر لجستیک و اسناد موردنیاز هر معامله
          را تحلیل کنید.
        </li>
        <li>
          با روش‌های پرداخت بین‌المللی، اعتبار اسنادی، وصول اسنادی و
          پیش‌پرداخت آشنا شوید.
        </li>
        <li>
          ریسک‌های ارزی، بانکی، حقوقی، عملیاتی و قراردادی را بهتر تشخیص دهید.
        </li>
        <li>
          قراردادهای بین‌المللی را آگاهانه‌تر بررسی و مذاکره کنید.
        </li>
        <li>
          هزینه‌ها، زمان و ریسک معاملات خارجی را بهتر مدیریت کنید.
        </li>
        <li>
          با اعتمادبه‌نفس بیشتری وارد فضای واقعی تجارت جهانی شوید.
        </li>
      </ul>

      <h2 className="font-bold text-2xl text-[#000080] mb-6">
        سرفصل‌های دوره
      </h2>

      <div className="space-y-6">
        <div className="rounded-2xl border border-[#D4AF37]/30 p-5 shadow-sm">
          <h3 className="font-bold text-lg text-[#000080] mb-3">
            ماژول اول: نقشه راه تجارت بین‌الملل و فرصت‌های بازار جهانی
          </h3>
          <p className="leading-relaxed">
            در این بخش با ساختار تجارت جهانی، فرصت‌های صادرات و واردات،
            ریسک‌های تجارت بین‌الملل و طراحی استراتژی ورود به بازارهای
            خارجی آشنا می‌شوید. هدف این ماژول این است که بتوانید تجارت
            خارجی را از نگاه کلان، رقابتی و مدیریتی تحلیل کنید.
          </p>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/30 p-5 shadow-sm">
          <h3 className="font-bold text-lg text-[#000080] mb-3">
            ماژول دوم: تحقیقات بازار و شناسایی مشتریان بین‌المللی
          </h3>
          <p className="leading-relaxed">
            در این ماژول یاد می‌گیرید چطور بازار هدف مناسب را انتخاب کنید،
            محصولات دارای مزیت صادراتی را شناسایی کنید، رقبا و روندهای
            جهانی را بررسی کنید و به سراغ مشتریان و خریداران بین‌المللی بروید.
          </p>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/30 p-5 shadow-sm">
          <h3 className="font-bold text-lg text-[#000080] mb-3">
            ماژول سوم: Incoterms 2020 و مدیریت تعهدات تجاری
          </h3>
          <p className="leading-relaxed">
            در این بخش با قواعد اینکوترمز 2020، تقسیم مسئولیت‌ها، هزینه‌ها
            و ریسک‌ها میان خریدار و فروشنده آشنا می‌شوید. همچنین یاد می‌گیرید
            در هر معامله، اینکوترمز مناسب را انتخاب کنید و اثر آن را بر قیمت،
            حمل، بیمه و مسئولیت‌ها بسنجید.
          </p>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/30 p-5 shadow-sm">
          <h3 className="font-bold text-lg text-[#000080] mb-3">
            ماژول چهارم: لجستیک، حمل‌ونقل و زنجیره تأمین بین‌المللی
          </h3>
          <p className="leading-relaxed">
            در این بخش روش‌های حمل‌ونقل بین‌المللی، انتخاب مسیر و شیوه حمل،
            مدیریت هزینه‌های لجستیک، اسناد حمل و فرآیندهای عملیاتی بررسی
            می‌شود. این ماژول برای کسانی که می‌خواهند هزینه و ریسک حمل را
            حرفه‌ای مدیریت کنند بسیار کلیدی است.
          </p>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/30 p-5 shadow-sm">
          <h3 className="font-bold text-lg text-[#000080] mb-3">
            ماژول پنجم: بیمه‌های بازرگانی و مدیریت ریسک
          </h3>
          <p className="leading-relaxed">
            در تجارت بین‌الملل، یک اشتباه در بیمه یا پوشش ریسک می‌تواند
            هزینه‌های سنگینی ایجاد کند. در این ماژول با انواع بیمه‌های حمل
            و تجارت، پوشش خسارت‌ها، مدیریت ریسک‌های تجاری و نمونه پرونده‌های
            واقعی آشنا می‌شوید.
          </p>
        </div>
      </div>
    </div>
  );
};

export default IntroInternationalTrade;
