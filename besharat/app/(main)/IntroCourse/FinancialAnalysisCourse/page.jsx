import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const IntroFundamental = () => {
  return (
    <div className="text-[#1A1A2E] p-6 bg-white">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center text-[#000080]">
            تحلیلگری بنیادی (فاندامنتال)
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
        پشت هر نماد بورسی، یک شرکت واقعی با دارایی، بدهی و سودآوری مشخص قرار دارد. دوره «تحلیلگری بنیادی (فاندامنتال)» آموزشگاه بین‌المللی بشارت به شما می‌آموزد ارزش واقعی شرکت‌ها را بررسی کنید و سهام ارزنده را بر اساس تحلیل و منطق انتخاب کنید. این دوره مطابق با استانداردهای سازمان آموزش فنی و حرفه‌ای کشور برگزار می‌شود.
      </p>

      <p className="leading-relaxed mb-2">
        در آغاز دوره، مفاهیم پایه بازار سرمایه و تأثیر متغیرهای کلان اقتصادی به زبان ساده توضیح داده می‌شود. شرکت‌کنندگان یاد می‌گیرند نرخ بهره، تورم، نرخ ارز، قیمت‌های جهانی و سیاست‌های اقتصادی چگونه بر صنایع مختلف و میزان سودآوری شرکت‌ها تأثیر می‌گذارند.
      </p>

      <p className="leading-relaxed mb-2">
        تحلیل اقتصاد، تحلیل صنعت و تحلیل شرکت، سه محور اصلی این دوره هستند. هنرجویان خواندن و بررسی صورت‌های مالی شامل ترازنامه، صورت سود و زیان و صورت جریان وجوه نقد، محاسبه نسبت‌های مالی و تحلیل گزارش‌های منتشرشده در سامانه کدال را به‌صورت عملی تمرین می‌کنند.
      </p>

      <p className="leading-relaxed mb-2">
        ارزش‌گذاری سهام، بخش مهم دیگری از آموزش‌هاست. در این بخش، روش‌هایی مانند برآورد سود آینده شرکت، بررسی نسبت قیمت به درآمد (P/E)، تنزیل جریان‌های نقدی (DCF) و محاسبه ارزش خالص دارایی‌ها (NAV) آموزش داده می‌شود. همچنین شرکت‌کنندگان با اصول تشکیل سبد سهام و مدیریت ریسک سرمایه‌گذاری آشنا می‌شوند.
      </p>

      <p className="leading-relaxed mb-2">
        این دوره با تدریس اساتید باتجربه و دارای کارت مربیگری رسمی برگزار می‌شود. جلسات آموزشی شامل مباحث تئوری، تمرین‌های عملی و تحلیل شرکت‌های واقعی حاضر در بورس است. شرکت‌کنندگان نیز در طول دوره از پشتیبانی علمی مستمر برخوردار خواهند بود.
      </p>

      <p className="leading-relaxed mb-2">
        در پایان دوره، شرکت‌کنندگان توانایی بررسی و تحلیل صورت‌های مالی، ارزش‌گذاری سهام و تهیه گزارش‌های تحلیلی را کسب می‌کنند. همچنین پس از قبولی در آزمون سازمان آموزش فنی و حرفه‌ای کشور، گواهینامه رسمی مهارت دریافت خواهند کرد.
      </p>

      <p className="leading-relaxed mb-2">
        اگر می‌خواهید سهام شرکت‌ها را با شناخت واقعی از وضعیت مالی، عملکرد و ارزش اقتصادی آن‌ها انتخاب کنید، دوره تحلیلگری بنیادی آموزشگاه بشارت می‌تواند نقطه آغاز مسیر حرفه‌ای شما در بازار سرمایه باشد.
      </p>

      <p className="leading-relaxed text-sm font-bold text-red-700 mt-4">
        توجه: سرمایه‌گذاری در بورس با ریسک همراه است و تحلیل بنیادی به‌تنهایی سودآوری یا بازدهی سرمایه‌گذاری را تضمین نمی‌کند.
      </p>
    </div>
  );
};

export default IntroFundamental;