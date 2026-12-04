"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PARTNER_COMPANIES } from "@/data/partners";

export default function PartnerMarquee() {
  const track = [...PARTNER_COMPANIES, ...PARTNER_COMPANIES];

  return (
    <section className="py-20 bg-[#F5F7F6] border-b border-slate-200 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#087F68] mb-2">
              Global Supply Network
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#10212B]">
              Strategic Manufacturing Partnerships
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2.5 max-w-2xl leading-relaxed">
              Sourcing and technical collaboration across global photovoltaic cell, wafer, and
              module manufacturers supporting utility, commercial, and industrial deployments.
            </p>
          </div>
          <Link
            href="/products?category=solar-pv-modules"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B] shrink-0"
          >
            Explore Solar PV Catalogue
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Continuous Horizontal Scrolling Logo Marquee */}
      <div className="relative w-full overflow-hidden border-y border-slate-200 bg-white">
        {/* Subtle edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="animate-partner-marquee">
          {track.map((partner, idx) => {
            const isDuplicate = idx >= PARTNER_COMPANIES.length;
            return (
              <div
                key={`${partner.slug}-${idx}`}
                aria-hidden={isDuplicate}
                className="w-[240px] sm:w-[270px] shrink-0 border-r border-slate-200 px-6 py-7 flex flex-col justify-between bg-white hover:bg-[#F5F7F6] transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] font-semibold text-[#087F68]">
                    {partner.order}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500">
                    {partner.country}
                  </span>
                </div>

                <div className="h-14 flex items-center justify-center my-2 px-2">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-11 max-w-[175px] w-auto h-auto object-contain"
                    loading="lazy"
                  />
                </div>

                <div className="pt-4 mt-3 border-t border-slate-100">
                  <p className="text-xs font-bold text-[#10212B] truncate text-center">
                    {partner.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
