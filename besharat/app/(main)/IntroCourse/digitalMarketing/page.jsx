import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const IntroDigitalMarketing = () => {
  return (
    <div className="text-[#1A1A2E] p-6 bg-white">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center text-[#000080]">
            دوره دیجیتال مارکتینگ
          </h1>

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

      <p className="leading-relaxed mb-4">
        آیا می‌دانید در دنیای امروز، حضور مؤثر در فضای دیجیتال می‌تواند سرنوشت
        رشد و فروش یک کسب‌وکار را تغییر دهد؟
      </p>

      <p className="leading-relaxed mb-4">
        در بازار پررقابت و آنلاین امروز، جایی که مشتریان پیش از هر خریدی
        جست‌وجو، مقایسه و بررسی می‌کنند، تسلط بر دیجیتال مارکتینگ به یک ضرورت
        اساسی برای توسعه کسب‌وکار تبدیل شده است. دوره دیجیتال مارکتینگ در
        آموزشگاه بین‌المللی بشارت فرصتی کاربردی برای یادگیری استراتژی‌های
        بازاریابی آنلاین، مدیریت کمپین‌های دیجیتال، تحلیل رفتار کاربران و
        استفاده مؤثر از ابزارهای تبلیغات و شبکه‌های اجتماعی است. این دوره
        به‌گونه‌ای طراحی شده که مدیران، صاحبان کسب‌وکار و فعالان بازاریابی
        بتوانند با نگاهی ۳۶۰ درجه به مخاطب، کانال‌های دیجیتال و مسیر خرید مشتری،
        حضور آنلاین خود را هدفمندتر کرده و فروش و رشد پایدار ایجاد کنند.
      </p>

      <h2 className="font-bold text-2xl text-[#000080] mt-8 mb-4">
        دوره دیجیتال مارکتینگ چیست؟
      </h2>

      <p className="leading-relaxed mb-4">
        دیجیتال مارکتینگ مجموعه‌ای از روش‌ها و ابزارهای بازاریابی است که از
        بسترهای دیجیتال مانند وب‌سایت‌ها، موتورهای جست‌وجو و شبکه‌های اجتماعی
        برای جذب و تعامل با مشتریان استفاده می‌کند. امروزه این حوزه یکی از
        مهم‌ترین ابزارهای رشد کسب‌وکارها در فضای آنلاین محسوب می‌شود.
      </p>

      <p className="leading-relaxed mb-4">
        این دوره بر موضوعاتی مانند استراتژی‌های بازاریابی دیجیتال، مدیریت
        شبکه‌های اجتماعی، تبلیغات آنلاین و تحلیل داده‌های دیجیتال تمرکز دارد
        و شرکت‌کنندگان می‌آموزند چگونه حضور مؤثری در فضای دیجیتال ایجاد کنند.
        در نتیجه، این دوره برای مدیران، صاحبان کسب‌وکار و فعالان بازاریابی که
        به دنبال توسعه فعالیت‌های آنلاین خود هستند، بسیار مفید است.
      </p>
    </div>
  );
};

export default IntroDigitalMarketing;
