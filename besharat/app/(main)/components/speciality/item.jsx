
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const SpecialityItem = ({ title, icon, href, description }) => {
  return (
    <Link
      href={href}
      aria-label={`مشاهده دوره‌های ${title}`}
      className="group relative block h-full rounded-2xl md:rounded-3xl"
    >
      <div className="relative h-full min-h-[175px] md:min-h-[205px] overflow-hidden rounded-2xl md:rounded-3xl border border-gray-200/80 bg-white p-5 md:p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#000080]/10">
        
        <div className="absolute -left-10 -top-10 w-32 h-32 rounded-full bg-[#D4AF37]/10 blur-2xl transition-all duration-500 group-hover:scale-150" />

        <div className="relative flex flex-col items-center text-center h-full">
          <div className="flex items-center justify-center w-14 h-14 md:w-[72px] md:h-[72px] rounded-2xl bg-[#000080] text-[#D4AF37] shadow-lg shadow-[#000080]/20 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
            {icon}
          </div>

          <h3 className="mt-4 text-sm md:text-lg font-extrabold text-[#000080]">
            {title}
          </h3>

          <p className="mt-2 text-[11px] md:text-sm leading-6 text-gray-500">
            {description}
          </p>

          <div className="mt-auto pt-4 flex items-center gap-2 text-xs md:text-sm font-bold text-[#B89635] transition-all duration-300 group-hover:gap-3">
            مشاهده دوره‌ها
            <ArrowLeftIcon className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SpecialityItem;
