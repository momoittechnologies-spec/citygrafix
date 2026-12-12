"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Globe2,
  LayoutGrid,
  Pause,
  Play,
  RotateCw,
} from "lucide-react";

interface WordItem {
  id: string;
  text: string;
  category: "outdoor" | "signage" | "engineering" | "commercial" | "gifts" | "vehicle";
  href: string;
  size: "hero" | "xl" | "lg" | "md";
  theme: "gold" | "coral" | "blue" | "white";
}

const ALL_WORDS: WordItem[] = [
  // 1. Outdoor Advertising
  { id: "w-1", text: "Roadside Hoardings", category: "outdoor", href: "/services/outdoor-advertising-hoardings", size: "hero", theme: "gold" },
  { id: "w-2", text: "Star Flex Banners", category: "outdoor", href: "/services/star-flex-banner-printing-kadapa", size: "hero", theme: "white" },
  { id: "w-3", text: "Pole Kiosk Advertising", category: "outdoor", href: "/services/outdoor-advertising-hoardings", size: "xl", theme: "coral" },
  { id: "w-4", text: "Highway Billboards", category: "outdoor", href: "/services/outdoor-advertising-hoardings", size: "lg", theme: "blue" },
  { id: "w-5", text: "Road Median Boards", category: "outdoor", href: "/services/outdoor-advertising-hoardings", size: "md", theme: "white" },
  { id: "w-6", text: "Flex Printing", category: "outdoor", href: "/services/star-flex-banner-printing-kadapa", size: "xl", theme: "white" },
  { id: "w-7", text: "Backlit Glow Boxes", category: "outdoor", href: "/services/star-flex-banner-printing-kadapa", size: "md", theme: "gold" },
  { id: "w-8", text: "Shop Front Signage", category: "outdoor", href: "/services/3d-led-sign-boards-kadapa", size: "lg", theme: "coral" },

  // 2. Architectural 3D LED Signage
  { id: "w-9", text: "3D Acrylic Letters", category: "signage", href: "/services/3d-led-sign-boards-kadapa", size: "hero", theme: "coral" },
  { id: "w-10", text: "LED Signboards", category: "signage", href: "/services/3d-led-sign-boards-kadapa", size: "hero", theme: "gold" },
  { id: "w-11", text: "LED Board Repair", category: "signage", href: "/services/3d-led-sign-boards-kadapa", size: "lg", theme: "coral" },
  { id: "w-12", text: "Samsung IP67 LEDs", category: "signage", href: "/services/3d-led-sign-boards-kadapa", size: "lg", theme: "blue" },
  { id: "w-13", text: "Laser-Cut Acrylic", category: "signage", href: "/services/3d-led-sign-boards-kadapa", size: "md", theme: "white" },
  { id: "w-14", text: "Halo Backlit Signs", category: "signage", href: "/services/3d-led-sign-boards-kadapa", size: "md", theme: "white" },
  { id: "w-15", text: "Glow Sign Boards", category: "signage", href: "/services/3d-led-sign-boards-kadapa", size: "lg", theme: "gold" },

  // 3. Engineering, Jumbo Xerox & CAD
  { id: "w-16", text: "A0 Jumbo Xerox", category: "engineering", href: "/services/jumbo-xerox-kadapa", size: "hero", theme: "blue" },
  { id: "w-17", text: "CAD Plotting", category: "engineering", href: "/services/jumbo-xerox-kadapa", size: "hero", theme: "white" },
  { id: "w-18", text: "Architectural Plans", category: "engineering", href: "/services/jumbo-xerox-kadapa", size: "lg", theme: "blue" },
  { id: "w-19", text: "Engineering Blueprints", category: "engineering", href: "/services/jumbo-xerox-kadapa", size: "xl", theme: "gold" },
  { id: "w-20", text: "Municipal Village Maps", category: "engineering", href: "/services/jumbo-xerox-kadapa", size: "md", theme: "coral" },
  { id: "w-21", text: "Tracing Paper CAD", category: "engineering", href: "/services/jumbo-xerox-kadapa", size: "md", theme: "white" },

  // 4. Commercial & Stickers
  { id: "w-22", text: "Waterproof Vinyl Stickers", category: "commercial", href: "/services/vinyl-stickers-sunboard-kadapa", size: "xl", theme: "blue" },
  { id: "w-23", text: "Sunboard Printing", category: "commercial", href: "/services/vinyl-stickers-sunboard-kadapa", size: "lg", theme: "white" },
  { id: "w-24", text: "350 GSM Visiting Cards", category: "commercial", href: "/services/visiting-cards-offset-kadapa", size: "hero", theme: "white" },
  { id: "w-25", text: "NCR Bill Books", category: "commercial", href: "/services/visiting-cards-offset-kadapa", size: "md", theme: "gold" },
  { id: "w-26", text: "One Way Vision Glass", category: "commercial", href: "/services/vinyl-stickers-sunboard-kadapa", size: "md", theme: "coral" },
  { id: "w-27", text: "Product Labels & Decals", category: "commercial", href: "/services/vinyl-stickers-sunboard-kadapa", size: "md", theme: "white" },
  { id: "w-28", text: "Promotional Badges", category: "commercial", href: "/pricing", size: "md", theme: "blue" },

  // 5. Personalized Gifts
  { id: "w-29", text: "Custom Wall Photo Frames", category: "gifts", href: "/services/personalized-gifts-framing-kadapa", size: "hero", theme: "gold" },
  { id: "w-30", text: "Magic Heat Reveal Mugs", category: "gifts", href: "/services/personalized-gifts-framing-kadapa", size: "xl", theme: "coral" },
  { id: "w-31", text: "Washproof DTF T-Shirts", category: "gifts", href: "/services/personalized-gifts-framing-kadapa", size: "lg", theme: "blue" },
  { id: "w-32", text: "Satin Photo Pillows", category: "gifts", href: "/services/personalized-gifts-framing-kadapa", size: "md", theme: "white" },
  { id: "w-33", text: "Personalized Keepsakes", category: "gifts", href: "/services/personalized-gifts-framing-kadapa", size: "md", theme: "gold" },

  // 6. Vehicle Branding & Transit
  { id: "w-34", text: "Auto Publicity Branding", category: "vehicle", href: "/services/auto-publicity-advertising-kadapa", size: "xl", theme: "coral" },
  { id: "w-35", text: "Driver Back Banners", category: "vehicle", href: "/services/auto-publicity-advertising-kadapa", size: "md", theme: "gold" },
  { id: "w-36", text: "Fleet Promotional Decals", category: "vehicle", href: "/services/auto-publicity-advertising-kadapa", size: "md", theme: "blue" },
];

