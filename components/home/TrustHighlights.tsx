import React from "react";

export default function TrustHighlights() {
  const metrics = [
    {
      index: "01",
      value: "Since 2014",
      label: "Kadapa Workshop",
      telugu: "2014 నుండి కడపలో",
    },
    {
      index: "02",
      value: "15 Min – Same Day",
      label: "Express Turnaround",
      telugu: "వేగవంతమైన డెలివరీ",
    },
    {
      index: "03",
      value: "Open 7 Days",
      label: "09:30 AM – 09:30 PM",
      telugu: "వారంలో 7 రోజులు",
    },
    {
      index: "04",
      value: "5.0 ★ Google",
      label: "100+ Verified Reviews",
      telugu: "కస్టమర్ల విశ్వాసం",
    },
  ];

  return (
    <section
      aria-label="Workshop Key Facts"
      className="bg-white border-b border-[#0B132B]/10 relative z-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#0B132B]/10">
          {metrics.map((item) => (
            <div
              key={item.index}
              className="py-5 sm:py-6 px-3 sm:px-6 flex flex-col justify-between odd:border-r odd:border-[#0B132B]/10 lg:odd:border-r-0"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#F04446]">
                  {item.index}
                </span>
                <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                  {item.telugu}
                </span>
              </div>
              <div className="font-heading font-extrabold text-[#0B132B] text-base sm:text-lg tracking-tight">
                {item.value}
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
