import React from "react";
import type { Metadata } from "next";
import PortfolioSection from "@/components/home/PortfolioSection";
import { Sparkles, MessageCircle, ArrowRight } from "lucide-react";
import { getWhatsAppLink } from "@/data/business";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Work & Project Portfolio | City Grafix Kadapa",
  description: "Browse authentic completed printing projects in Kadapa: Star Flex banners, 3D acrylic LED signboards, municipal layouts, A0 blueprints, custom photo gifts, and corporate stationery.",
  alternates: {
    canonical: "https://www.citygrafix.in/our-work",
  },
};

export default function OurWorkPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-20">
      {/* Hero Header */}
      <section className="bg-[#0B132B] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="site-container text-center">
          <div className="inline-flex items-center space-x-2.5 mb-3.5">
            <span className="h-[2px] w-6 bg-[#FFC83D] inline-block" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC83D]">
              Fabricated at City Grafix Workshop
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight text-white">
            Our Work &amp; Client Portfolio
          </h1>
          <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mt-2.5">
            Real finished projects delivered to shops, engineering consultants, hospitals, and families across Kadapa and Rayalaseema.
          </p>
        </div>
      </section>

      {/* Portfolio Gallery Component */}
      <div className="relative z-20">
        <PortfolioSection />
      </div>

      {/* Custom Inquiry CTA */}
      <div className="site-container mt-12 sm:mt-14">
        <div className="bg-[#0B132B] rounded-xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-heading font-bold">Have a custom design or billboard in mind?</h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Send us your reference images or CAD layouts. Our technicians will inspect dimensions and offer a direct wholesale quote.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppLink("Hello City Grafix, I saw your portfolio and would like to get a quote for a custom project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F04446] hover:bg-[#D63335] text-white font-bold px-5 py-3 rounded-lg transition-colors flex items-center space-x-2 text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Share Artwork on WhatsApp</span>
            </a>
            <Link
              href="/pricing"
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-lg border border-white/15 transition-colors text-sm"
            >
              Wholesale Rate Card
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
