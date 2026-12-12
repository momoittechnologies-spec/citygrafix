import React from "react";
import { Cpu, Layers, ShieldCheck } from "lucide-react";

export default function WhyChooseUs() {
  const pillars = [
    {
      index: "01",
      icon: Cpu,
      title: "Japanese Wide-Format Fleet",
      telugu: "అధునాతన జపనీస్ మిషనరీ",
      description:
        "Direct in-house roll-to-roll plotters, CNC laser routers, and calibrated digital presses—delivering razor-sharp CAD linework and rich outdoor UV ink density.",
      spec: "Color Calibrated • 1440 DPI",
    },
    {
      index: "02",
      icon: Layers,
      title: "Direct Workshop Pricing",
      telugu: "దళారులు లేరు - స్వచ్ఛమైన హోల్‌సేల్ రేట్లు",
      description:
        "Zero third-party broker markups. Every hoarding, signboard, visiting card, and photo frame is fabricated and billed directly from our Kadapa workshop.",
      spec: "Zero Middleman Margin",
    },
    {
      index: "03",
      icon: ShieldCheck,
      title: "Certified Heavy-Duty Materials",
      telugu: "నాణ్యమైన మెటీరియల్స్ & UV రక్షణ",
      description:
        "Built to endure Rayalaseema heat and monsoon: 340+ GSM Star Flex, Samsung IP67 waterproof LED modules, and 350 GSM velvet-matte cardstock.",
      spec: "340+ GSM • IP67 Waterproof",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#0B132B] text-white relative">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-white/15 gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#FFC83D] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC83D]">
                Workshop Engineering
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold tracking-[-0.025em] leading-tight">
              Why Kadapa Trusts City Grafix
            </h2>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm max-w-md leading-relaxed">
            From 15-minute engineering blueprints to 60-foot highway hoardings—precision machinery and honest rates under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 border border-white/15 rounded-xl overflow-hidden bg-white/[0.02]">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.index}
                className="p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:bg-white/[0.04] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#FFC83D] tracking-widest">
                      {p.index}
                    </span>
                    <Icon className="w-5 h-5 text-[#F04446]" />
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-white tracking-tight">
                      {p.title}
                    </h3>
                    <span className="text-xs font-medium text-slate-400 block mt-1">
                      {p.telugu}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {p.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                  {p.spec}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
