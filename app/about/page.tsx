import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BUSINESS_DATA, getWhatsAppLink } from "@/data/business";
import { Award, ShieldCheck, Cpu, Clock, CheckCircle2, MapPin, Sparkles, MessageCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | City Grafix Kadapa - Established 2014",
  description: "Learn about City Grafix Kadapa, established in 2014. Over 10+ years of continuous printing excellence, direct workshop production, and complete commercial solutions.",
  alternates: {
    canonical: "https://www.citygrafix.in/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-20">
      {/* Hero Header */}
      <section className="bg-[#0B132B] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="site-container text-center">
          <div className="inline-flex items-center space-x-2.5 mb-3.5">
            <span className="h-[2px] w-6 bg-[#FFC83D] inline-block" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC83D]">
              Established in 2014 • Kadapa Workshop
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight text-white">
            About City Grafix Kadapa
          </h1>
          <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mt-2.5">
            Kadapa’s premier commercial printing press, wide-format outdoor advertising fabricator, and specialized Jumbo Xerox hub.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="site-container pt-10 sm:pt-12 space-y-12 sm:space-y-16 relative z-20">
        {/* Story Card */}
        <div className="bg-white rounded-xl p-6 sm:p-10 lg:p-12 border border-[#0B132B]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#F04446] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B132B]">
                Our Legacy &amp; Commitment
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0B132B] tracking-tight">
              Kadapa’s Most Trusted Printing &amp; Jumbo Xerox Partner
            </h2>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Founded in 2014, <strong>City Grafix</strong> was established with a singular vision: to eliminate costly agency brokerages in Kadapa by providing businesses, civil engineers, doctors, and families direct access to commercial-grade printing machinery under one roof.
            </p>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Located conveniently opposite Tirumala Hospital in the Ganagapeta commercial corridor, our workshop has grown from a specialized CAD and Xerox station into Kadapa’s foremost multi-vertical printing house—spanning 1440 DPI outdoor Star Flex plotters, CNC laser-cut 3D acrylic LED channel letters, and rapid-turnaround personalized gifting.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#0B132B]/10">
              <div className="p-4 rounded-lg bg-[#FAFAF7] border border-[#0B132B]/10">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#0B132B] font-mono">10+</span>
                <span className="text-xs text-slate-500 font-semibold block mt-1">Years Continuous Operations</span>
              </div>
              <div className="p-4 rounded-lg bg-[#FAFAF7] border border-[#0B132B]/10">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#F04446] font-mono">5.0 ★</span>
                <span className="text-xs text-slate-500 font-semibold block mt-1">Google Customer Rating</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-72 sm:h-88 lg:h-96 w-full rounded-xl overflow-hidden border border-[#0B132B]/12 bg-[#0B132B]">
              <Image
                src="/images/hero-slider/slide-1-brand-intro.webp"
                alt="City Grafix Commercial Printing Workshop in Kadapa"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white text-xs">
                <span className="font-mono font-bold text-[#FFC83D] uppercase text-[10px] tracking-wider block">Direct Workshop Fabrication</span>
                <span>Opposite Tirumala Hospital, Kadapa, Andhra Pradesh</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 mb-8 border-b border-[#0B132B]/15 gap-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0B132B]">
              Our Core Operational Pillars
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-md">
              The principles that ensure every blueprint, banner, and signboard meets precision standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#0B132B]/12 bg-white border border-[#0B132B]/12 rounded-xl overflow-hidden">
            <div className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FAFAF7] border border-[#0B132B]/10 text-[#0B132B] flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-[#0B132B] text-base">In-House Machinery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Zero third-party outsourcing. Our high-speed wide plotters, digital presses, and laser tables produce prints directly on-site.
              </p>
            </div>

            <div className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FAFAF7] border border-[#0B132B]/10 text-[#F04446] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-[#0B132B] text-base">Direct Wholesale Rates</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We believe premium printing shouldn&apos;t come with inflated broker margins. Transparent per-square-foot pricing guaranteed.
              </p>
            </div>

            <div className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FAFAF7] border border-[#0B132B]/10 text-[#0B132B] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-[#0B132B] text-base">On-Time Delivery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We respect deadlines. While-you-wait 15-minute CAD blueprints, 2-hour event banners, and fast same-day gifts.
              </p>
            </div>

            <div className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FAFAF7] border border-[#0B132B]/10 text-[#2255D6] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-[#0B132B] text-base">Pre-Print Calibration</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                In-house technicians check CMYK profiles, bleed, resolution, and scale accuracy to prevent costly printing mistakes.
              </p>
            </div>
          </div>
        </div>

        {/* Location & Contact CTA Card */}
        <div className="bg-[#0B132B] rounded-xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="space-y-2.5 max-w-xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FFC83D]">
              Visit Our Workshop
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">
              Experience the City Grafix Difference
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Drop in with your USB drive, send files on WhatsApp, or speak to our structural signage engineer today.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-[#F04446] shrink-0" />
              <span>{BUSINESS_DATA.address.full}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={getWhatsAppLink("Hello City Grafix, I want to discuss a printing requirement.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F04446] hover:bg-[#D63335] text-white font-bold px-6 py-3.5 rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              href="/pricing"
              className="bg-white text-[#0B132B] hover:bg-slate-100 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm flex items-center justify-center space-x-1"
            >
              <span>View Rates</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
