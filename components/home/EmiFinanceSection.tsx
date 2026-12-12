"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CreditCard,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
  X,
  Maximize2,
} from "lucide-react";
import { BUSINESS_DATA, getWhatsAppLink } from "@/data/business";

interface EmiFinanceSectionProps {
  compact?: boolean;
}

const ELIGIBLE_SERVICES = [
  { name: "Roadside Hoardings & Metal Displays", telugu: "రోడ్డు హోర్డింగ్స్ & మెటల్ ఫ్రేమ్స్" },
  { name: "Pole Kiosks & Road Median Panels", telugu: "పోల్ కియోస్క్స్ & రోడ్ డివైడర్ బోర్డులు" },
  { name: "Flex Printing & Star Flex Banners", telugu: "స్టార్ ఫ్లెక్స్ బ్యానర్లు" },
  { name: "3D Acrylic & LED Signboards", telugu: "3D లెడ్ గ్లో సైన్ బోర్డులు" },
  { name: "Backlit Flex & Glow Sign Boxes", telugu: "బ్యాక్‌లిట్ ఫ్లెక్స్ బోర్డులు" },
  { name: "Vinyl Stickers & Frosted Glass Film", telugu: "వినైల్ స్టిక్కర్స్ & గ్లాస్ ఫిల్మ్స్" },
  { name: "One-Way Vision Window Graphics", telugu: "వన్ వే విజన్ గ్లాస్ గ్రాఫిక్స్" },
  { name: "Complete Storefront & Shop Branding", telugu: "కంప్లీట్ షాప్ బ్రాండింగ్" },
];

const EMI_STEPS = [
  {
    step: "01",
    title: "Select Your Printing Need",
    desc: "Choose your flex banners, 3D LED signboards, vinyl wraps, or digital printing package with our Kadapa desk.",
  },
  {
    step: "02",
    title: "Choose EMI Payment Plan",
    desc: "Pick a flexible monthly installment tenure via Bajaj Finance with quick, paperless verification at our workshop.",
  },
  {
    step: "03",
    title: "Approve & Proceed",
    desc: "Confirm your plan and your order goes straight into production while you pay comfortably in monthly EMIs.",
  },
];

const EMI_HIGHLIGHTS = [
  { label: "Instant Credit", value: "₹5,000 – ₹50,000", note: "For commercial & retail signage" },
  { label: "Down Payment", value: "From ₹1,000*", note: "Low upfront capital" },
  { label: "Payment Plans", value: "Flexible EMIs", note: "Convenient monthly tenures" },
  { label: "Verification", value: "Quick In-Store", note: "At our 7 Roads workshop" },
];

