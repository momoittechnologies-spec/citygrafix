"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react";
import { getWhatsAppLink } from "@/data/business";

interface SlideData {
  id: string;
  category: string;
  headline: string;
  description: string;
  specNote: string;
  primaryCta: {
    label: string;
    href: string;
    isWhatsApp?: boolean;
  };
  secondaryCta?: {
    label: string;
    href: string;
    isWhatsApp?: boolean;
  };
  desktopImage: string;
  mobileImage: string;
  alt: string;
}

const SLIDES: SlideData[] = [
  {
    id: "brand-intro",
    category: "CITY GRAFIX • KADAPA",
    headline: "Big Ideas. Bold Prints. Made in Kadapa.",
    description:
      "Commercial printing, outdoor hoardings, 3D acrylic signage, A0 CAD plotting, and personalized gifting—crafted in-house since 2014.",
    specNote: "Direct In-House Workshop • Opp. Tirumala Hospital",
    primaryCta: {
      label: "Explore Services",
      href: "/services",
    },
    secondaryCta: {
      label: "Get a Free Quote",
      href: getWhatsAppLink("Hello City Grafix, I would like to get a quote for printing in Kadapa."),
      isWhatsApp: true,
    },
    desktopImage: "/images/hero-slider/slide-1-brand-intro.webp",
    mobileImage: "/images/hero-slider/slide-1-brand-intro-mobile.webp",
    alt: "Commercial wide-format roll printing machine actively printing vivid banner output at City Grafix Kadapa",
  },
  {
    id: "outdoor-advertising",
    category: "OUTDOOR ADVERTISING",
    headline: "Make Your Brand Impossible to Miss.",
    description:
      "Roadside framed hoardings, highway billboards, and double-sided street pole kiosks built with heavy-gauge MS structures.",
    specNote: "340+ GSM Star Flex • Custom Steel Fabrication",
    primaryCta: {
      label: "Explore Outdoor",
      href: "/services/outdoor-advertising-hoardings",
    },
    secondaryCta: {
      label: "Request Hoarding Quote",
      href: getWhatsAppLink("Hello City Grafix, I need a quotation for roadside hoardings / pole kiosk advertising in Kadapa."),
      isWhatsApp: true,
    },
    desktopImage: "/images/hero-slider/slide-2-outdoor-hoardings.webp",
    mobileImage: "/images/hero-slider/slide-2-outdoor-hoardings-mobile.webp",
    alt: "Roadside framed hoarding and street pole kiosk outdoor advertising displays in Kadapa",
  },
  {
    id: "3d-led-signboards",
    category: "ARCHITECTURAL SIGNAGE",
    headline: "Make Your Business Shine.",
    description:
      "Laser-cut 3D acrylic channel letters, halo backlit boards, and storefront fascia engineered with Samsung IP67 waterproof LEDs.",
    specNote: "3-Year LED Warranty • CNC Laser Precision",
    primaryCta: {
      label: "Explore LED Signage",
      href: "/services/3d-led-sign-boards-kadapa",
    },
    secondaryCta: {
      label: "Get Signage Quote",
      href: getWhatsAppLink("Hello City Grafix, I want a quotation for 3D Acrylic LED Signboards for my shop/store."),
      isWhatsApp: true,
    },
    desktopImage: "/images/hero-slider/slide-3-led-signboards.webp",
    mobileImage: "/images/hero-slider/slide-3-led-signboards-mobile.webp",
    alt: "Architectural 3D acrylic laser-cut LED signboards illuminated on commercial storefront",
  },
  {
    id: "cad-jumbo-xerox",
    category: "ENGINEERING PRINTING",
    headline: "Precision Printing for Every Plan.",
    description:
      "High-speed A0–A4 CAD blueprint plotting, municipal sanction maps, and engineering drawings printed to exact 1:100 scale.",
    specNote: "15-Minute Turnaround • Zero Line Blur",
    primaryCta: {
      label: "Explore CAD Plotting",
      href: "/services/jumbo-xerox-kadapa",
    },
    secondaryCta: {
      label: "Get Printing Quote",
      href: getWhatsAppLink("Hello City Grafix, I need CAD blueprint plotting / Jumbo Xerox in Kadapa."),
      isWhatsApp: true,
    },
    desktopImage: "/images/hero-slider/slide-4-cad-plotting.webp",
    mobileImage: "/images/hero-slider/slide-4-cad-plotting-mobile.webp",
    alt: "Professional large-format plotter printing architectural engineering blueprint drawings",
  },
  {
    id: "personalized-gifts",
    category: "CUSTOM GIFTS & FRAMING",
    headline: "Personalized Gifts. Lasting Memories.",
    description:
      "Gallery-grade wall photo frames, heat-reveal magic mugs, DTF printed apparel, and satin photo cushions crafted the same day.",
    specNote: "Same-Day Dispatch • 10% Off for Instagram Followers",
    primaryCta: {
      label: "Explore Custom Gifts",
      href: "/services/personalized-gifts-framing-kadapa",
    },
    secondaryCta: {
      label: "Order on WhatsApp",
      href: getWhatsAppLink("Hello City Grafix, I would like to order personalized photo frames / custom mugs / gifts."),
      isWhatsApp: true,
    },
    desktopImage: "/images/hero-slider/slide-5-personalized-gifts.webp",
    mobileImage: "/images/hero-slider/slide-5-personalized-gifts-mobile.webp",
    alt: "Curated collection of custom wall photo frames, ceramic mugs, photo cushions, and DTF printed gifts",
  },
];

