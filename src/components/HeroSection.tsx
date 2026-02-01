"use client";

import type { RootState } from "@/store";
import { useSelector } from "react-redux";
import { placeholderHeroSlides } from "@/lib/placeholder-data";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function HeroSection({ minimal = false }: { minimal?: boolean }) {
  const t = useTranslations("hero");
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = placeholderHeroSlides;
  const { heroGlow } = useSelector((state: RootState) => state.ui as { heroGlow: number });
  const glow = heroGlow;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#1A100B]">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
        >
          {/* 1. CLEAN IMAGE LAYER (Visible when glow -> 0) */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
            style={{
              backgroundImage: `url(${slide.backgroundImage})`,
              opacity: Math.max(0, 1 - glow),
            }}
          />

          {/* 2. EFFECT LAYER (Visible when glow -> 1) */}
          <div
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: glow }}
          >
            <div className="absolute inset-0 bg-[#1A100B]" />
            <div
              className="absolute inset-0 bg-cover bg-center mix-blend-luminosity"
              style={{
                backgroundImage: `url(${slide.backgroundImage})`,
                opacity: 0.4
              }}
            ></div>

            <div className="absolute inset-0 bg-[#2A1810]/70 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A100B] via-transparent to-[#1A100B] opacity-80" />
            <div className="absolute inset-0 bg-[#5D3A2C]/20 mix-blend-overlay" />
          </div>
        </div>
      ))}

      {!minimal && (
        <div className="relative z-10 w-full h-full">
          <div className="container mx-auto h-full flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.5fr] gap-0 items-center w-full px-6">
              <div className="text-white space-y-6 md:space-y-10 animate-fade-in-up md:translate-x-[150px] md:ml-48 lg:ml-72 xl:ml-[424px] text-center md:text-left">
                <div className="space-y-4 md:space-y-6">
                  <h1
                    className="
                                    text-[28px]
                                    md:text-[40px]
                                    font-bold
                                    leading-[1.2]
                                    tracking-[-0.01em]
                                    text-white
                                    drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]
  "
                  >
                    {t(`slides.${currentSlide}.title`)}
                  </h1>
                  <p
                    className="
                                        text-[16px]
                                        md:text-[18px]
                                        leading-[24px]
                                        md:leading-[28px]
                                        text-white/90
                                        font-medium
                                        max-w-2xl
                                        lg:max-w-3xl
                                        drop-shadow-md
                                        mx-auto md:mx-0
                                    "
                  >
                    {t(`slides.${currentSlide}.description`)}
                  </p>
                </div>
                <div className="flex justify-center md:justify-start">
                  <button
                    className="
                                    w-[140px] md:w-[161px]
                                    h-[50px] md:h-[61px]
                                    bg-white
                                    text-[#1A100B]
                                    rounded-md
                                    text-[14px] md:text-[16px]
                                    font-semibold
                                    flex items-center justify-center
                                    hover:bg-gray-100
                                    transition-all duration-300
                                    shadow-[0_20px_40px_rgba(0,0,0,0.45)]
                                    hover:scale-105
                                    active:scale-95
                                    border-b-4 border-gray-300
                                    ring-0 outline-none
                                "
                  >
                    {t("readMore")}
                  </button>
                </div>
              </div>

              <div className="hidden lg:flex justify-end relative items-center">
                <div className="relative w-[410px] aspect-square bg-[#643F2E] overflow-hidden rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.5)] group">
                  <img
                    src={slides[currentSlide]?.personImage}
                    alt="Professional Legal Expert"
                    className="relative z-20 w-full h-full object-cover grayscale brightness-110 contrast-125 transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://via.placeholder.com/600x800/8B6F47/FFFFFF?text=Legal+Expert";
                    }}
                  />
                  <div className="absolute inset-0 bg-[#5D3A2C]/20 mix-blend-overlay pointer-events-none z-30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A100B]/40 via-transparent to-transparent pointer-events-none z-30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {!minimal && (
        <div className="absolute left-10 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center">
          <button
            onClick={prevSlide}
            className="
                    mb-3
                    h-50 w-10
                    flex items-center justify-center
                    text-white/60 hover:text-white
                    transition-colors
                    hover:bg-white/10
                    rounded-full
                    cursor-pointer
                "
            aria-label="Previous slide"
          >
            <svg
              width="10"
              color="white"
              height="17"
              viewBox="0 0 10 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="block"
            >
              <path
                d="M9.57589 1.00446C9.6875 1.11606 9.7433 1.24441 9.7433 1.3895C9.7433 1.53459 9.6875 1.66294 9.57589 1.77454L2.99665 8.35379L9.57589 14.933C9.6875 15.0446 9.7433 15.173 9.7433 15.3181C9.7433 15.4632 9.6875 15.5915 9.57589 15.7031L8.73884 16.5402C8.62723 16.6518 8.49888 16.7076 8.3538 16.7076C8.20871 16.7076 8.08036 16.6518 7.96875 16.5402L0.167411 8.73883C0.055804 8.62722 3.72529e-07 8.49887 3.72529e-07 8.35379C3.72529e-07 8.2087 0.055804 8.08035 0.167411 7.96874L7.96875 0.167401C8.08036 0.0557934 8.20871 -1.0252e-05 8.3538 -1.0252e-05C8.49888 -1.0252e-05 8.62723 0.0557934 8.73884 0.167401L9.57589 1.00446Z"
                fill="currentColor"
              />
            </svg>
          </button>

          <div className="flex flex-col items-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 rounded-full border border-white transition-all duration-300 ${index === currentSlide ? "bg-white" : "bg-transparent"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
