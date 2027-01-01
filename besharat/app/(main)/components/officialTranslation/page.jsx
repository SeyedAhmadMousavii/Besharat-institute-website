import Image from "next/image";
import {
  GlobeAltIcon,
  ShieldCheckIcon,
  DocumentCheckIcon,
  LanguageIcon,
} from "@heroicons/react/24/solid";

const OfficialTranslation = () => {
  const languages = ["انگلیسی", "آلمانی", "فرانسه", "و سایر زبان‌ها"];

  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-white px-5 py-16 md:py-24"
    >

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:grid md:grid-cols-2 md:items-stretch md:gap-14">

          {/* تصویر؛ در موبایل بالای متن */}
          <div className="relative order-1 mx-auto flex w-full max-w-[540px] flex-col md:order-2 md:max-w-none">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#D4AF37]/15 blur-2xl" />
            <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-[#000080]/10 blur-2xl" />

            <div className="relative flex-1 rounded-[2rem] border border-[#D4AF37]/40 bg-gradient-to-br from-[#000080]/5 via-white to-[#D4AF37]/10 p-3">
              <div className="relative h-full min-h-[360px] overflow-hidden rounded-[1.5rem] bg-[#F8F8FC] md:min-h-[650px]">
                <Image
                  src="/assets/OfficialTranslationServicesEmblem.webp"
                  alt="خدمات ترجمه رسمی گواهینامه‌های آموزشگاه بین‌المللی بشارت"
                  fill
                  priority
                  className="object-contain p-5 md:p-8"
                  sizes="(max-width: 768px) 100vw, 540px"
                />

                {/* لایه تزئینی پایین تصویر */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#020621]/90 via-[#020621]/50 to-transparent px-6 pb-7 pt-20">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/20 text-[#D4AF37] backdrop-blur-sm">
                      <DocumentCheckIcon className="h-7 w-7" />
                    </div>

                    <div>
                      <p className="text-lg font-black text-white">
                        خدمات امور بین‌الملل
                      </p>
                      <p className="mt-1 text-sm text-white/75">
                        آموزشگاه بین‌المللی بشارت
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* متن؛ در دسکتاپ سمت راست */}
          <div className="order-2 flex w-full flex-col md:order-1">
            {/* برچسب */}
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-sm font-bold text-[#9A7415]">
              <GlobeAltIcon className="h-5 w-5" />
              خدمات امور بین‌الملل بشارت
            </span>

            {/* عنوان اصلی */}
            <h2 className="text-3xl font-black leading-relaxed text-[#000080] md:text-4xl">
              ترجمه رسمی گواهینامه‌های آموزشگاه بین‌المللی بشارت
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#D4AF37]" />

            {/* بخش اول */}
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#000080]/5 text-[#000080]">
                  <LanguageIcon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-black text-[#000080]">
                  دارالترجمه رسمی
                </h3>
              </div>

              <p className="text-justify text-[15px] leading-9 text-gray-600">
                طبق قوانین کشورها، افرادی که قصد دارند برای مهاجرت از هر نوعی
                (توریستی، تحصیلی، کاری، سرمایه‌گذاری، اسکیلدورکر و ...) اقدام
                کنند، باید مدارک خود را توسط مترجم رسمی در کشور خود ترجمه کنند.
                در بسیاری از موارد، علاوه بر ترجمه و تأیید مترجم رسمی، دریافت
                تأییدیه‌های دادگستری و وزارت امور خارجه نیز مورد نیاز است.
                بنابراین، لازم است مدارک از طریق دارالترجمه‌های رسمی و مطابق
                با الزامات کشور مقصد ترجمه و تأیید شوند.
              </p>
            </div>

            {/* بخش دوم */}
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#A17A17]">
                  <DocumentCheckIcon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-black text-[#000080]">
                  ترجمه رسمی مدارک آموزشگاه بین‌المللی بشارت
                </h3>
              </div>

              <p className="text-justify text-[15px] leading-9 text-gray-600">
                یکی از خدمات ارائه‌شده در بخش امور بین‌الملل آموزشگاه
                بین‌المللی بشارت، پیگیری ترجمه رسمی گواهینامه‌های فنی و حرفه‌ای
                و اخذ تأییدیه‌های دادگستری و وزارت امور خارجه است.
              </p>

              <p className="mt-4 text-justify text-[15px] leading-9 text-gray-600">
                کافی است اصل گواهینامه فارسی صادرشده از سازمان آموزش فنی و
                حرفه‌ای کشور و صفحه اول گذرنامه خود را ارائه دهید تا برای
                ترجمه رسمی گواهینامه به زبان موردنظر اقدام کنید.
              </p>
            </div>

            {/* زبان‌های قابل ترجمه */}
            <div className="mt-8">
              <p className="mb-4 font-black text-[#000080]">
                زبان‌های قابل ترجمه
              </p>

              <div className="flex flex-wrap gap-3">
                {languages.map((language) => (
                  <span
                    key={language}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2.5 text-sm font-bold text-[#8A6816] transition-colors hover:bg-[#D4AF37]/20"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                    {language}
                  </span>
                ))}
              </div>
            </div>

            {/* نکته مهم */}
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#D4AF37]/30 border-r-4 border-r-[#D4AF37] bg-[#F8F8FC] p-5">
              <ShieldCheckIcon className="mt-1 h-6 w-6 shrink-0 text-[#B58A20]" />

              <div>
                <p className="font-black text-[#000080]">
                  نکته مهم درباره تأیید مدارک
                </p>

                <p className="mt-2 text-sm leading-8 text-gray-600">
                  نوع تأییدیه‌های موردنیاز به کشور مقصد و مقررات مربوط به
                  پذیرش مدارک بستگی دارد. پیش از اقدام، شرایط ترجمه و تأیید
                  مدارک خود را بررسی کنید.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OfficialTranslation;