const FILTER_TABS = [
  { key: "all", label: "All Capabilities" },
  { key: "outdoor", label: "Outdoor Hoardings" },
  { key: "signage", label: "3D LED Signage" },
  { key: "engineering", label: "Jumbo Xerox & CAD" },
  { key: "commercial", label: "Commercial Offset" },
  { key: "gifts", label: "Personalized Gifts" },
  { key: "vehicle", label: "Auto Publicity" },
];

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const SIZE_CLASSES: Record<WordItem["size"], string> = {
  hero: "text-[11px] sm:text-xs md:text-sm font-extrabold px-2.5 py-1 sm:px-3.5 sm:py-1.5",
  xl: "text-[10.5px] sm:text-xs md:text-[13px] font-bold px-2.5 py-1 sm:px-3 sm:py-1.5",
  lg: "text-[10px] sm:text-[11px] md:text-xs font-semibold px-2 py-1 sm:px-2.5 sm:py-1",
  md: "text-[9.5px] sm:text-[10.5px] md:text-[11px] font-medium px-2 py-0.5 sm:px-2.5 sm:py-1",
};

const THEME_CLASSES: Record<WordItem["theme"], string> = {
  gold: "text-[#FFC83D] bg-[#131F3F] border-[#FFC83D]/35 hover:border-[#FFC83D]",
  coral: "text-[#FF6B6D] bg-[#131F3F] border-[#F04446]/40 hover:border-[#F04446]",
  blue: "text-[#93C5FD] bg-[#131F3F] border-[#3B82F6]/35 hover:border-[#60A5FA]",
  white: "text-white bg-[#131F3F] border-white/25 hover:border-white",
};

