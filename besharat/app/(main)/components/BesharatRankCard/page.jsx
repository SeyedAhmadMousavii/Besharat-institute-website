import Link from 'next/link';
import Image from 'next/image';
import Head from 'next/head';

export default function BesharatRankCard() {
  return (
    <>
      <Head>
        <title>گواهینامه رتبه‌بندی درجه ۱ سطح الف | آموزشگاه بین‌المللی بشارت</title>
        <meta
          name="description"
          content="آموزشگاه بین‌المللی بشارت با بیش از ۲۶ سال سابقه، موفق به دریافت گواهینامه رتبه‌بندی درجه ۱ سطح الف از سازمان آموزش فنی و حرفه‌ای کشور با کسب ۹۷۰ امتیاز شد."
        />
        <meta
          name="keywords"
          content="گواهینامه رتبه بندی درجه ۱ سطح الف, آموزشگاه بشارت, آموزش فنی و حرفه ای, بشارت نوین, ۲۶ سال سابقه, کیفیت آموزش"
        />
      </Head>
      <div className="rounded-2xl shadow-xl overflow-hidden mx-4 my-8 bg-white border border-[#E8E8F0]">
        <div className="flex flex-col-reverse md:flex-row justify-around">
          <div className="flex-1 p-6 md:p-8 text-[#1A1A2E]">
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-[#D4AF37]">
              گواهینامه رتبه‌بندی درجه ۱ سطح الف؛ نشانی از اعتماد و کیفیت
            </h3>

            <p className="leading-relaxed mt-4 text-[#1A1A2E]">
              آموزشگاه بین‌المللی بشارت با بیش از ۲۶ سال سابقه درخشان در عرصه
              آموزش‌های فنی و حرفه‌ای، همواره تلاش کرده است مسیر یادگیری را برای
              هنرجویان خود هموار و مطمئن کند. حاصل این سال‌ها تلاش مستمر، دریافت
              گواهینامه رتبه‌بندی درجه ۱ سطح الف از سازمان آموزش فنی و حرفه‌ای
              کشور است.
            </p>

            <p className="leading-relaxed mt-3 text-[#1A1A2E]">
              بر اساس ارزیابی دقیق این سازمان، آموزشگاه فنی و حرفه‌ای آزاد بشارت
              نوین با کسب ۹۷۰ امتیاز در فرآیند کنترل و تضمین نظام آموزشی، موفق به
              دریافت بالاترین درجه کیفی شد. این امتیاز نتیجه سال‌ها تجربه، کادر
              آموزشی مجرب، فضای آموزشی استاندارد و پایبندی کامل ما به ضوابط و
              معیارهای رسمی کشور است.
            </p>

            <p className="leading-relaxed mt-3 text-[#000080] font-semibold">
              این گواهینامه تضمینی است بر این‌که هنرجویان ما در مسیر یادگیری، در
              کنار آموزشگاهی معتبر و رسمی قرار دارند. ما به این افتخار می‌کنیم،
              اما آن را پایان راه نمی‌دانیم؛ تعهد ما ارتقای مداوم کیفیت آموزش و
              همراهی صادقانه با آینده شغلی شماست.
            </p>

            <p className="leading-relaxed mt-3 text-[#000080] font-semibold">
              بشارت؛ ۲۶ سال تجربه، یک اعتماد ماندگار.
            </p>

            <Link
              href="/aboutUs"
              className="w-full text-center inline-block bg-[#000080] hover:bg-[#B8960F] text-[#D4AF37] hover:text-[#000080] font-bold px-6 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg mt-6"
            >
              مشاهده کامل جزئیات ←
            </Link>
          </div>

          <div className="md:flex w-96 items-center justify-center rounded-l-2xl -mr-8">
            <Image
              src="/assets/firstRank.webp"
              alt="گواهینامه رتبه‌بندی درجه ۱ سطح الف آموزشگاه بین‌المللی بشارت"
              width={384}
              height={300}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </>
  );
}