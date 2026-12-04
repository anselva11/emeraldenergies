import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Integrated Solar Power, Battery Energy Storage, Electrical Power Infrastructure, Renewable Energy Integration, and Industrial Energy Solutions.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-14 border-b border-slate-800 bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-l-2 border-[#087F68] pl-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-2">
              Integrated Systems &amp; Architectures
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
              Energy Infrastructure Solutions
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Engineered equipment combinations and technical architectures across photovoltaic
              generation, battery energy storage, substation distribution, and industrial facilities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          {SOLUTIONS.map((sol, idx) => (
            <div
              key={sol.slug}
              className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white hover:border-[#087F68] transition-colors"
            >
              <div
                className={`lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-slate-100 overflow-hidden border-b lg:border-b-0 ${
                  idx % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                } border-slate-200`}
              >
                <img
                  src={sol.image}
                  alt={sol.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087F68] mb-2">
                    0{idx + 1} / Solution Architecture
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B] mb-2">
                    {sol.title}
                  </h2>
                  <p className="text-sm font-semibold text-[#075B4B] mb-3">{sol.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{sol.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {sol.applications.slice(0, 4).map((app) => (
                      <div key={app} className="flex items-start gap-2 text-xs text-slate-700 bg-[#F5F7F6] p-3 border border-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#087F68] shrink-0 mt-0.5" />
                        <span>{app}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                  >
                    Explore Solution Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/contact?mode=quote"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#10212B] hover:text-[#087F68]"
                  >
                    Discuss Project Scope
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
