import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";
import { getWhatsAppLink } from "@/data/business";

export default function FeaturedOutdoorProjects() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#0B132B]/10">
      <div className="site-container">
        {/* Swiss Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-[#0B132B]/15 gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#F04446] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B132B]">
                Outdoor Advertising Showcase
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0B132B] tracking-[-0.025em] leading-tight">
              Roadside Hoardings &amp; Pole Kiosks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Heavy-gauge MS steel framing, double-sided street pole kiosks, and weather-resistant Star Flex prints fabricated in Kadapa.
            </p>
          </div>

          <Link
            href="/services/outdoor-advertising-hoardings"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold text-[#0B132B] hover:text-[#F04446] transition-colors shrink-0 group"
          >
            <span>Explore Outdoor Advertising</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Asymmetric 7/5 Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Installation (7 cols) */}
          <article className="lg:col-span-7 bg-[#FAFAF7] rounded-xl p-4 sm:p-6 border border-[#0B132B]/12 flex flex-col justify-between group">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-lg overflow-hidden bg-slate-900">
              <Image
                src="/images/roadside-jewellery-hoarding-proddatur.webp"
                alt="Roadside framed outdoor advertising display for Busetty Silver Jewellery in Kadapa Proddatur region"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/85 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 inset-x-4 text-white">
                <span className="font-mono text-[10px] font-bold text-[#FFC83D] uppercase tracking-widest block mb-1">
                  Busetty Silver Jewellery • Proddatur / Kadapa
                </span>
                <p className="text-sm sm:text-base font-bold text-white leading-snug">
                  Framed Roadside Promotional Display with Custom MS Steel Structure &amp; HD Frontlit Flex
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#0B132B]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex items-center space-x-4 font-mono text-[11px]">
                <span>1.5&quot; MS Pipe Grid</span>
                <span className="text-slate-300">|</span>
                <span>340 GSM Star Flex</span>
              </div>
              <a
                href={getWhatsAppLink("Hello City Grafix, I want a quotation for Roadside Framed Hoardings like the Busetty Jewellery display.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#F04446] hover:text-[#D63335] inline-flex items-center space-x-1"
              >
                <span>Request Similar Hoarding</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          {/* Secondary Installation (5 cols) */}
          <article className="lg:col-span-5 bg-[#FAFAF7] rounded-xl p-4 sm:p-6 border border-[#0B132B]/12 flex flex-col justify-between group">
            <div>
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-slate-900 mb-5">
                <Image
                  src="/images/pole-kiosk-median-advertising-night.webp"
                  alt="Double-sided illuminated pole kiosk advertising on urban road median at night"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/85 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3.5 inset-x-3.5 text-white">
                  <span className="font-mono text-[10px] font-bold text-[#FFC83D] uppercase tracking-widest block mb-0.5">
                    Street Pole Kiosks &amp; Median Boards
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    Dual-Sided Road Divider &amp; Streetlight Panels
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B132B] shrink-0" />
                  <span>Double-sided 3×2 ft and 4×3 ft standard street pole sizing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B132B] shrink-0" />
                  <span>Heavy-gauge clamp mounting engineered for high wind tolerance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B132B] shrink-0" />
                  <span>Optional night illumination box &amp; reflective vinyl borders</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-[#0B132B]/10 flex items-center justify-between">
              <span className="font-mono text-[11px] text-slate-500">Fabricated in Kadapa</span>
              <a
                href={getWhatsAppLink("Hello City Grafix, I want a quotation for Street Pole Kiosk Advertising Panels.")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0B132B] hover:bg-[#182852] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors inline-flex items-center space-x-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Inquire Kiosks</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
