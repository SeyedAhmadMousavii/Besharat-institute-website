
"use client";

import {
  ComputerDesktopIcon,
  CalculatorIcon,
  BuildingOffice2Icon,
  BriefcaseIcon,
  SparklesIcon,
  CpuChipIcon,
} from "@heroicons/react/24/outline";

import SpecialityItem from "./item";

const specialities = [
  {
    title: "فناوری اطلاعات",
    href: "/courses#it",
    icon: ComputerDesktopIcon,
    description: "برنامه‌نویسی و مهارت‌های کامپیوتری",
  },
  {
    title: "حسابداری",
    href: "/courses#accounting",
    icon: CalculatorIcon,
    description: "آموزش حسابداری و امور مالی",
  },
  {
    title: "معماری",
    href: "/courses#architecture",
    icon: BuildingOffice2Icon,
    description: "نقشه‌کشی و طراحی معماری",
  },
  {
    title: "مدیریت ارشد کسب و کار MBA / توسعه فردی",
    href: "courses#business-development",
    icon: BriefcaseIcon,
    description: "مدیریت، بازارهای مالی و کسب‌وکار",
  },
  {
    title: "تحلیلگر بازارهای مالی بین الملل",
    href: "/courses#financial-markets",
    icon: SparklesIcon,
    description: "آموزش جامع فارکس و ارز دیجیتال",
  },
  {
    title: "هوش مصنوعی",
    href: "/courses#ai",
    icon: CpuChipIcon,
    description: "یادگیری ابزارها و فناوری‌های هوشمند",
  },
];

const Speciality = () => {
  return (
    <section className="w-full py-8 md:py-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-10">
          <span className="inline-block text-sm font-bold text-[#B89635] mb-3">
            مسیر یادگیری شما
          </span>

          <h2 className="text-2xl md:text-3xl font-black text-[#000080]">
            دسته‌بندی دپارتمان ها
          </h2>

          <p className="text-gray-500 text-sm md:text-base mt-3">
            مسیر مورد علاقه خود را انتخاب کنید و یادگیری را شروع کنید.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {specialities.map((item) => (
            <SpecialityItem
              key={item.href}
              title={item.title}
              href={item.href}
              description={item.description}
              icon={
                <item.icon className="w-8 h-8 md:w-10 md:h-10" />
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speciality;
