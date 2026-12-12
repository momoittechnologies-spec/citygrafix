import React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/data/business";

export default function OrderSteps() {
  const steps = [
    {
      step: "01",
      title: "Choose Your Service",
      telugu: "మీ సేవను ఎంచుకోండి",
      description: "Browse our 12 in-house printing verticals and transparent wholesale rate card.",
    },
    {
      step: "02",
      title: "Share Requirements",
      telugu: "మీ వివరాలు పంపండి",
      description: "Send dimensions, CDR/PDF files, or phone photos directly to our WhatsApp Desk.",
    },
    {
      step: "03",
      title: "Approve Digital Proof",
      telugu: "కొటేషన్ కన్ఫర్మ్ చేయండి",
      description: "Confirm your direct workshop quote and approve the calibrated pre-print proof.",
    },
    {
      step: "04",
      title: "Collect or Local Dispatch",
      telugu: "ప్రింటింగ్ & డెలివరీ",
      description: "Pick up opposite Tirumala Hospital or receive fast local dispatch across Kadapa.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAFAF7] border-y border-[#0B132B]/10" id="how-it-works">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-[#0B132B]/15 gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="h-[2px] w-6 bg-[#F04446] inline-block" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B132B]">
                4-Step Workflow
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0B132B] tracking-[-0.025em]">
              From Phone to Finished Print
            </h2>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm max-w-md">
            Zero complicated paperwork. Transparent quotes and calibrated proofs straight on WhatsApp.
          </p>
        </div>

        {/* Hairline 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#0B132B]/12 bg-white border border-[#0B132B]/12 rounded-xl overflow-hidden">
          {steps.map((s) => (
            <div key={s.step} className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="font-mono text-2xl font-extrabold text-[#F04446] block">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-[#0B132B] tracking-tight">
                    {s.title}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-400 block mt-0.5">
                    {s.telugu}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Dark Ink Action Strip */}
        <div className="mt-8 bg-[#0B132B] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-heading font-bold tracking-tight">
              Ready to start your print order?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Send your CDR, PDF, PSD, or mobile photos to our Kadapa Order Desk for an immediate quote.
            </p>
          </div>

          <a
            href={getWhatsAppLink("Hello City Grafix, I want to place a printing order. Here are my requirements:")}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F04446] hover:bg-[#D63335] text-white font-bold px-5 py-3 rounded-lg transition-all text-xs sm:text-sm flex items-center justify-center space-x-2 shrink-0 w-full sm:w-auto active:scale-95 group"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>Start WhatsApp Order</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
