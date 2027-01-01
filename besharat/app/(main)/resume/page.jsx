
import Image from "next/image";
import Head from "next/head";

const professorsData = [
  {
    id: 1,
    name: "ساناز فراهانی",
    title: "مدیریت مجموعه",
    bio: "کارآفرین برتر در غرب استان تهران با بیش از 26 سال سابقه درخشان در حوزه کامپیوتر، هوش مصنوعی، MBA و ارز دیجیتال",
    image: "/assets/partner/ساناز-فراهانی.webp",
    resume: "/assets/file/ساناز-فراهانی.pdf",
  },
  {
    id: 2,
    name: "ایلیا درخشان",
    title: "مدرس مجموعه",
    bio: "مدرس و تحلیلگر بازارهای مالی بین الملل، فعال در حوزه ارز دیجیتال و ترید، همراه با تدریس دوره جامع MBA ویژه مدیران و کارآفرینان",
    image: "/assets/partner/ایلیا-درخشان.webp",
    resume: "/assets/file/ایلیا-درخشان.pdf",
  },
  {
    id: 3,
    name: "سیداحمد موسوی",
    title: "مدرس مجموعه",
    bio: "مدرس و تحلیلگر بازارهای مالی بین الملل و همچنین مدرس دوره های ICDL، طراحی سایت، برنامه نویسی، فتوشاپ، همراه با تدریس دوره جامع MBA ویژه مدیران و کارآفرینان",
    image: "/assets/partner/سیداحمد-موسوی.webp",
    resume: "/assets/file/سیداحمد-موسوی.pdf",
  },
];

const portfolioData = [
  {
    id: 1,
    img: "/assets/portfolioPic/IMG_5793.webp",
    title: "تصویر برداری",
    href: "https://masomehrezaie021-spec.github.io/tasvir-bardari/",
  },
  {
    id: 2,
    img: "/assets/portfolioPic/michaelnest-icon.webp",
    title: "michaelnest",
    href: "https://jalalvandmichael.github.io/final-project/",
  },
  {
    id: 3,
    img: "/assets/portfolioPic/photo_6012682691322514679_y.webp",
    title: "امیر اسپرت",
    href: "https://amiralishykhy6-hub.github.io/amirsport-bah-bah-/",
  },
  {
    id: 4,
    img: "/assets/portfolioPic/IMG_1839.webp",
    title: "Clash Of Clans",
    href: "https://hoseinashrafirad.github.io/Clash-Companion/",
  },
  {
    id: 5,
    img: "/assets/portfolioPic/photo_6030427718073126343_y.webp",
    title: "همیار آموزگار میخک",
    href: "https://yaserrahnama666-cpu.github.io/Hamyar-Amoozegar-Mikhak/",
  },
  {
    id: 6,
    img: "/assets/portfolioPic/IMG_2500.webp",
    title: "Energ",
    href: "https://hoseinashrafirad.github.io/energy_store/",
  },
];