export default function ServiceWordCloud() {
  const [viewMode, setViewMode] = useState<"sphere" | "grid">("sphere");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const radiusRef = useRef<number>(220);
  const rotationRef = useRef<{ rx: number; ry: number }>({ rx: 0.14, ry: 0.25 });
  const mouseRef = useRef<{ x: number; y: number; isInteracting: boolean }>({
    x: 0,
    y: 0,
    isInteracting: false,
  });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isInViewRef = useRef<boolean>(true);
  const isTabVisibleRef = useRef<boolean>(true);
  const isPausedRef = useRef<boolean>(false);

  // Sync ref without re-binding RAF loop
  useEffect(() => {
    isPausedRef.current = isPaused || prefersReducedMotion;
  }, [isPaused, prefersReducedMotion]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const filteredWords = useMemo(() => {
    return activeFilter === "all"
      ? ALL_WORDS
      : ALL_WORDS.filter((w) => w.category === activeFilter);
  }, [activeFilter]);

  // Fibonacci Sphere unit coordinates
  const initialPositions = useMemo(() => {
    const N = filteredWords.length;
    const positions: Point3D[] = [];
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(-1 + (2 * (i + 0.5)) / N);
      const theta = Math.sqrt(N * Math.PI) * phi;
      positions.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      });
    }
    return positions;
  }, [filteredWords.length]);

  // Direct DOM projection (0 React state updates per frame -> solid 60fps)
  const projectTags = useCallback(() => {
    const { rx, ry } = rotationRef.current;
    const r = radiusRef.current;
    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const distance = Math.max(320, r * 1.9);

    for (let i = 0; i < initialPositions.length; i++) {
      const el = tagRefs.current[i];
      if (!el) continue;

      const pos = initialPositions[i];
      const y1 = pos.y * cosX - pos.z * sinX;
      const z1 = pos.y * sinX + pos.z * cosX;
      const x2 = pos.x * cosY + z1 * sinY;
      const z2 = -pos.x * sinY + z1 * cosY;

      const scale = Math.max(0.62, Math.min(1.12, distance / (distance - z2 * r)));
      const screenX = x2 * r * scale;
      const screenY = y1 * r * scale * 0.88;
      const opacity = Math.min(1, Math.max(0.32, (z2 + 1) * 0.44 + 0.24));
      const zIndex = Math.round((z2 + 1) * 50) + 10;

      el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(2);
      el.style.zIndex = String(zIndex);
    }
  }, [initialPositions]);

  // Responsive container radius measurement (keeps sphere cleanly inside viewport on 360px+)
  useEffect(() => {
    if (viewMode !== "sphere" || !containerRef.current) return;

    const updateRadiusFromContainer = () => {
      if (!containerRef.current) return;
      const { width, height } = containerRef.current.getBoundingClientRect();
      // Keep safe margin for tag widths
      const rX = Math.max(96, width * 0.32);
      const rY = Math.max(110, height * 0.38);
      radiusRef.current = Math.min(275, rX, rY);
      projectTags();
    };

    updateRadiusFromContainer();

    const ro = new ResizeObserver(updateRadiusFromContainer);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [viewMode, projectTags]);

  // Pause animation when scrolled offscreen or browser tab hidden
  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(sectionRef.current);

    const handleVisibility = () => {
      isTabVisibleRef.current = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Main 60fps Animation Loop (zero React re-renders)
  useEffect(() => {
    if (viewMode !== "sphere") return;

    projectTags();
    let rafId = 0;

    const tick = () => {
      if (isInViewRef.current && isTabVisibleRef.current && !isPausedRef.current) {
        let vx = 0.0016;
        let vy = 0.0026;

        if (mouseRef.current.isInteracting) {
          vx += mouseRef.current.y * 0.0042;
          vy += mouseRef.current.x * 0.0042;
        }

        rotationRef.current.rx += vx;
        rotationRef.current.ry += vy;
        projectTags();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, projectTags]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseRef.current = { x: nx, y: -ny, isInteracting: true };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.touches.length === 0) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = currentX - touchStartRef.current.x;
    const deltaY = currentY - touchStartRef.current.y;

    rotationRef.current.rx -= deltaY * 0.006;
    rotationRef.current.ry += deltaX * 0.007;
    projectTags();

    touchStartRef.current = { x: currentX, y: currentY };
  };

  const handleResetOrbit = () => {
    rotationRef.current = { rx: 0.14, ry: 0.25 };
    projectTags();
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0B132B] text-white py-16 sm:py-20 lg:py-24 overflow-hidden border-y border-white/10 select-none"
    >
      <div className="site-container relative z-10 space-y-8">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-white/15 gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#FFC83D] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC83D]">
                Capabilities Index • {filteredWords.length} Services
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-heading font-extrabold tracking-[-0.025em] text-white leading-tight">
              One Studio. Endless Printing Possibilities.
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base max-w-xl leading-relaxed">
              Explore every printing, signage, CAD plotting, and gifting capability fabricated inside our Kadapa workshop.
            </p>
          </div>

          {/* Segmented View Toggle + Sphere Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="bg-white/[0.06] p-1 rounded-lg border border-white/15 flex items-center">
              <button
                type="button"
                onClick={() => setViewMode("sphere")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  viewMode === "sphere"
                    ? "bg-[#F04446] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Globe2 className="w-3.5 h-3.5 shrink-0" />
                <span>3D Sphere</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#F04446] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                <span>Matrix View</span>
              </button>
            </div>

            {viewMode === "sphere" && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Resume 3D rotation" : "Pause 3D rotation"}
                  className="bg-white/[0.06] hover:bg-white/15 border border-white/15 px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  {isPaused || prefersReducedMotion ? (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#FFC83D]" />
                      <span>Spin</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#FFC83D]" />
                      <span>Pause</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetOrbit}
                  aria-label="Reset 3D sphere orientation"
                  className="bg-white/[0.06] hover:bg-white/15 border border-white/15 px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-200 flex items-center space-x-1 transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5 text-slate-300" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="w-full overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-start md:justify-center gap-2 min-w-max mx-auto">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#FFC83D] text-[#0B132B] font-bold"
                      : "bg-white/[0.05] text-slate-300 hover:text-white hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* VIEW 1: GPU-COMPOSITED 3D SPHERE */}
        {viewMode === "sphere" ? (
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => {
              mouseRef.current.isInteracting = true;
            }}
            onMouseLeave={() => {
              mouseRef.current.isInteracting = false;
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => {
              touchStartRef.current = null;
            }}
            style={{ touchAction: "pan-y" }}
            className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] lg:h-[560px] rounded-xl bg-[#070D1F] border border-white/15 overflow-hidden cursor-grab active:cursor-grabbing flex items-center justify-center"
          >
            {/* Subtle Architectural Registration Reticle */}
            <div className="absolute w-44 h-44 sm:w-64 sm:h-64 rounded-full border border-white/10 pointer-events-none" />
            <div className="absolute w-24 h-24 sm:w-36 sm:h-36 rounded-full border border-dashed border-[#FFC83D]/20 pointer-events-none" />

            {filteredWords.map((word, index) => (
              <Link
                key={word.id}
                ref={(el) => {
                  tagRefs.current[index] = el;
                }}
                href={word.href}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                style={{ willChange: "transform, opacity" }}
                className={`absolute rounded-lg border transition-colors duration-200 flex items-center space-x-1 whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-[#FFC83D] ${SIZE_CLASSES[word.size]} ${THEME_CLASSES[word.theme]}`}
                title={`Explore ${word.text} at City Grafix`}
              >
                <span>{word.text}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#FFC83D] shrink-0" />
              </Link>
            ))}

            {/* Clean Architectural Hint Strip */}
            <div className="absolute bottom-3 inset-x-3 text-center pointer-events-none">
              <span className="inline-block font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400 bg-[#0B132B]/90 border border-white/10 px-3 py-1 rounded-md">
                <span className="hidden sm:inline">Move pointer to steer • Hover or focus any service to pause</span>
                <span className="sm:hidden">Swipe to spin • Tap any service to open</span>
              </span>
            </div>
          </div>
        ) : (
          /* VIEW 2: EDITORIAL CAPABILITIES MATRIX */
          <div className="bg-[#070D1F] rounded-xl p-5 sm:p-8 lg:p-10 border border-white/15">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {filteredWords.map((word) => (
                <Link
                  key={word.id}
                  href={word.href}
                  className={`rounded-lg border transition-all duration-200 flex items-center space-x-1.5 group hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#FFC83D] ${SIZE_CLASSES[word.size]} ${THEME_CLASSES[word.theme]}`}
                  title={`Explore ${word.text} at City Grafix`}
                >
                  <span>{word.text}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#FFC83D] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </Link>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
              <span className="font-mono text-[11px]">
                All {ALL_WORDS.length} capabilities produced in-house at our Kadapa workshop.
              </span>
              <Link
                href="/pricing"
                className="text-[#FFC83D] hover:text-white font-bold inline-flex items-center gap-1 transition-colors"
              >
                <span>View Complete Rate Card</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
