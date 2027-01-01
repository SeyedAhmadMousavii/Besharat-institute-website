import Link from 'next/link';
import Image from 'next/image';

export default function StudyAbroadCard() {
  return (
    <div className="rounded-2xl shadow-xl overflow-hidden mx-4 my-8 bg-white border border-[#E8E8F0]">
      <div className="flex flex-col md:flex-row justify-around">

        <div className="w-full sm:w-[24rem] h-auto md:w-[450px] text-center relative flex justify-center">
          <Image
            src="/assets/InternationalPart.webp"
            alt="شرکت D&T و بروکر TMGM؛ دو بازوی بین‌المللی آموزشگاه بشارت"
            width={600}
            height={400}
            className="rounded-lg object-cover"
          />
        </div>

        <div className="flex-1 p-6 md:p-8 text-[#1A1A2E]">

          <h3 className="text-2xl md:text-4xl font-bold mb-4 text-[#D4AF37] leading-relaxed">
            شرکت D&T و بروکر TMGM
          </h3>

          <p className="text-base md:text-lg font-bold text-[#000080] mb-5">
            دو بازوی بین‌المللی آموزشگاه بشارت
          </p>

          <p className="leading-8 text-justify">
            ورود حرفه‌ای به اقتصاد جهانی دو پایه دارد: ساختار تجاری قانونی
            و دسترسی به یک بروکر بین‌المللی. آموزشگاه بین‌المللی بشارت،
            این دو پایه را با شرکت D&T در سلطنت عمان و همکاری با بروکر
            TMGM فراهم کرده است.
          </p>

          <p className="leading-8 mt-4 text-justify">
            شرکت D&T مسئول خدمات تجاری و بین‌المللی این مجموعه است.
            ثبت شرکت، امور اقامتی، واردات و صادرات، تجارت بین‌الملل و
            اعزام دانشجو در D&T به‌صورت یکپارچه انجام می‌شود. متقاضیان
            برای همه این خدمات با یک مجموعه در ارتباط هستند و روند
            کارشان هماهنگ و منسجم پیش می‌رود.
          </p>

          <p className="leading-8 mt-4 text-justify">
            بروکر TMGM همکار بین‌المللی این مجموعه در بازارهای مالی است.
            TMGM امکان معامله در بازار جفت‌ارزها، فلزات، انرژی، شاخص‌ها،
            سهام و رمزارزها را روی پلتفرم‌های متاتریدر ۴ و متاتریدر ۵
            ارائه می‌کند. هنرجویان در کنار دوره‌های تخصصی فارکس و ارزهای
            دیجیتال، با ابزارها و شرایط واقعی معامله‌گری آشنا می‌شوند.
          </p>

          <div className="mt-6 rounded-xl bg-[#000080]/5 border border-[#D4AF37]/30 p-4 text-center">
            <p className="text-lg md:text-xl font-bold text-[#000080] leading-8">
              بازار جهانی، تخصص ماست.
            </p>
          </div>

          <Link
            href="/internationalPart"
            className="w-full text-center inline-block bg-[#000080] hover:bg-[#B8960F] text-[#D4AF37] hover:text-[#000080] font-bold px-6 py-2.5 rounded-lg transition shadow-md hover:shadow-lg mt-8"
          >
            اطلاعات بیشتر ←
          </Link>

        </div>
      </div>
    </div>
  );
}
