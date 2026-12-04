import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Careers",
  description: `Careers at ${SITE_INFO.companyName}.`,
};

export default function CareersPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DDF2E8] mb-2">
            {SITE_INFO.companyName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Careers</h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Opportunities across electrical engineering, renewable energy procurement, and project
            delivery.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#F5F7F6] border border-slate-200 rounded-sm p-8 space-y-5">
          <h2 className="text-2xl font-bold text-[#10212B]">Talent &amp; Engineering Inquiries</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Specific open positions and regional office listings are maintained upon official
            corporate release. Professionals with backgrounds in solar power systems, battery
            energy storage, medium/high-voltage switchgear, or international energy procurement may
            reach out through our contact desk.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
          >
            Contact Our Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
