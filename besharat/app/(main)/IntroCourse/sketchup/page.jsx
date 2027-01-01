import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const IntroSketchUp = () => {
  return (
    <div dir="rtl" className="bg-white p-6 text-[#1A1A2E]">
      <div className="container mx-auto mb-12 flex flex-col items-center gap-10 p-4 md:flex-row md:justify-between">

        {/* معرفی دوره */}
        <div className="w-full flex-1 p-2">
          <h1 className="mb-12 text-center text-3xl font-black text-[#000080]">
            آموزش تخصصی SketchUp و V-Ray
          </h1>

          <div className="flex w-full justify-around gap-4">
            <div className="flex flex-col items-center gap-2 text-center">
              <ClockIcon className="h-12 w-12 text-[#D4AF37]" />
              <p className="font-bold text-[#1A1A2E]">۱۰۰ ساعت</p>
              <span className="text-sm text-gray-500">مدت دوره</span>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <PresentationChartLineIcon className="h-12 w-12 text-[#D4AF37]" />
              <p className="font-bold text-[#1A1A2E]">آموزش تخصصی</p>
              <span className="text-sm text-gray-500">مدل‌سازی و رندرینگ</span>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <AcademicCapIcon className="h-12 w-12 text-[#D4AF37]" />
              <p className="font-bold text-[#1A1A2E]">فنی و حرفه‌ای</p>
              <span className="text-sm text-gray-500">مطابق استاندارد</span>
            </div>
          </div>
        </div>

        {/* ویدئوی معرفی */}
        <div className="w-full overflow-hidden rounded-3xl border-2 border-[#D4AF37]/30 shadow-lg md:w-[600px]">
          <video
            src="https://besharatacademy.com/media/videos/"
            controls
            preload="metadata"
            className="w-full rounded-3xl"
          />
        </div>
      </div>

      {/* محتوای دوره */}
      <div className="mx-auto max-w-7xl space-y-5 text-justify leading-9">

        <p>
          دوره آموزشی SketchUp یک دوره ۱۰۰ ساعته است که مدت آن مطابق
          استاندارد سازمان آموزش فنی و حرفه‌ای کشور تعیین شده است. این دوره
          با هدف آموزش تخصصی مدل‌سازی سه‌بعدی و رندرینگ با نرم‌افزار
          SketchUp و موتور رندر V-Ray طراحی شده و برای افرادی مناسب است که
          می‌خواهند ایده‌های خود را به مدل‌های دقیق و تصاویر واقع‌گرایانه
          تبدیل کنند. SketchUp به دلیل محیط ساده و سرعت بالا در مدل‌سازی،
          در معماری، طراحی داخلی، طراحی منظر و طراحی مبلمان کاربرد گسترده‌ای
          دارد.
        </p>

        <p>
          در بخش اول این دوره، دانشجویان با محیط نرم‌افزار، تنظیم واحدها و
          اصول ترسیم دقیق آشنا می‌شوند. آن‌ها می‌آموزند که چگونه با ابزارهایی
          مانند Push/Pull، Follow Me، Move، Rotate و Offset، ترسیم‌های
          دوبعدی را به احجام سه‌بعدی تبدیل کنند. همچنین، روش سازمان‌دهی مدل
          با Group، Component و Tag، وارد کردن نقشه‌های AutoCAD و
          مدل‌سازی اجزای ساختمان مانند دیوار، بازشو، پله و سقف در این بخش
          آموزش داده می‌شود.
        </p>

        <p>
          بخش دوم دوره به مباحث پیشرفته‌تر اختصاص دارد. در این بخش،
          دانشجویان با مدل‌سازی سطوح و توپوگرافی به کمک Sandbox، ویرایش
          احجام با Solid Tools، ساخت کامپوننت‌های پویا (Dynamic Components)
          و استفاده از افزونه‌های کاربردی آشنا می‌شوند. ایجاد برش با
          Section Plane، تنظیم صحنه‌ها (Scenes) و تهیه شیت‌های ارائه در
          LayOut نیز از دیگر مباحث این بخش است. در ادامه، متریال‌دهی،
          نورپردازی طبیعی و مصنوعی، استفاده از HDRI، تنظیم دوربین و گرفتن
          خروجی باکیفیت با V-Ray آموزش داده می‌شود.
        </p>

        <p>
          در نهایت، دانشجویان آموخته‌های خود را در پروژه‌های عملی به کار
          می‌گیرند. این پروژه‌ها شامل مدل‌سازی و رندر یک فضای داخلی، طراحی
          نما و محوطه یک ساختمان و آماده‌سازی شیت‌های نهایی برای ارائه به
          کارفرما است. این تمرین‌ها به دانشجویان کمک می‌کنند تا فرآیند
          اجرای یک پروژه را از مدل‌سازی اولیه تا ارائه نهایی تجربه کنند.
        </p>

        <p>
          دانشجویان با گذراندن دوره آموزشی SketchUp و V-Ray، مهارت لازم
          برای مدل‌سازی سه‌بعدی، طراحی فضاهای معماری و تهیه رندرهای
          واقع‌گرایانه را کسب می‌کنند. این مهارت‌ها می‌توانند زمینه فعالیت
          در دفاتر معماری، شرکت‌های طراحی داخلی و پروژه‌های آزاد را فراهم
          کنند و به آن‌ها در ارائه حرفه‌ای ایده‌های طراحی کمک کنند.
        </p>

      </div>
    </div>
  );
};

export default IntroSketchUp;
