import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const IntroAI = () => {
  return (
    <div dir="rtl" className="text-[#1A1A2E] p-6 bg-white">
      <div className="p-4 md:flex md:justify-around md:align-middle container mb-12">
        <div className="flex-col justify-center p-2 w-full">
          <h1 className="font-bold text-3xl mb-12 flex justify-center text-[#000080] text-center">
            آموزش ابزارهای هوش مصنوعی
          </h1>

          <div className="flex justify-around w-full text-center gap-2">
            <div className="flex-col justify-between align-middle m-auto">
              <ClockIcon className="text-[#D4AF37] w-12 mx-auto" />
              <p className="text-[#1A1A2E]">24 ساعت</p>
            </div>

            <div className="flex-col justify-between align-middle m-auto">
              <PresentationChartLineIcon className="text-[#D4AF37] w-12 mx-auto" />
              <p className="text-[#1A1A2E]">12 جلسه</p>
            </div>

            <div className="flex-col justify-between align-middle m-auto">
              <AcademicCapIcon className="text-[#D4AF37] w-12 mx-auto" />
              <p className="text-[#1A1A2E]">بدون نیاز به برنامه‌نویسی</p>
            </div>
          </div>
        </div>

        <div className="md:w-[600px] rounded-3xl shadow-lg border-2 border-[#D4AF37]/30">
          <video
            src="https://besharatacademy.com/media/videos/"
            controls
            preload="metadata"
            playsInline
            className="w-full rounded-3xl"
          />
        </div>
      </div>

      <p className="leading-relaxed mb-2 text-justify">
        هوش مصنوعی به یکی از ابزارهای مهم و تأثیرگذار در دنیای امروز تبدیل شده
        است. از تولید متن و تصویر گرفته تا ساخت ویدیو، صدا و موسیقی، ابزارهای
        هوش مصنوعی می‌توانند بسیاری از فعالیت‌های آموزشی، خلاقانه و حرفه‌ای را
        ساده‌تر و سریع‌تر کنند. دوره آموزش ابزارهای هوش مصنوعی با هدف آشنایی
        کاربردی با این فناوری‌ها طراحی شده است و شامل 12 جلسه 2 ساعته، در مجموع
        24 ساعت آموزش است. این دوره برای دانشجویان، طراحان، تولیدکنندگان محتوا،
        کارمندان و صاحبان کسب‌وکار مناسب بوده و برای شرکت در آن نیازی به دانش
        برنامه‌نویسی ندارید.
      </p>

      <p className="leading-relaxed mb-2 text-justify">
        در بخش نخست دوره، با مفاهیم پایه هوش مصنوعی مولد، نحوه عملکرد مدل‌های
        زبانی و توانایی‌ها و محدودیت‌های آن‌ها آشنا می‌شوید. سپس اصول
        پرامپت‌نویسی را یاد می‌گیرید؛ از تعیین نقش، هدف و قالب خروجی گرفته تا
        ارائه نمونه، مشخص‌کردن محدودیت‌ها و اصلاح مرحله‌به‌مرحله پاسخ‌ها.
        همچنین کار با دستیارهای هوشمندی مانند ChatGPT، Claude و Gemini برای
        نگارش متن، ترجمه، خلاصه‌سازی، ایده‌پردازی و تحلیل داده به‌صورت عملی
        آموزش داده می‌شود.
      </p>

      <p className="leading-relaxed mb-2 text-justify">
        در ادامه، با ابزارهای پژوهش و مدیریت منابع آشنا خواهید شد. استفاده از
        Perplexity برای جست‌وجو و پژوهش و کار با اسناد و منابع شخصی در Gemini
        Notebook از جمله مباحث این بخش است. هدف این آموزش‌ها آن است که بتوانید
        برای یافتن اطلاعات، بررسی منابع و انجام فعالیت‌های پژوهشی از هوش
        مصنوعی به شکلی مؤثرتر استفاده کنید.
      </p>

      <p className="leading-relaxed mb-2 text-justify">
        بخش دوم دوره به تولید محتوای بصری اختصاص دارد. در این قسمت، ساخت و
        ویرایش تصویر با ابزارهایی مانند Midjourney، Ideogram و Nano Banana را
        فرا می‌گیرید و با اصول کنترل سبک هنری، نورپردازی، ترکیب‌بندی، جزئیات و
        نسبت تصویر آشنا می‌شوید. این مهارت‌ها به شما کمک می‌کنند تصاویر
        خلاقانه و متناسب با نیازهای شخصی، تبلیغاتی و تجاری تولید کنید.
      </p>

      <p className="leading-relaxed mb-2 text-justify">
        در ادامه، تولید محتوای چندرسانه‌ای را تجربه خواهید کرد. تبدیل متن و
        تصویر به ویدیو با ابزارهایی مانند Runway، Kling و Google Veo، تولید
        گفتار با ElevenLabs و ساخت موسیقی با Suno از مباحث این بخش هستند.
        همچنین یاد می‌گیرید چگونه چند ابزار هوش مصنوعی را در یک فرآیند کاری
        ترکیب کنید تا بتوانید محتوای کامل‌تری با سرعت و کیفیت بالاتر تولید کنید.
      </p>

      <p className="leading-relaxed mb-2 text-justify">
        در پایان دوره، آموخته‌های خود را در قالب پروژه‌های عملی به کار خواهید
        گرفت. تهیه یک گزارش پژوهشی با کمک هوش مصنوعی، طراحی محتوای بصری برای
        یک برند و ساخت یک ویدیوی تبلیغاتی کوتاه همراه با صدا و موسیقی از جمله
        این پروژه‌ها هستند. این تمرین‌ها به شما کمک می‌کنند مهارت‌های کسب‌شده
        را در موقعیت‌های واقعی و متناسب با نیازهای حرفه‌ای خود به کار بگیرید.
      </p>

      <p className="leading-relaxed text-justify">
        در کنار آموزش ابزارها، ارزیابی صحت خروجی‌ها، حفظ حریم خصوصی، رعایت
        حقوق نشر و استفاده مسئولانه از هوش مصنوعی نیز مورد توجه قرار می‌گیرد.
        پس از پایان دوره، می‌توانید متناسب با هر فعالیت ابزار مناسب را انتخاب
        کنید و از هوش مصنوعی برای افزایش بهره‌وری، خلاقیت و کیفیت کارهای خود
        در زمینه تحصیل، تولید محتوا و فعالیت‌های حرفه‌ای بهره ببرید.
      </p>
    </div>
  );
};

export default IntroAI;
