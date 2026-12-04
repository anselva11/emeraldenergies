import React from "react";
import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for ${SITE_INFO.companyName}.`,
};

export default function TermsPage() {
  return (
    <div className="bg-white py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#087F68]">
          Legal &amp; Governance
        </p>
        <h1 className="text-3xl font-bold text-[#10212B]">Terms &amp; Conditions</h1>
        <p className="text-xs text-slate-500">
          Template Corporate Terms Notice — Customize with applicable commercial terms prior to
          production release.
        </p>
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed border-t border-slate-200 pt-6">
          <p>
            Information published on the {SITE_INFO.companyName} website is provided for general
            corporate overview and preliminary product specification discovery.
          </p>
          <h2 className="text-base font-bold text-[#10212B] pt-2">1. Technical Specifications &amp; Availability</h2>
          <p>
            All product specifications marked as pending manufacturer datasheet are subject to
            confirmation through formal technical submittals. {SITE_INFO.pricingNotice}
          </p>
          <h2 className="text-base font-bold text-[#10212B] pt-2">2. Commercial Agreements</h2>
          <p>
            Equipment supply, engineering, and project delivery engagements are governed exclusively
            by formally executed commercial quotations and supply agreements.
          </p>
        </div>
      </div>
    </div>
  );
}
