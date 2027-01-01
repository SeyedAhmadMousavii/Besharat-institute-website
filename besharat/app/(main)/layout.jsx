
import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { T } from "@/components/i18n";
import ConsultationForm from "./ConsultationForm/page";

export default function MainLayout({ children }) {
  const whatsappNumber = "989302758881";
  const message = encodeURIComponent(
    "سلام، وقت بخیر. برای دریافت اطلاعات و راهنمایی با شما تماس گرفتم."
  );

  return (
    <div dir="rtl">
      <Header />

      <div className="mx-auto max-w-full">
        {children}
      </div>
    <ConsultationForm />
      <Footer />

      {/* دکمه شناور واتساپ */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ارتباط با ما در واتساپ"
        title="ارتباط با ما در واتساپ"
        className="fixed bottom-24 md:bottom-5 left-5 z-[999] group flex items-center justify-center  w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-[0_5px_20px_rgba(37,211,102,0.4)] hover:bg-[#1ebe5d] hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-8 h-8 md:w-9 md:h-9"
        >
          <path d="M16.02 3C8.85 3 3.02 8.78 3.02 15.9c0 2.28.61 4.5 1.77 6.44L3 29l6.86-1.79a13.1 13.1 0 0 0 6.16 1.53h.01c7.16 0 13-5.79 13-12.9 0-3.45-1.36-6.7-3.82-9.15A12.95 12.95 0 0 0 16.02 3zm0 23.55h-.01a10.9 10.9 0 0 1-5.54-1.5l-.4-.24-4.07 1.06 1.09-3.95-.26-.41a10.68 10.68 0 0 1-1.66-5.61c0-5.98 4.89-10.84 10.88-10.84 2.9 0 5.63 1.13 7.68 3.18a10.75 10.75 0 0 1 3.19 7.66c0 5.98-4.89 10.85-10.9 10.85zm5.97-8.12c-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.16-.22.32-.85 1.07-1.04 1.29-.19.21-.38.24-.71.08-.33-.16-1.4-.51-2.67-1.63-.99-.88-1.66-1.97-1.85-2.3-.19-.32-.02-.49.14-.65.15-.14.33-.38.49-.57.16-.19.22-.32.33-.54.11-.21.06-.4-.03-.56-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7 0 1.59 1.17 3.13 1.33 3.35.16.21 2.3 3.49 5.58 4.89.78.33 1.39.53 1.86.68.78.25 1.49.22 2.05.13.63-.1 1.95-.8 2.22-1.57.27-.78.27-1.44.19-1.58-.08-.14-.3-.22-.63-.38z" />
        </svg>

        <span className="absolute left-full ml-3 whitespace-nowrap rounded-lg bg-[#000080] px-3 py-2 text-xs font-bold text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 shadow-lg">
          <T>پیام در واتساپ</T>
        </span>
      </a>
    </div>
  );
}