const AUTOPLAY_INTERVAL = 6500;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  const goToNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrent(index);
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      goToNext();
    }, AUTOPLAY_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, prefersReducedMotion, goToNext]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (diff > 40) goToNext();
    else if (diff < -40) goToPrev();
    setTouchStart(null);
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#0B132B] text-white overflow-hidden select-none focus:outline-none"
      aria-roledescription="carousel"
      aria-label="City Grafix Commercial Printing & Signage Showcase"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full h-[500px] sm:h-[560px] md:h-[620px] lg:h-[680px]">
        {SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SLIDES.length}: ${slide.headline}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Desktop Photographic Background */}
              <div className="hidden sm:block absolute inset-0 overflow-hidden">
                <Image
                  src={slide.desktopImage}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="100vw"
                  className={`object-cover object-right md:object-center transition-transform ease-out ${
                    isActive && !prefersReducedMotion ? "scale-100 duration-[6500ms]" : "scale-105 duration-700"
                  }`}
                />
              </div>

              {/* Mobile Dedicated Portrait Crop Background */}
              <div className="block sm:hidden absolute inset-0 overflow-hidden">
                <Image
                  src={slide.mobileImage}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Editorial Directional Scrim */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(11,19,43,0.94) 0%, rgba(11,19,43,0.82) 38%, rgba(11,19,43,0.36) 68%, rgba(11,19,43,0.12) 100%)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/90 via-transparent to-[#0B132B]/40 pointer-events-none" />

              {/* Editorial Content Container */}
              <div className="site-container h-full relative z-20 flex items-center pb-12 sm:pb-8">
                <div className="max-w-2xl xl:max-w-3xl space-y-4 sm:space-y-5">
                  {/* Swiss Hairline Eyebrow */}
                  <div className="flex items-center space-x-3">
                    <span className="h-[2px] w-7 bg-[#F04446] inline-block shrink-0" />
                    <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#FFC83D]">
                      {slide.category}
                    </span>
                  </div>

                  {/* Editorial Display Headline */}
                  <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-heading font-extrabold tracking-[-0.025em] leading-[1.05] text-white">
                    {slide.headline}
                  </h1>

                  {/* Concise Lead Copy */}
                  <p className="text-slate-200 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-normal">
                    {slide.description}
                  </p>

                  {/* Primary + Secondary CTAs */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {slide.primaryCta.isWhatsApp ? (
                      <a
                        href={slide.primaryCta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#F04446] hover:bg-[#D63335] text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg transition-all active:scale-95 flex items-center space-x-2 group"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>{slide.primaryCta.label}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    ) : (
                      <Link
                        href={slide.primaryCta.href}
                        className="bg-[#F04446] hover:bg-[#D63335] text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg transition-all active:scale-95 flex items-center space-x-2 group"
                      >
                        <span>{slide.primaryCta.label}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    )}

                    {slide.secondaryCta &&
                      (slide.secondaryCta.isWhatsApp ? (
                        <a
                          href={slide.secondaryCta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-5 py-3 sm:py-3.5 rounded-lg border border-white/25 backdrop-blur-md transition-all flex items-center space-x-2 active:scale-95"
                        >
                          <MessageCircle className="w-4 h-4 text-[#FFC83D]" />
                          <span>{slide.secondaryCta.label}</span>
                        </a>
                      ) : (
                        <Link
                          href={slide.secondaryCta.href}
                          className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-5 py-3 sm:py-3.5 rounded-lg border border-white/25 backdrop-blur-md transition-all flex items-center space-x-2 active:scale-95"
                        >
                          <span>{slide.secondaryCta.label}</span>
                        </Link>
                      ))}
                  </div>

                  {/* Subtle Spec Footnote */}
                  <p className="font-mono text-[11px] text-slate-300/90 pt-1 tracking-wide">
                    {slide.specNote}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* Architectural Bottom Control Rail */}
        <div className="absolute bottom-0 inset-x-0 z-30 border-t border-white/10 bg-[#0B132B]/70 backdrop-blur-md">
          <div className="site-container py-3 flex items-center justify-between gap-4">
            {/* Progress Segments & Tabular Counter */}
            <div className="flex items-center space-x-3">
              <div className="font-mono text-xs font-bold tracking-wider text-slate-300 tabular-nums shrink-0">
                <span className="text-[#FFC83D]">0{current + 1}</span>
                <span className="text-slate-500 mx-1">/</span>
                <span>0{SLIDES.length}</span>
              </div>

              <div className="flex items-center space-x-1.5">
                {SLIDES.map((slide, index) => {
                  const isActive = index === current;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(index)}
                      aria-label={`Go to slide ${index + 1}: ${slide.category}`}
                      className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                        isActive ? "w-8 sm:w-12 bg-white/25" : "w-3 sm:w-4 bg-white/20 hover:bg-white/40"
                      }`}
                    >
                      {isActive && (
                        <span
                          key={current}
                          className={`absolute inset-0 bg-[#FFC83D] ${
                            !isPaused && !prefersReducedMotion ? "animate-progress" : "w-full"
                          }`}
                          style={{ animationDuration: `${AUTOPLAY_INTERVAL}ms` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Slide Label (Desktop) */}
            <div className="hidden lg:block font-mono text-[11px] uppercase tracking-widest text-slate-300 truncate">
              {SLIDES[current].category}
            </div>

            {/* Prev / Pause / Next Controls */}
            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous Hero Slide"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                aria-label={isPaused ? "Resume slide rotation" : "Pause slide rotation"}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 hidden sm:flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5 text-[#FFC83D]" /> : <Pause className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next Hero Slide"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