const ProfessorCard = ({ professor }) => {
  return (
    <div className="mx-auto flex h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-[#E8E8F0] bg-white shadow-lg transition-all duration-300 hover:border-[#D4AF37] hover:shadow-xl">
      <div className="relative h-48 flex-shrink-0 overflow-hidden bg-gradient-to-br from-[#D4AF37] to-[#000080]">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D4AF37] opacity-20" />
        <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-[#000080] opacity-30" />
        <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white opacity-10" />

        <div className="absolute bottom-0 right-0 h-40 w-40">
          <div className="relative h-full w-full">
            <div className="absolute inset-0 rotate-12 rounded-xl bg-[#D4AF37] opacity-20" />
            <div className="absolute inset-0 -rotate-6 rounded-xl bg-[#D4AF37] opacity-30" />

            <div className="absolute inset-2 overflow-hidden rounded-lg bg-[#F8F9FA]">
              <Image
                src={professor.image}
                alt={professor.name}
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 right-[170px] text-right">
          <p className="text-xl font-bold text-white">{professor.title}</p>
        </div>
      </div>

      <div className="flex flex-grow flex-col p-6">
        <h3 className="mb-2 text-xl font-bold leading-tight text-[#000080]">
          {professor.name}
        </h3>

        <p className="mb-2 flex-grow text-right text-sm leading-relaxed text-[#1A1A2E]">
          {professor.bio}
        </p>

        {professor.resume && (
          <div className="mt-auto text-right">
            <a
              href={professor.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#000080] px-4 py-2 text-sm font-medium text-[#ffd700] shadow-md transition-all duration-300 hover:scale-105 hover:bg-[#D4AF37] hover:text-[#000080] hover:shadow-lg"
            >
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707l.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              دانلود رزومه
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

const ProfessorsSection = () => {
  return (
    <>
      <Head>
        <title>اساتید و مربیان مجرب | آموزشگاه بشارت</title>
        <meta
          name="description"
          content="آشنایی با اساتید مجرب آموزشگاه بشارت: ساناز فراهانی (مدیر مجموعه و مدرس)، ایلیا درخشان (مدرس و تحلیلگر بازارهای مالی)، سیداحمد موسوی (مدرس ICDL، طراحی سایت و ارز دیجیتال)"
        />
        <meta
          name="keywords"
          content="اساتید بشارت, ساناز فراهانی, ایلیا درخشان, سیداحمد موسوی, مدرسان, مربیان, رزومه اساتید, اساتید مجرب"
        />
      </Head>

      <main dir="rtl" className="my-3 min-h-screen rounded-2xl bg-[#F8F9FA] py-6">
        <div className="container mx-auto px-2">
          {/* اساتید و مربیان */}
          <section>
            <div className="mb-10 text-center">
              <h1 className="mb-4 text-4xl font-bold text-[#000080]">
                اساتید و مربیان
              </h1>

              <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-[#D4AF37]" />

              <p className="mx-auto mt-4 max-w-4xl text-lg leading-relaxed text-[#1A1A2E]">
                با اساتید مجرب و متخصص ما آشنا شوید. هر کدام با سال‌ها تجربه در
                زمینه‌های تخصصی خود آماده راهنمایی و آموزش هستند.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {professorsData.map((professor) => (
                <ProfessorCard key={professor.id} professor={professor} />
              ))}
            </div>

            <div className="my-16 text-center">
              <p className="text-[#000080]">
                برای اطلاعات بیشتر با ما در ارتباط باشید
              </p>
            </div>
          </section>

          {/* نمونه کارهای کارآموزان */}
          <section className="mt-12 border-t border-[#D4AF37]/30 pt-12">
            <div className="mb-10 text-center">
              <span className="mb-3 inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-bold text-[#987719]">
                دستاوردهای آموزشی
              </span>

              <h2 className="text-3xl font-bold text-[#000080] sm:text-4xl">
                نمونه کارهای کارآموزان
              </h2>

              <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-[#D4AF37]" />

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-[#1A1A2E] sm:text-base">
                بخشی از پروژه‌ها و دستاوردهای هنرجویان و کارآموزان آموزشگاه
                بشارت را مشاهده کنید. این آثار حاصل یادگیری، تمرین و اجرای
                مهارت‌های تخصصی در مسیر آموزش هستند.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 px-2 pb-12 pt-4">
              {portfolioData.map((item) => (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.id}
                  aria-label={`مشاهده نمونه کار ${item.title}`}
                  className="group flex w-36 flex-col items-center rounded-2xl border-2 border-[#E8E8F0] bg-white p-3 shadow-md transition-all duration-300 hover:scale-105 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-[#D4AF37]/20"
                >
                  <div className="relative mb-3 h-24 w-24 overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#F8F9FA] p-1">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="96px"
                      className="rounded-xl object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="text-center text-xs font-bold text-[#000080] transition-colors group-hover:text-[#D4AF37]">
                    {item.title}
                  </h3>

                  <span className="mt-2 text-[10px] font-medium text-slate-400">
                    مشاهده پروژه
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default ProfessorsSection;
