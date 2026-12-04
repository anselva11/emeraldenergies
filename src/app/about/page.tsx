import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BUSINESS_SEGMENTS, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Building Reliable Energy Infrastructure for a Sustainable Future. Learn about Emerald Energies Infrastructure corporate profile, vision, mission, and business principles.",
};

const BUSINESS_PRINCIPLES = [
  {
    title: "Technical Integrity",
    description:
      "Every equipment recommendation and system package is grounded in verifiable specifications, applicable electrical standards, and realistic operating requirements.",
  },
  {
    title: "Supply Accountability",
    description:
      "We prioritize transparent manufacturer sourcing, clear documentation, and honest commercial communication regarding availability and lead times.",
  },
  {
    title: "Engineering Alignment",
    description:
      "Products are selected and coordinated as coherent subsystems—ensuring compatibility across generation, conversion, protection, and storage interfaces.",
  },
  {
    title: "Long-Term Reliability",
    description:
      "We structure relationships around durable infrastructure performance, safety compliance, and responsive post-supply technical support.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-16 border-b border-slate-800 bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-l-2 border-[#087F68] pl-6 max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-3">
              About {SITE_INFO.companyName}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white leading-tight mb-4">
              Building Reliable Energy Infrastructure for a Sustainable Future.
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {SITE_INFO.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview & Corporate Profile */}
      <section id="corporate-profile" className="py-16 border-b border-slate-200 scroll-mt-28">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#087F68]">
              01 / Company Overview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B]">
              Integrated Energy Equipment Supply &amp; Infrastructure Solutions
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {SITE_INFO.positioning}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Operating across renewable energy generation, battery energy storage systems (BESS),
              and electrical power distribution infrastructure, Emerald Energies Infrastructure
              serves industrial facilities, commercial enterprises, utilities, and project
              developers seeking coordinated equipment sourcing and engineering-oriented delivery.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F5F7F6] border border-slate-200 p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#075B4B] mb-5">
              02 / Corporate Profile
            </p>
            <dl className="divide-y divide-slate-200 text-sm">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-5 font-semibold text-[#10212B]">Corporate Name</dt>
                <dd className="sm:col-span-7 text-slate-700">{SITE_INFO.companyName}</dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-5 font-semibold text-[#10212B]">Positioning</dt>
                <dd className="sm:col-span-7 text-slate-700">
                  Independent Energy Infrastructure &amp; Renewable Energy Solutions Provider
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-5 font-semibold text-[#10212B]">Core Focus</dt>
                <dd className="sm:col-span-7 text-slate-700">
                  Solar Power Systems, BESS, Transformers, Switchgear, Electrical Infrastructure &amp; EPC
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-5 font-semibold text-[#10212B]">Brand Tagline</dt>
                <dd className="sm:col-span-7 text-slate-700">{SITE_INFO.tagline}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-[#DDF2E8]/40 border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 border border-slate-300 bg-white">
          <div className="p-8 sm:p-10 border-b md:border-b-0 md:border-r border-slate-300">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#087F68] mb-3">
              03 / Our Vision
            </p>
            <h2 className="text-2xl font-bold text-[#10212B] mb-3">
              Dependable Clean Energy &amp; Resilient Power Networks
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              To support the transition toward resilient, low-emission power infrastructure by
              making dependable renewable generation, energy storage, and electrical distribution
              equipment accessible to industrial, commercial, and utility projects.
            </p>
          </div>

          <div className="p-8 sm:p-10">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#087F68] mb-3">
              04 / Our Mission
            </p>
            <h2 className="text-2xl font-bold text-[#10212B] mb-3">
              Connecting Supply Capabilities with Engineering Discipline
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              To deliver verified industrial products, transparent procurement execution, and
              engineering-oriented energy solutions that enable our clients to build, expand, and
              operate electrical infrastructure with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Business Principles */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#087F68] mb-2">
              05 / Operating Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B]">
              Business Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
            {BUSINESS_PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#F5F7F6] border-r border-b border-slate-200 p-7"
              >
                <span className="font-mono text-xl font-semibold text-[#087F68] block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#10212B] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Business Segments */}
      <section id="business-segments" className="py-16 bg-[#F5F7F6] border-b border-slate-200 scroll-mt-28">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#087F68] mb-2">
              06 / Portfolio Scope
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B]">
              Our Business Segments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white">
            {BUSINESS_SEGMENTS.map((seg, idx) => (
              <Link
                key={seg.title}
                href={seg.slug}
                className="group border-r border-b border-slate-200 hover:bg-[#DDF2E8]/30 p-7 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#087F68] font-semibold block mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[#10212B] group-hover:text-[#087F68] mb-2">
                    {seg.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{seg.description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087F68]">
                  Explore Segment
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach & Corporate Commitment */}
      <section className="py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 border border-slate-200">
          <div className="p-8 sm:p-10 bg-white border-b lg:border-b-0 lg:border-r border-slate-200">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#087F68] mb-2">
              07 / Methodology
            </p>
            <h2 className="text-2xl font-bold text-[#10212B] mb-4">Our Approach</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              Energy infrastructure requires disciplined coordination from initial equipment sizing
              through site commissioning. Rather than treating components in isolation, we evaluate
              how photovoltaic modules, inverters, battery racks, PCS units, transformers, and
              protective switchgear perform together under real site operating conditions.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our workflow pairs structured bill-of-materials procurement with technical datasheet
              review so engineering teams and project owners receive clear, auditable equipment
              specifications.
            </p>
          </div>

          <div className="bg-[#10212B] text-white p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#DDF2E8] mb-2">
                08 / Long-Term Stewardship
              </p>
              <h2 className="text-2xl font-bold text-white mb-4">Corporate Commitment</h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Emerald Energies Infrastructure is committed to advancing practical, sustainable
                energy development through honest technical communication, safety-conscious
                electrical specification, and dependable commercial partnerships.
              </p>
            </div>
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-xs font-bold uppercase tracking-wider px-6 py-4 transition-colors"
              >
                Connect with Our Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