export default function EmiFinanceSection({ compact = false }: EmiFinanceSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const whatsappMessage =
    "Hello City Grafix, I would like details about printing and signage on Easy EMI services in Kadapa.";

  return (
    <section
      id="emi-finance"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#0B132B] text-white overflow-hidden scroll-mt-20 border-y border-white/10"
    >
      <div className="site-container relative z-10">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-white/15 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#FFC83D] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC83D]">
                Easy EMI Services • Bajaj Finance Available
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-heading font-extrabold text-white tracking-[-0.025em] leading-[1.1]">
              Upgrade Your Signage &amp; Digital Printing on Easy Monthly EMIs
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Get your printing and signage needs fulfilled at <strong className="text-white">City Grafix</strong> with easy EMI services. Conveniently pay monthly while accessing top-quality digital printing, Star Flex banners, and 3D LED signboards in Kadapa.
            </p>
          </div>

          <div className="shrink-0 flex items-center space-x-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-white text-[#0B132B] font-extrabold text-xs rounded-lg">
              <span className="w-4 h-4 rounded-full bg-[#2255D6] text-white flex items-center justify-center font-bold text-[10px]">
                B
              </span>
              BAJAJ FINANCE PARTNER
            </span>
          </div>
        </div>

        {/* 4-Column Hairline Metrics Bar (Shown in Full Mode) */}
        {!compact && (
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15 border border-white/15 rounded-xl overflow-hidden bg-white/[0.02] mb-12">
            {EMI_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="p-5 sm:p-6 flex flex-col justify-between odd:border-r odd:border-white/15 lg:odd:border-r-0"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  {item.label}
                </span>
                <div className="text-lg sm:text-2xl font-heading font-extrabold text-white mt-1.5 tracking-tight">
                  {item.value}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1">{item.note}</p>
              </div>
            ))}
          </div>
        )}

        {/* Main 12-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (7 cols): 3-Step Workflow + Eligible Services + CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* 3-Step Process */}
            <div className="border border-white/15 rounded-xl bg-white/[0.03] overflow-hidden">
              <div className="px-5 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-heading font-bold text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#FFC83D]" />
                  <span>3 Simple Steps to Pay Monthly</span>
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Kadapa Workshop
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                {EMI_STEPS.map((st) => (
                  <div key={st.step} className="p-5 space-y-2">
                    <span className="font-mono text-xl font-extrabold text-[#F04446] block">
                      {st.step}
                    </span>
                    <h4 className="text-sm font-heading font-bold text-white leading-snug">
                      {st.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Eligible Verticals (Full list on /emi-finance, concise 4-item highlight on homepage) */}
            <div className="border border-white/15 rounded-xl p-5 sm:p-6 bg-white/[0.02]">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <h3 className="text-sm sm:text-base font-heading font-bold text-white">
                  Eligible Printing &amp; Signage Verticals
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#FFC83D]">
                  Direct Workshop Rates
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(compact ? ELIGIBLE_SERVICES.slice(0, 4) : ELIGIBLE_SERVICES).map((svc) => (
                  <div
                    key={svc.name}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white/[0.03] border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FFC83D] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold text-white leading-tight">
                        {svc.name}
                      </div>
                      <div className="text-[11px] text-slate-400 font-telugu mt-0.5">
                        {svc.telugu}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={getWhatsAppLink(whatsappMessage, "orders")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#F04446] hover:bg-[#D63335] text-white font-bold py-3.5 px-5 rounded-lg text-center text-xs sm:text-sm transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Apply on WhatsApp: 72878 67584</span>
              </a>

              {compact ? (
                <Link
                  href="/emi-finance"
                  className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3.5 px-5 rounded-lg text-center text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Full EMI Guide &amp; Terms</span>
                  <ArrowRight className="w-4 h-4 text-[#FFC83D]" />
                </Link>
              ) : (
                <a
                  href={BUSINESS_DATA.contacts.primaryOrders.callUrl}
                  className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3.5 px-5 rounded-lg text-center text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#FFC83D]" />
                  <span>Call Desk: {BUSINESS_DATA.contacts.primaryOrders.displayNumber}</span>
                </a>
              )}
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              *Disclaimer: Financing facility, instant credit approval, tenure options, and applicable fees are provided by and subject to Bajaj Finance Ltd. eligibility and underwriting policies at our Kadapa workshop.
            </p>
          </div>

          {/* Right Column (5 cols): Official Easy EMI Visual Guide Poster */}
          <div className="lg:col-span-5">
            <div className="bg-white/[0.04] border border-white/15 rounded-xl overflow-hidden max-w-md mx-auto lg:max-w-none">
              <div
                className="relative aspect-[891/1024] w-full cursor-pointer bg-[#070D1F] overflow-hidden group"
                onClick={() => setIsModalOpen(true)}
                title="Click to inspect full Easy EMI guide"
              >
                <Image
                  src="/images/city-grafix-easy-emi-services.webp"
                  alt="Easy EMI Services at City Grafix Kadapa - Select Printing Need, Choose EMI Payment Plan, Approve and Proceed"
                  fill
                  className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority={!compact}
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsModalOpen(true);
                  }}
                  className="absolute top-3 right-3 bg-[#0B132B]/85 hover:bg-[#0B132B] backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#FFC83D]" />
                  <span>View Poster</span>
                </button>
              </div>

              <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">
                  Opp. Tirumala Hospital, 7 Roads, Kadapa
                </span>
                <span className="font-mono font-bold text-[#FFC83D]">
                  72878 67584
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B132B]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-xl max-h-[92vh] w-full bg-[#070D1F] rounded-xl overflow-hidden border border-white/20 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFC83D]">
                  Easy EMI Services
                </span>
                <span className="text-xs font-semibold text-white">City Grafix Kadapa</span>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close poster modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full aspect-[891/1024] max-h-[74vh] bg-[#070D1F]">
              <Image
                src="/images/city-grafix-easy-emi-services.webp"
                alt="Easy EMI Services at City Grafix Kadapa Full Poster"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 640px"
              />
            </div>

            <div className="px-4 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-slate-300 font-mono">
                Helpline: <strong className="text-white">72878 67584</strong>
              </div>
              <a
                href={getWhatsAppLink(whatsappMessage, "orders")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F04446] hover:bg-[#D63335] text-white font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-colors text-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
