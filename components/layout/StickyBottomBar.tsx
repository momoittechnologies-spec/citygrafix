"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, Tag, MapPin, Layers } from "lucide-react";
import { BUSINESS_DATA, getWhatsAppLink } from "@/data/business";

export default function StickyBottomBar() {
  const pathname = usePathname();

  const isServicesActive = pathname.startsWith("/services");
  const isPricingActive = pathname.startsWith("/pricing");

  return (
    <aside
      aria-label="Mobile Quick Actions"
      className="fixed bottom-[max(0.65rem,env(safe-area-inset-bottom))] inset-x-3 z-40 md:hidden max-w-md mx-auto pointer-events-none select-none"
    >
      <nav
        aria-label="Mobile Quick Navigation"
        className="pointer-events-auto bg-[#0B132B]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-[0_16px_40px_rgba(11,19,43,0.45)] p-1.5 flex items-center justify-between gap-1"
      >
        {/* 1. Services */}
        <Link
          href="/services"
          className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-colors ${
            isServicesActive
              ? "bg-white/15 text-white"
              : "text-slate-300 hover:text-white hover:bg-white/10"
          }`}
          aria-label="Browse Services"
        >
          <Layers className={`w-4 h-4 mb-0.5 ${isServicesActive ? "text-[#FFC83D]" : "text-slate-300"}`} />
          <span className="text-[10.5px] font-semibold tracking-tight leading-tight">Services</span>
        </Link>

        {/* 2. Pricing */}
        <Link
          href="/pricing"
          className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-colors ${
            isPricingActive
              ? "bg-white/15 text-white"
              : "text-slate-300 hover:text-white hover:bg-white/10"
          }`}
          aria-label="View Pricing"
        >
          <Tag className={`w-4 h-4 mb-0.5 ${isPricingActive ? "text-[#FFC83D]" : "text-slate-300"}`} />
          <span className="text-[10.5px] font-semibold tracking-tight leading-tight">Pricing</span>
        </Link>

        {/* 3. Center Primary WhatsApp Quote CTA (Logo Coral-Orange) */}
        <a
          href={getWhatsAppLink("Hello City Grafix, I need a quotation for printing in Kadapa.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.35] max-w-[136px] flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-[#F04446] hover:bg-[#D63335] text-white shadow-md active:scale-95 transition-all"
          aria-label="Order on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 fill-white text-white shrink-0" />
          <span className="text-[11.5px] font-bold tracking-tight">WhatsApp</span>
        </a>

        {/* 4. Direct Call */}
        <a
          href={BUSINESS_DATA.contacts.primaryOrders.callUrl}
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Call Workshop Desk"
        >
          <Phone className="w-4 h-4 text-slate-300 mb-0.5" />
          <span className="text-[10.5px] font-semibold tracking-tight leading-tight">Call</span>
        </a>

        {/* 5. Visit / Contact */}
        <Link
          href="/contact"
          className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-colors ${
            pathname === "/contact"
              ? "bg-white/15 text-white"
              : "text-slate-300 hover:text-white hover:bg-white/10"
          }`}
          aria-label="Visit Workshop"
        >
          <MapPin className={`w-4 h-4 mb-0.5 ${pathname === "/contact" ? "text-[#FFC83D]" : "text-slate-300"}`} />
          <span className="text-[10.5px] font-semibold tracking-tight leading-tight">Visit</span>
        </Link>
      </nav>
    </aside>
  );
}
