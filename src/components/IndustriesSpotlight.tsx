"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";

const DISPLAY_TITLES: Record<string, string> = {
  "utilities-power-generation": "Utilities & Power Generation",
  "manufacturing-industrial": "Manufacturing & Industrial",
  "commercial-real-estate": "Commercial Buildings",
  "infrastructure-construction": "Infrastructure Development",
  "renewable-energy-developers": "Renewable Energy Developers",
  "mining-natural-resources": "Mining & Natural Resources",
};

const ORDERED_SLUGS = [
  "utilities-power-generation",
  "manufacturing-industrial",
  "commercial-real-estate",
  "infrastructure-construction",
  "renewable-energy-developers",
  "mining-natural-resources",
];

export default function IndustriesSpotlight() {
  const orderedIndustries = ORDERED_SLUGS.map((slug) =>
    INDUSTRIES.find((i) => i.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [activeSlug, setActiveSlug] = useState(orderedIndustries[0]?.slug ?? "");
  const active =
    orderedIndustries.find((i) => i.slug === activeSlug) ?? orderedIndustries[0];

  if (!active) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white">
      {/* Left Interactive Sector List */}
      <div className="lg:col-span-5 divide-y divide-slate-200 border-b lg:border-b-0 lg:border-r border-slate-200">
        {orderedIndustries.map((ind, idx) => {
          const isActive = ind.slug === active.slug;
          const label = DISPLAY_TITLES[ind.slug] ?? ind.title;
          return (
            <button
              key={ind.slug}
              type="button"
              onClick={() => setActiveSlug(ind.slug)}
              className={`w-full text-left px-6 py-5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#10212B] text-white"
                  : "bg-white hover:bg-[#F5F7F6] text-[#10212B]"
              }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`font-mono text-xs font-semibold ${
                    isActive ? "text-[#DDF2E8]" : "text-[#087F68]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="text-base font-bold tracking-[-0.01em]">{label}</span>
              </div>
              <ArrowRight
                className={`w-4 h-4 shrink-0 transition-transform ${
                  isActive ? "text-[#DDF2E8] translate-x-0.5" : "text-slate-400"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Active Sector Architectural Feature */}
      <div className="lg:col-span-7 flex flex-col">
        <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-200">
          <img
            src={active.image}
            alt={DISPLAY_TITLES[active.slug] ?? active.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10212B]/70 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#DDF2E8]">
                Sector Focus
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {DISPLAY_TITLES[active.slug] ?? active.title}
              </h3>
            </div>
            <Link
              href={`/industries#${active.slug}`}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#DDF2E8] text-[#10212B] text-xs font-bold px-4 py-2 transition-colors"
            >
              Sector Profile
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-[#F5F7F6]">
          <p className="text-sm text-slate-700 leading-relaxed mb-5">
            {active.description}
          </p>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#075B4B] mb-2.5">
              Core Equipment Scope
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {active.typicalSystems.map((sys) => (
                <div
                  key={sys}
                  className="bg-white border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700 leading-snug"
                >
                  {sys}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
