"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_ITEMS, PortfolioItem } from "@/data/portfolio";
import { MapPin, Clock, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "hoardings", label: "Outdoor Hoardings" },
    { id: "pole-kiosk", label: "Pole Kiosks" },
    { id: "road-median", label: "Road Median" },
    { id: "flex", label: "Flex Printing" },
    { id: "signage", label: "LED Signage" },
    { id: "xerox", label: "Jumbo Xerox & CAD" },
    { id: "offset", label: "Commercial Print" },
    { id: "gifts", label: "Custom Gifts" },
    { id: "vehicle", label: "Vehicle Branding" },
  ];

  const filteredItems =
    activeCategory === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const handleNext = useCallback(() => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedItem.id);
    if (currentIndex !== -1) {
      setSelectedItem(filteredItems[(currentIndex + 1) % filteredItems.length]);
    }
  }, [selectedItem, filteredItems]);

  const handlePrev = useCallback(() => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedItem.id);
    if (currentIndex !== -1) {
      setSelectedItem(filteredItems[(currentIndex - 1 + filteredItems.length) % filteredItems.length]);
    }
  }, [selectedItem, filteredItems]);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, handleNext, handlePrev]);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAFAF7] border-b border-[#0B132B]/10 relative" id="portfolio">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-[#0B132B]/15 gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#F04446] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B132B]">
                Fabricated in Kadapa
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0B132B] tracking-[-0.025em]">
              Selected Workshop Portfolio
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Completed signage, architectural blueprints, wide-format flex banners, and personalized gifts.
            </p>
          </div>

          <Link
            href="/our-work"
            className="text-xs sm:text-sm font-bold text-[#0B132B] hover:text-[#F04446] transition-colors inline-flex items-center space-x-1.5 shrink-0 group"
          >
            <span>Explore Full Gallery</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Clean Filter Strip */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-8 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:space-x-0 sm:gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 sm:shrink cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#0B132B] text-white"
                  : "bg-white text-slate-700 border border-[#0B132B]/12 hover:border-[#0B132B]/35"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-white rounded-xl overflow-hidden border border-[#0B132B]/12 hover:border-[#0B132B]/35 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading={idx < 4 ? "eager" : "lazy"}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="font-mono text-[10px] font-bold text-[#F04446] uppercase tracking-wider block mb-1">
                    {item.categoryLabel}
                  </span>
                  <h3 className="text-base font-heading font-bold text-[#0B132B] group-hover:text-[#2255D6] transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#0B132B]/10 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center truncate mr-2">
                    <MapPin className="w-3 h-3 text-[#F04446] mr-1 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </span>
                  <span className="flex items-center shrink-0 font-mono text-[#0B132B]">
                    <Clock className="w-3 h-3 mr-1 text-slate-400" />
                    {item.turnaround}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 bg-[#0B132B]/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="bg-white rounded-xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative border border-[#0B132B]/15"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-lg bg-[#0B132B]/80 text-white flex items-center justify-center hover:bg-[#0B132B] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-60 sm:h-80 md:h-96 w-full bg-[#0B132B] flex items-center justify-center">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-contain"
                />

                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#0B132B]/75 hover:bg-[#0B132B] text-white flex items-center justify-center transition-colors cursor-pointer border border-white/15"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#0B132B]/75 hover:bg-[#0B132B] text-white flex items-center justify-center transition-colors cursor-pointer border border-white/15"
                  aria-label="Next project"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <span className="font-mono text-[11px] font-bold text-[#F04446] uppercase tracking-wider">
                  {selectedItem.categoryLabel} • {selectedItem.clientType}
                </span>
                <h3 className="text-xl font-heading font-bold text-[#0B132B] mt-1">{selectedItem.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{selectedItem.description}</p>

                <div className="mt-4 pt-4 border-t border-[#0B132B]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 text-[#F04446] mr-1" />
                    {selectedItem.location}
                  </span>
                  <span className="flex items-center font-mono font-semibold text-[#0B132B]">
                    <Clock className="w-4 h-4 text-slate-400 mr-1" />
                    Turnaround: {selectedItem.turnaround}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
