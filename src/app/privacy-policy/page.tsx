import React from "react";
import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_INFO.companyName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#087F68]">
          Legal &amp; Governance
        </p>
        <h1 className="text-3xl font-bold text-[#10212B]">Privacy Policy</h1>
        <p className="text-xs text-slate-500">
          Template Corporate Governance Notice — Customize with jurisdiction-specific legal counsel
          details prior to production release.
        </p>
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed border-t border-slate-200 pt-6">
          <p>
            {SITE_INFO.companyName} respects the privacy of corporate visitors, prospective clients,
            and commercial partners interacting with our website and product inquiry forms.
          </p>
          <h2 className="text-base font-bold text-[#10212B] pt-2">1. Information Submitted via Inquiries</h2>
          <p>
            Contact details and project parameters submitted through Quote Request, Catalogue
            Request, and Sales Contact forms are used solely to respond to your commercial and
            technical request.
          </p>
          <h2 className="text-base font-bold text-[#10212B] pt-2">2. Data Protection Inquiries</h2>
          <p>
            For questions regarding submitted contact information, please reach our corporate desk
            via {SITE_INFO.contactPlaceholders.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
