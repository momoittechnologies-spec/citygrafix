import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/data/business";

const SERVICE_LIST = [
  {
    index: "01",
    id: "flex-hoardings",
    title: "Flex Printing & Hoardings",
    telugu: "స్టార్ ఫ్లెక్స్ & హోర్డింగ్స్",
    category: "Outdoor",
    description:
      "Heavy-duty 340+ GSM Star Flex, frontlit, backlit, and large-format banners with weather-proof UV inks.",
    image: "/images/flex-printing-machine.jpg",
    link: "/services/star-flex-banner-printing-kadapa",
    quoteMsg: "Hello City Grafix, I want a quotation for Flex Printing & Banners in Kadapa.",
  },
  {
    index: "02",
    id: "pole-kiosks",
    title: "Pole Kiosk & Outdoor Displays",
    telugu: "పోల్ కియోస్క్స్ & మీడియన్ బోర్డ్స్",
    category: "Highway & Urban",
    description:
      "Roadside framed advertising hoardings, double-sided street pole kiosks, and road divider panels.",
    image: "/images/pole-kiosk-median-advertising-night.webp",
    link: "/services/outdoor-advertising-hoardings",
    quoteMsg: "Hello City Grafix, I want a quotation for Street Pole Kiosk & Roadside Hoarding displays in Kadapa.",
  },
  {
    index: "03",
    id: "cad-jumbo",
    title: "Jumbo Xerox & CAD Plotting",
    telugu: "A0 జిరాక్స్ & ఇంజనీరింగ్ ప్లాన్స్",
    category: "Engineering",
    description:
      "High-speed A0–A4 color & B/W digital plotting, architectural plans, and municipal sanction maps.",
    image: "/images/cad-blueprint-plotter.jpg",
    link: "/services/jumbo-xerox-kadapa",
    quoteMsg: "Hello City Grafix, I need CAD blueprint plotting / Jumbo Xerox copying in Kadapa.",
  },
  {
    index: "04",
    id: "led-signage",
    title: "3D Acrylic & LED Signboards",
    telugu: "3D అక్రిలిక్ ఎల్ఈడీ లెటర్స్",
    category: "Signage",
    description:
      "Custom LED signboard designing, 3D acrylic letters, glow sign boards, and expert repair & maintenance in Kadapa.",
    image: "/images/3d-led-signage-storefront.jpg",
    link: "/services/3d-led-sign-boards-kadapa",
    quoteMsg: "Hello City Grafix, I want a quotation for 3D Acrylic LED Signboards or LED Board Repair.",
  },
  {
    index: "05",
    id: "stickers-commercial",
    title: "Stickers & Commercial Print",
    telugu: "స్టిక్కర్స్ & సన్‌బోర్డ్ డిస్‌ప్లేలు",
    category: "Commercial",
    description:
      "Die-cut vinyl stickers, 3mm–5mm sunboards, one-way vision film, 350 GSM visiting cards, and bill books.",
    image: "/images/stickers-boards-commercial.jpg",
    link: "/services/vinyl-stickers-sunboard-kadapa",
    quoteMsg: "Hello City Grafix, I want a quotation for Vinyl Stickers / Sunboards / Visiting Cards.",
  },
  {
    index: "06",
    id: "personalized-gifts",
    title: "Personalized Gifts & Framing",
    telugu: "కస్టమ్ గిఫ్ట్స్ & ఫోటో ఫ్రేమ్స్",
    category: "Gifting",
    description:
      "Custom wall photo frames (A4 to 24×36), magic heat mugs, satin photo pillows, and DTF apparel.",
    image: "/images/personalized-gifts-collection.jpg",
    link: "/services/personalized-gifts-framing-kadapa",
    quoteMsg: "Hello City Grafix, I want to order Personalized Gifts / Photo Frames / Magic Mugs.",
  },
  {
    index: "07",
    id: "vehicle-branding",
    title: "Vehicle & Auto Publicity",
    telugu: "ఆటో ప్రచారం & వెహికల్ బ్రాండింగ్",
    category: "Transit",
    description:
      "Promotional auto hood flex, driver back banners, and route-tracked transit campaigns across Kadapa.",
    image: "/images/auto-publicity-branding.jpg",
    link: "/services/auto-publicity-advertising-kadapa",
    quoteMsg: "Hello City Grafix, I want a quotation for Auto Publicity & Vehicle Branding in Kadapa.",
  },
];

export default function ServiceVerticals() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAFAF7] border-b border-[#0B132B]/10" id="services">
      <div className="site-container">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-[#0B132B]/15 gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#F04446] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B132B]">
                In-House Production Verticals
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-heading font-extrabold text-[#0B132B] tracking-[-0.025em] leading-[1.1]">
              Commercial Printing &amp; Advertising Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Manufactured directly in our Kadapa workshop with zero intermediaries and transparent wholesale rates.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold bg-[#0B132B] hover:bg-[#182852] text-white px-5 py-3 rounded-lg transition-colors shrink-0 self-start md:self-auto group"
          >
            <span>Browse All 12 Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICE_LIST.map((service) => (
            <article
              key={service.id}
              className="bg-white rounded-xl overflow-hidden border border-[#0B132B]/12 hover:border-[#0B132B]/35 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Uncluttered 16:10 Photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Content */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-[#F04446]">{service.index} / {service.category.toUpperCase()}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-heading font-bold text-[#0B132B] group-hover:text-[#2255D6] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-[11px] font-medium text-slate-400">
                    {service.telugu}
                  </p>

                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed line-clamp-2 pt-0.5">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Clean Hairline Actions */}
              <div className="px-5 pb-5 pt-3 border-t border-[#0B132B]/10 flex items-center justify-between gap-2">
                <Link
                  href={service.link}
                  className="text-xs font-bold text-[#0B132B] hover:text-[#2255D6] inline-flex items-center space-x-1 transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={getWhatsAppLink(service.quoteMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#F04446] hover:bg-[#D63335] text-white text-xs font-bold py-2 px-3.5 rounded-lg transition-colors inline-flex items-center space-x-1.5 active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>Quote</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
