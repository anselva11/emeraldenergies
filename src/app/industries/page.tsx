import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Energy infrastructure and renewable energy solutions across Utilities, Renewable Developers, Manufacturing, Commercial Real Estate, Mining, and Infrastructure.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-14 border-b border-slate-800 bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-l-2 border-[#087F68] pl-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-2">
              Sector Coverage
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
              Industries We Serve
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Tailored electrical power infrastructure, photovoltaic systems, and battery storage
              hardware aligned with the operational requirements of core industrial and utility sectors.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          {INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.slug}
              id={industry.slug}
              className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white scroll-mt-32"
            >
              <div
                className={`lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-slate-100 overflow-hidden border-b lg:border-b-0 ${
                  idx % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                } border-slate-200`}
              >
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#087F68] mr-2">
                      0{idx + 1}
                    </span>
                    {industry.solutionsFocus.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] font-semibold bg-[#DDF2E8] text-[#075B4B] px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B] mb-2">
                    {industry.title}
                  </h2>
                  <p className="text-sm font-semibold text-slate-700 mb-3">{industry.summary}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {industry.description}
                  </p>

                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#10212B] mb-3">
                    Relevant Equipment &amp; Systems
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                    {industry.typicalSystems.map((sys) => (
                      <li key={sys} className="flex items-start gap-2 text-xs text-slate-700 bg-[#F5F7F6] p-3 border border-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#087F68] shrink-0 mt-0.5" />
                        <span>{sys}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-200 flex flex-wrap gap-5">
                  <Link
                    href="/contact?mode=quote"
                    className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                  >
                    Request Sector Consultation
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#10212B] hover:text-[#087F68]"
                  >
                    Browse Product Catalogue
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
