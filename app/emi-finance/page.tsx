import React from "react";
import type { Metadata } from "next";
import EmiFinanceSection from "@/components/home/EmiFinanceSection";

export const metadata: Metadata = {
  title: "Easy EMI Services for Printing & Signage | City Grafix Kadapa",
  description:
    "Get your printing and signage needs fulfilled at City Grafix with easy EMI services. Conveniently pay monthly while accessing top-quality digital printing, Star Flex banners, and 3D LED signage in Kadapa.",
  alternates: {
    canonical: "https://www.citygrafix.in/emi-finance",
  },
};

export default function EmiFinancePage() {
  return (
    <div className="min-h-screen bg-[#0B132B]">
      <EmiFinanceSection />
    </div>
  );
}
