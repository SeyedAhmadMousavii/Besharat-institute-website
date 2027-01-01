import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const Introcryptocurrency3 = () => {
  return (
    <div className="text-[#1A1A2E] p-6 bg-white">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center text-[#000080]">
            معامله‌گری ارزهای دیجیتال
          </h1>

          <div className="flex justify-around w-full">
            <div className="flex-col justify-between align-middle m-auto">
              <ClockIcon className="text-[#D4AF37] w-12" />
              <p className="text-[#1A1A2E]">48 ساعت</p>
            </div>

            <div className="flex-col justify-between align-middle m-auto">
              <PresentationChartLineIcon className="text-[#D4AF37] w-12" />
              <p className="text-[#1A1A2E]">24 جلسه</p>
            </div>

            <div className="flex-col justify-between align-middle m-auto">
              <AcademicCapIcon className="text-[#D4AF37] w-12 flex justify-center m-auto" />
              <p className="ml-1 text-[#1A1A2E]">گواهینامه رسمی</p>
            </div>
          </div>
        </div>

        <div className="md:w-[600px] rounded-3xl shadow-lg border-2 border-[#D4AF37]/30">
          <video
            src="https://besharatacademy.com/media/videos/digital.mp4"
            controls
            className="w-full rounded-3xl"
          ></video>
        </div>
      </div>

      <p className="leading-relaxed mb-2">
        دوره «معامله‌گری ارزهای دیجیتال» آموزشگاه بین‌المللی بشارت، یک برنامه آموزشی جامع و کاربردی است که مطابق با استانداردهای سازمان آموزش فنی و حرفه‌ای کشور برگزار می‌شود. در این دوره، مهارت‌های لازم برای تحلیل بازار، تصمیم‌گیری آگاهانه و انجام معاملات در بازار رمزارزها به‌صورت گام‌به‌گام آموزش داده می‌شود.
      </p>

      <p className="leading-relaxed mb-2">
        در ابتدای دوره، مفاهیم پایه‌ای مانند بلاکچین، بیت‌کوین، آلت‌کوین‌ها و استیبل‌کوین‌ها به زبان ساده معرفی می‌شوند. سپس شرکت‌کنندگان با انواع کیف پول‌های دیجیتال، نحوه کار با صرافی‌ها، ثبت سفارش، انتقال امن دارایی‌ها و روش‌های شناسایی و پیشگیری از کلاهبرداری‌های رایج آشنا خواهند شد.
      </p>

      <p className="leading-relaxed mb-2">
        تحلیل تکنیکال، تحلیل فاندامنتال و روان‌شناسی بازار، سه محور اصلی این دوره هستند. هنرجویان خواندن نمودارها، شناسایی روندها و الگوهای قیمتی، کار با اندیکاتورها، ارزیابی پروژه‌های رمزارزی و بررسی اخبار و رویدادهای اثرگذار بر بازار را به‌صورت عملی تمرین می‌کنند.
      </p>

      <p className="leading-relaxed mb-2">
        آشنایی با سبک‌های مختلف معامله‌گری از جمله اسکالپ، معاملات روزانه، سوئینگ و پوزیشن تریدینگ، بخش دیگری از آموزش‌هاست. شرکت‌کنندگان یاد می‌گیرند سبک معاملاتی متناسب با شخصیت و زمان خود را انتخاب کنند، حجم معاملات و حد ضرر را تعیین کرده و با رعایت اصول مدیریت سرمایه و ریسک، معاملات خود را برنامه‌ریزی کنند.
      </p>

      <p className="leading-relaxed mb-2">
        این دوره با تدریس اساتید باتجربه و دارای کارت مربیگری رسمی برگزار می‌شود. جلسات آموزشی ترکیبی از مباحث تئوری، تمرین‌های عملی و بررسی نمونه‌های واقعی بازار هستند. همچنین شرکت‌کنندگان در طول دوره از پشتیبانی علمی مستمر برخوردار خواهند بود.
      </p>

      <p className="leading-relaxed mb-2">
        در پایان دوره، شرکت‌کنندگان مهارت تحلیل بازار، ارزیابی فرصت‌های معاملاتی و تدوین استراتژی معاملاتی شخصی را کسب می‌کنند. همچنین پس از قبولی در آزمون سازمان آموزش فنی و حرفه‌ای کشور، گواهینامه رسمی مهارت دریافت خواهند کرد.
      </p>

      <p className="leading-relaxed mb-2">
        اگر به دنبال یادگیری اصولی و حرفه‌ای معامله‌گری ارزهای دیجیتال هستید، این دوره می‌تواند نقطه آغاز مسیر آموزشی شما در بازار رمزارزها باشد.
      </p>

      <p className="leading-relaxed text-sm font-bold text-red-700 mt-4">
        توجه: معامله‌گری ارزهای دیجیتال با ریسک از دست رفتن بخشی یا تمام سرمایه همراه است. آموزش‌های این دوره به معنای تضمین سود یا موفقیت در معاملات نیست.
      </p>
    </div>
  );
};

export default Introcryptocurrency3;
