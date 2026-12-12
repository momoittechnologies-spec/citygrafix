"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Clock,
  ArrowRight,
  Layers,
  FileText,
  Lightbulb,
  Gift,
  Printer,
  Sparkles,
  Tag,
  CreditCard,
  Image as ImageIcon,
} from "lucide-react";
import { BUSINESS_DATA, getWhatsAppLink } from "@/data/business";
import BrandLogo from "@/components/ui/BrandLogo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"services" | "products" | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setMobileServicesOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  const handleMouseEnter = (menu: "services" | "products") => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const serviceItems = [
    {
      title: "Outdoor Hoardings & Pole Kiosks",
      telugu: "రోడ్డు హోర్డింగ్స్ & పోల్ కియోస్క్స్",
      href: "/services/outdoor-advertising-hoardings",
      description: "Roadside framed hoardings, street pole kiosks & highway billboards",
      icon: Layers,
    },
    {
      title: "Star Flex & Vinyl Banners",
      telugu: "స్టార్ ఫ్లెక్స్ & బ్యానర్స్",
      href: "/services/star-flex-banner-printing-kadapa",
      description: "340+ GSM Star Flex, frontlit, backlit with outdoor UV inks",
      icon: Printer,
    },
    {
      title: "Architectural 3D LED Signage",
      telugu: "3D అక్రిలిక్ ఎల్ఈడీ బోర్డులు",
      href: "/services/3d-led-sign-boards-kadapa",
      description: "Laser-cut acrylic channel letters with Samsung IP67 waterproof LEDs",
      icon: Lightbulb,
    },
    {
      title: "A0 Jumbo Xerox & CAD Plotting",
      telugu: "A0 జిరాక్స్ & ఇంజనీరింగ్ ప్లాన్స్",
      href: "/services/jumbo-xerox-kadapa",
      description: "Exact 1:100 scale architectural plans & municipal sanction maps",
      icon: FileText,
    },
    {
      title: "Vehicle Branding & Auto Publicity",
      telugu: "ఆటో ప్రచారం & వెహికల్ బ్రాండింగ్",
      href: "/services/auto-publicity-advertising-kadapa",
      description: "Auto hood flex, driver back banners with route tracking in Kadapa",
      icon: Sparkles,
    },
    {
      title: "Commercial Stickers & Sunboards",
      telugu: "స్టిక్కర్స్ & సన్‌బోర్డ్ ప్రింటింగ్",
      href: "/services/vinyl-stickers-sunboard-kadapa",
      description: "Die-cut product labels, 3mm-5mm sunboard displays & foam sheets",
      icon: Tag,
    },
  ];

  const productItems = [
    {
      title: "Custom Wall Photo Frames",
      href: "/services/personalized-gifts-framing-kadapa",
      price: "From ₹600",
      icon: ImageIcon,
    },
    {
      title: "Ceramic & Magic Heat Mugs",
      href: "/services/personalized-gifts-framing-kadapa",
      price: "From ₹350",
      icon: Gift,
    },
    {
      title: "Custom T-Shirts & DTF Apparel",
      href: "/services/personalized-gifts-framing-kadapa",
      price: "From ₹350",
      icon: Sparkles,
    },
    {
      title: "Photo Pillows & Cushions",
      href: "/services/personalized-gifts-framing-kadapa",
      price: "From ₹450",
      icon: Gift,
    },
    {
      title: "Visiting Cards & Stationery",
      href: "/services/visiting-cards-offset-kadapa",
      price: "From ₹600 / 1000",
      icon: CreditCard,
    },
    {
      title: "Official Workshop Rate Card",
      href: "/pricing",
      price: "All Rates",
      icon: Tag,
    },
  ];

  return (
    <>
      {/* 1. Sleek Swiss Studio Utility Strip (Desktop only) */}
      <div
        className={`bg-[#070D1F] text-slate-300 text-[11px] border-b border-white/10 hidden md:block transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 py-0 opacity-0 border-b-0" : "max-h-10 py-2 opacity-100"
        }`}
      >
        <div className="site-container flex items-center justify-between">
          <div className="flex items-center space-x-5">
            <span className="font-mono uppercase tracking-wider text-slate-400">
              Kadapa • Est. 2014
            </span>
            <span className="text-white/20">/</span>
            <span className="flex items-center text-slate-300">
              <MapPin className="w-3 h-3 mr-1.5 text-[#F04446]" />
              Opp. Tirumala Hospital, 7 Roads Circle
            </span>
            <span className="text-white/20">/</span>
            <span className="flex items-center text-slate-300">
              <Clock className="w-3 h-3 mr-1.5 text-[#FFC83D]" />
              Open 7 Days • 09:30 AM – 09:30 PM
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={BUSINESS_DATA.contacts.primaryOrders.callUrl}
              className="text-white hover:text-[#FFC83D] font-semibold flex items-center transition-colors"
            >
              <Phone className="w-3 h-3 mr-1.5 text-slate-400" />
              {BUSINESS_DATA.contacts.primaryOrders.displayNumber}
            </a>
            <span className="text-white/20">|</span>
            <a
              href={getWhatsAppLink("Hello City Grafix, I want to inquire about printing services in Kadapa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 hover:text-white font-semibold flex items-center transition-colors"
            >
              <MessageCircle className="w-3 h-3 mr-1.5 text-[#F04446]" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Editorial Navigation Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0B132B]/95 backdrop-blur-xl shadow-lg border-b border-white/10 py-2"
            : "bg-[#0B132B] border-b border-white/10 py-2.5 sm:py-3"
        }`}
      >
        <div className="site-container flex items-center justify-between">
          {/* Official Brand Logo */}
          <Link href="/" className="flex items-center group py-0.5 shrink-0" aria-label="City Grafix Homepage">
            <BrandLogo
              variant="horizontal"
              size="md"
              className="group-hover:opacity-95 transition-opacity"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-colors ${
                pathname === "/" ? "text-[#FFC83D]" : "text-slate-200 hover:text-white"
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("services")}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                href="/services"
                className={`px-3 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-colors flex items-center space-x-1 ${
                  pathname.startsWith("/services")
                    ? "text-[#FFC83D]"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === "services" ? "rotate-180 text-[#FFC83D]" : ""
                  }`}
                />
              </Link>

              {activeDropdown === "services" && (
                <div className="absolute top-full -left-16 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="w-[700px] bg-[#FAFAF7] rounded-xl shadow-2xl border border-[#0B132B]/15 overflow-hidden text-[#0B132B]">
                    <div className="bg-white px-5 py-3 border-b border-[#0B132B]/10 flex items-center justify-between text-xs">
                      <span className="font-mono uppercase tracking-wider text-slate-500">
                        In-House Printing &amp; Fabrication
                      </span>
                      <Link
                        href="/services"
                        className="font-bold text-[#F04446] hover:underline flex items-center space-x-1"
                      >
                        <span>All 12 Services</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="p-3 grid grid-cols-2 gap-1.5">
                      {serviceItems.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="p-3 rounded-lg hover:bg-white border border-transparent hover:border-[#0B132B]/10 transition-all flex items-start space-x-3 group"
                        >
                          <div className="p-2 rounded-lg bg-[#0B132B]/5 text-[#0B132B] group-hover:bg-[#F04446] group-hover:text-white transition-colors shrink-0">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[13px] font-bold text-[#0B132B] group-hover:text-[#F04446] transition-colors truncate">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("products")}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                href="/pricing"
                className={`px-3 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-colors flex items-center space-x-1 ${
                  pathname === "/pricing"
                    ? "text-[#FFC83D]"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === "products" ? "rotate-180 text-[#FFC83D]" : ""
                  }`}
                />
              </Link>

              {activeDropdown === "products" && (
                <div className="absolute top-full -left-10 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="w-[560px] bg-[#FAFAF7] rounded-xl shadow-2xl border border-[#0B132B]/15 overflow-hidden text-[#0B132B]">
                    <div className="bg-white px-5 py-3 border-b border-[#0B132B]/10 flex items-center justify-between text-xs">
                      <span className="font-mono uppercase tracking-wider text-slate-500">
                        Custom Gifting &amp; Commercial Print
                      </span>
                      <Link
                        href="/pricing"
                        className="font-bold text-[#F04446] hover:underline flex items-center space-x-1"
                      >
                        <span>Full Rate Card</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="p-3 grid grid-cols-2 gap-1.5">
                      {productItems.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="p-3 rounded-lg hover:bg-white border border-transparent hover:border-[#0B132B]/10 transition-all flex items-center space-x-3 group"
                        >
                          <div className="p-2 rounded-lg bg-[#0B132B]/5 text-[#0B132B] group-hover:bg-[#F04446] group-hover:text-white transition-colors shrink-0">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[12.5px] font-bold text-[#0B132B] group-hover:text-[#F04446] transition-colors truncate">
                              {item.title}
                            </h4>
                            <span className="text-[11px] font-mono text-slate-500 block">
                              {item.price}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/our-work"
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-colors ${
                pathname === "/our-work" ? "text-[#FFC83D]" : "text-slate-200 hover:text-white"
              }`}
            >
              Portfolio
            </Link>

            <Link
              href="/pricing"
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-colors ${
                pathname === "/pricing" ? "text-[#FFC83D]" : "text-slate-200 hover:text-white"
              }`}
            >
              Pricing
            </Link>

            <Link
              href="/about"
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-colors ${
                pathname === "/about" ? "text-[#FFC83D]" : "text-slate-200 hover:text-white"
              }`}
            >
              About
            </Link>

            <Link
              href="/contact"
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-colors ${
                pathname === "/contact" ? "text-[#FFC83D]" : "text-slate-200 hover:text-white"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Desktop CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href={BUSINESS_DATA.contacts.primaryOrders.callUrl}
              className="text-slate-200 hover:text-white text-[13px] font-semibold px-3 py-2 rounded-lg border border-white/15 hover:border-white/30 transition-colors flex items-center space-x-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFC83D]" />
              <span>Call Desk</span>
            </a>

            <a
              href={getWhatsAppLink("Hello City Grafix, I want to get a quotation for printing in Kadapa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F04446] hover:bg-[#D63335] text-white text-[13px] font-bold px-4 py-2 rounded-lg transition-all flex items-center space-x-1.5 active:scale-95 group"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Get Quote</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Quick Actions & Menu Trigger */}
          <div className="flex items-center space-x-2 lg:hidden">
            <a
              href={getWhatsAppLink("Hello City Grafix, I would like to inquire about printing services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F04446] hover:bg-[#D63335] text-white p-2 rounded-lg flex items-center transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </a>

            <a
              href={BUSINESS_DATA.contacts.primaryOrders.callUrl}
              className="bg-white/10 text-white p-2 rounded-lg flex items-center border border-white/15"
              aria-label="Call"
            >
              <Phone className="w-4 h-4 text-[#FFC83D]" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors border border-white/15"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-[#0B132B] border-t border-white/10 px-4 pt-3 pb-6 max-h-[85vh] overflow-y-auto shadow-2xl">
            <nav className="flex flex-col space-y-1">
              <Link
                href="/"
                className="px-3 py-3 rounded-lg text-sm font-bold text-white hover:bg-white/10"
              >
                Home
              </Link>

              {/* Mobile Services Accordion */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between px-3 py-3 rounded-lg text-sm font-bold text-white hover:bg-white/10">
                  <Link href="/services" className="flex-1">
                    Services
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="p-1 text-[#FFC83D] bg-white/10 rounded-md"
                    aria-label="Toggle Services list"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileServicesOpen && (
                  <div className="pl-3 pr-2 py-2 space-y-1 bg-white/5 rounded-xl my-1 border border-white/10">
                    {serviceItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block p-2 text-xs text-slate-200 hover:text-white hover:bg-white/10 rounded-lg font-medium"
                      >
                        <div className="font-bold text-white">{item.title}</div>
                        <div className="text-[10px] text-[#FFC83D]">{item.telugu}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Products Accordion */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between px-3 py-3 rounded-lg text-sm font-bold text-white hover:bg-white/10">
                  <Link href="/pricing" className="flex-1">
                    Products &amp; Gifts
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                    className="p-1 text-[#FFC83D] bg-white/10 rounded-md"
                    aria-label="Toggle Products list"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileProductsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileProductsOpen && (
                  <div className="pl-3 pr-2 py-2 space-y-1 bg-white/5 rounded-xl my-1 border border-white/10">
                    {productItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block p-2 text-xs text-slate-200 hover:text-white hover:bg-white/10 rounded-lg font-medium"
                      >
                        <div className="font-bold text-white">{item.title}</div>
                        <div className="text-[10px] font-mono text-[#FFC83D]">{item.price}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/our-work" className="px-3 py-3 rounded-lg text-sm font-bold text-white hover:bg-white/10">
                Portfolio
              </Link>
              <Link href="/pricing" className="px-3 py-3 rounded-lg text-sm font-bold text-white hover:bg-white/10">
                Pricing &amp; Rates
              </Link>
              <Link href="/about" className="px-3 py-3 rounded-lg text-sm font-bold text-white hover:bg-white/10">
                About Us
              </Link>
              <Link href="/contact" className="px-3 py-3 rounded-lg text-sm font-bold text-white hover:bg-white/10">
                Contact
              </Link>
            </nav>

            <div className="pt-4 mt-4 border-t border-white/10 space-y-2.5">
              <a
                href={getWhatsAppLink("Hello City Grafix, I want to get a quotation for printing in Kadapa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F04446] hover:bg-[#D63335] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Get Instant WhatsApp Quote</span>
              </a>

              <a
                href={BUSINESS_DATA.contacts.primaryOrders.callUrl}
                className="w-full bg-white/10 hover:bg-white/15 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 border border-white/15 text-sm transition-all"
              >
                <Phone className="w-4 h-4 text-[#FFC83D]" />
                <span>Call Desk: {BUSINESS_DATA.contacts.primaryOrders.displayNumber}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
