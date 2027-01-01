import Image from "next/image";
import {
  ClockIcon,
  PresentationChartLineIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const IntroRevit = () => {
  return (
    <div dir="rtl" className="bg-white p-6 text-[#1A1A2E]">
      <div className="container mx-auto mb-12 flex flex-col items-center gap-10 p-4 md:flex-row md:justify-between">

        {/* معرفی دوره */}
        <div className="w-full flex-1 p-2">
          <h1 className="mb-12 text-center text-3xl font-black text-[#000080]">
            آموزش تخصصی نرم‌افزار Revit
          </h1>

          <div className="flex w-full justify-around gap-4">
            <div className="flex flex-col items-center gap-2 text-center">
              <ClockIcon className="h-12 w-12 text-[#D4AF37]" />
              <p className="font-bold text-[#1A1A2E]">۹۴ ساعت</p>
              <span className="text-sm text-gray-500">مدت دوره</span>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <PresentationChartLineIcon className="h-12 w-12 text-[#D4AF37]" />
              <p className="font-bold text-[#1A1A2E]">آموزش تخصصی</p>
              <span className="text-sm text-gray-500">مدل‌سازی BIM</span>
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

      {/* معرفی دوره */}
      <div className="mx-auto max-w-7xl space-y-5 leading-9 text-justify">

        <p>
          دوره آموزشی Revit یک دوره ۹۴ ساعته است که مدت آن مطابق استاندارد
          سازمان آموزش فنی و حرفه‌ای کشور تعیین شده است. این دوره با هدف آموزش
          تخصصی مدل‌سازی اطلاعات ساختمان (BIM) با استفاده از نرم‌افزار قدرتمند
          Revit Architecture طراحی شده و برای افرادی مناسب است که می‌خواهند
          مهارت‌های خود را در زمینه طراحی، مدل‌سازی و تهیه نقشه‌های ساختمانی
          ارتقا دهند. Revit یکی از نرم‌افزارهای پرکاربرد صنعت ساختمان است و در
          حوزه‌هایی مانند معماری، سازه، تأسیسات و مدیریت پروژه‌های عمرانی
          کاربرد دارد.
        </p>

        <p>
          در بخش اول این دوره، دانشجویان با مفاهیم پایه BIM، محیط نرم‌افزار و
          اصول مدل‌سازی در Revit آشنا می‌شوند. آن‌ها یاد می‌گیرند چگونه یک
          پروژه را از ابتدا راه‌اندازی کنند، ترازها و محورها را تعریف کنند و
          اجزای اصلی ساختمان مانند دیوار، کف، سقف، ستون، در، پنجره، پله و نرده
          را مدل‌سازی کنند. همچنین با نحوه ایجاد پلان، نما، برش و نماهای
          سه‌بعدی آشنا می‌شوند و می‌آموزند که تغییرات مدل چگونه به‌صورت
          هماهنگ در نقشه‌ها اعمال می‌شود.
        </p>

        <p>
          بخش دوم دوره به آموزش مباحث پیشرفته‌تر Revit اختصاص دارد. در این
          بخش، دانشجویان با ساخت و ویرایش فمیلی‌های پارامتریک، طراحی احجام
          مفهومی (Massing)، مدل‌سازی سایت و توپوگرافی و تعریف متریال‌ها آشنا
          می‌شوند. مباحثی مانند تهیه جداول متره (Schedules)، اندازه‌گذاری و
          حاشیه‌نویسی، شیت‌بندی و خروجی گرفتن از نقشه‌ها و مدیریت فازهای پروژه
          نیز آموزش داده می‌شود. همچنین، کار گروهی با قابلیت Worksharing و
          تبادل اطلاعات با نرم‌افزارهایی مانند AutoCAD و Navisworks در برنامه
          آموزشی قرار دارد.
        </p>

        <p>
          در ادامه، دانشجویان در پروژه‌های عملی و کاربردی شرکت می‌کنند تا
          آموخته‌های خود را در شرایط نزدیک به محیط واقعی کار به کار بگیرند.
          این پروژه‌ها شامل مدل‌سازی کامل یک ساختمان، تهیه نقشه‌های اجرایی،
          تنظیم جداول متره و ارائه نهایی پروژه همراه با رندر و شیت‌های حرفه‌ای
          است.
        </p>

        <p>
          دوره آموزشی Revit به دانشجویان کمک می‌کند تا با ابزارها و
          فرآیندهای BIM آشنا شوند و توانایی اجرای پروژه‌های مدل‌سازی و تهیه
          مستندات ساختمانی را کسب کنند. این مهارت‌ها می‌توانند زمینه فعالیت
          در دفاتر معماری، شرکت‌های مهندسی و پروژه‌های ساختمانی را فراهم کنند
          و گامی مؤثر در مسیر ورود به بازار کار حرفه‌ای باشند.
        </p>

      </div>
    </div>
  );
};

export default IntroRevit;
