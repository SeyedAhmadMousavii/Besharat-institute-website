
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

const images = Array.from({ length: 14 }, (_, index) => ({
  src: `/assets/gallery/${index + 1}.webp`,
  alt: `Besharat Academy Gallery ${index + 1}`,
}));

export default function PhotoGallery() {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    const amount = sliderRef.current.clientWidth * 0.8;

    sliderRef.current.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const items = slider.querySelectorAll("[data-gallery-item]");

    if (!items.length) return;

    const sliderCenter =
      slider.getBoundingClientRect().left + slider.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.left + rect.width / 2;
      const distance = Math.abs(sliderCenter - itemCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  const goToImage = (index) => {
    const item = sliderRef.current?.querySelectorAll(
      "[data-gallery-item]"
    )[index];

    item?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <section className="w-full py-12 px-4" dir="ltr">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-7">
          <div>
            <span className="text-sm font-bold tracking-wider text-[#D4AF37]">
              BESHARAT GALLERY
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-[#000080] mt-2">
              Photo Gallery
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Explore our moments and activities
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll("prev")}
              aria-label="Previous images"
              className="w-10 h-10 rounded-full border border-[#D4AF37] text-[#000080] hover:bg-[#000080] hover:text-white transition flex items-center justify-center"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scroll("next")}
              aria-label="Next images"
              className="w-10 h-10 rounded-full bg-[#000080] text-white hover:bg-[#D4AF37] hover:text-[#000080] transition flex items-center justify-center"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 scrollbar-hide"
        >
          {images.map((image, index) => (
            <div
              key={image.src}
              data-gallery-item
              className="relative flex-none w-[90%] sm:w-[70%] md:w-[55%] lg:w-[48%] aspect-video overflow-hidden rounded-2xl snap-center shadow-lg group bg-gray-100"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 48vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={index < 2}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

              <span className="absolute bottom-4 left-4 text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition">
                {String(index + 1).padStart(2, "0")} / 14
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 mt-5">
          <div className="flex justify-center gap-1.5 flex-wrap max-w-full">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToImage(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-7 bg-[#D4AF37]"
                    : "w-2 bg-gray-300 hover:bg-[#000080]"
                }`}
              />
            ))}
          </div>

          <span className="text-xs text-gray-500">
            {activeIndex + 1} / {images.length}
          </span>
        </div>
      </div>
    </section>
  );
}
