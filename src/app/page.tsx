import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BUSINESS_SEGMENTS, SITE_INFO, WHY_EMERALD_STRENGTHS } from "@/data/site";
import { FEATURED_PRODUCTS } from "@/data/products";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import ProductCard from "@/components/ProductCard";
import IndustriesSpotlight from "@/components/IndustriesSpotlight";
import PartnerMarquee from "@/components/PartnerMarquee";

export default function HomePage() {
  const topSegments = BUSINESS_SEGMENTS.slice(0, 2);
  const bottomSegments = BUSINESS_SEGMENTS.slice(2, 5);

  return (
    <div className="bg-white">
      {/* 1. FULL-BLEED ARCHITECTURAL HERO */}
      <section className="relative bg-[#10212B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero/solar-substation-hero.jpg"
            alt="Utility-scale solar photovoltaic power plant and high-voltage electrical substation"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#10212B]/92 via-[#10212B]/65 to-[#10212B]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10212B]/80 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-20 sm:pt-32 sm:pb-24">
          <div className="max-w-2xl border-l-2 border-[#087F68] pl-6 sm:pl-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-4">
              {SITE_INFO.companyName}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.06] text-white mb-6">
              Powering Infrastructure. Advancing Energy.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-9 max-w-xl font-normal">
              Delivering integrated energy products, electrical infrastructure, and renewable energy
              solutions for industrial, commercial, and utility-scale applications.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 bg-[#087F68] hover:bg-[#075B4B] text-white text-sm font-semibold px-7 py-4 transition-colors"
              >
                Explore Our Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#DDF2E8] text-[#10212B] text-sm font-semibold px-7 py-4 transition-colors"
              >
                Discover Our Solutions
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Quick-Jump Bar */}
        <div className="relative border-t border-white/15 bg-[#10212B]/85 backdrop-blur-[2px]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/15">
            {[
              { code: "01", title: "Solar Power Systems", href: "/solutions/solar-power-solutions" },
              { code: "02", title: "Power Infrastructure", href: "/solutions/electrical-power-infrastructure" },
              { code: "03", title: "Battery Storage (BESS)", href: "/products?category=bess" },
              { code: "04", title: "Product Catalogue A–J", href: "/products" },
            ].map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="group py-4 px-4 sm:px-5 flex items-center justify-between gap-3 hover:bg-[#075B4B]/60 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs text-[#DDF2E8] shrink-0">{item.code}</span>
                  <span className="text-xs sm:text-[13px] font-semibold text-white truncate">
                    {item.title}
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CORPORATE INTRODUCTION — EDITORIAL SPLIT */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#087F68] mb-3">
                Corporate Mandate
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#10212B] leading-[1.12]">
                Building the Infrastructure Behind Tomorrow&apos;s Energy
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Emerald Energies Infrastructure provides comprehensive energy products and
                infrastructure solutions, connecting global supply capabilities with engineering
                expertise to support the evolving energy landscape.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
                >
                  Corporate Profile
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10212B] hover:text-[#087F68]"
                >
                  Engineering &amp; Supply Services
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Structural Platform Index (Factual site architecture scope) */}
          <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-l-2 border-[#087F68] pl-4">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Catalogue</p>
              <p className="text-lg font-bold text-[#10212B] mt-1">Categories A–J</p>
              <p className="text-xs text-slate-600 mt-1">PV modules to HV substation apparatus</p>
            </div>
            <div className="border-l-2 border-slate-300 pl-4">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Solutions</p>
              <p className="text-lg font-bold text-[#10212B] mt-1">5 Core Systems</p>
              <p className="text-xs text-slate-600 mt-1">Solar, BESS, grid &amp; industrial energy</p>
            </div>
            <div className="border-l-2 border-slate-300 pl-4">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Services</p>
              <p className="text-lg font-bold text-[#10212B] mt-1">9 Delivery Scopes</p>
              <p className="text-xs text-slate-600 mt-1">Supply, procurement, engineering &amp; EPC</p>
            </div>
            <div className="border-l-2 border-slate-300 pl-4">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Sectors</p>
              <p className="text-lg font-bold text-[#10212B] mt-1">6 Key Industries</p>
              <p className="text-xs text-slate-600 mt-1">Utilities, C&amp;I, mining &amp; infrastructure</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BUSINESS SEGMENTS — 5-PANEL ASYMMETRIC EDITORIAL GRID */}
      <section className="py-20 sm:py-24 bg-[#F5F7F6] border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#087F68] mb-2">
                Core Operations
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#10212B]">
                Business Segments
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
            >
              Explore All Solutions
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Top Row: 2 Monumental Full-Bleed Feature Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
            {topSegments.map((segment, idx) => (
              <Link
                key={segment.title}
                href={segment.slug}
                className="group relative h-[360px] sm:h-[400px] overflow-hidden bg-[#10212B] block"
              >
                <img
                  src={segment.image}
                  alt={segment.title}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10212B]/95 via-[#10212B]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-8">
                  <span className="font-mono text-xs text-[#DDF2E8] block mb-2">
                    0{idx + 1} / CORE SEGMENT
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-[-0.015em] mb-2">
                    {segment.title}
                  </h3>
                  <p className="text-sm text-slate-200 max-w-lg leading-relaxed mb-4">
                    {segment.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DDF2E8] group-hover:text-white">
                    Explore Segment
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom Row: 3 Architectural Split Panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {bottomSegments.map((segment, idx) => (
              <Link
                key={segment.title}
                href={segment.slug}
                className="group bg-white border border-slate-200 hover:border-[#087F68] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200 relative">
                  <img
                    src={segment.image}
                    alt={segment.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-0 left-0 font-mono text-[11px] font-semibold bg-[#10212B] text-[#DDF2E8] px-3 py-1">
                    0{idx + 3}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#10212B] group-hover:text-[#087F68] transition-colors mb-2">
                      {segment.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {segment.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087F68]">
                    View Capabilities
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS & CATEGORY DIRECTORY */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#087F68] mb-2">
                Industrial Product Portfolio
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#10212B]">
                Featured Products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#10212B] hover:bg-[#075B4B] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors whitespace-nowrap"
            >
              Open Full Catalogue (A–J)
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          {/* Architectural Category Directory Table (A-J) */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#087F68]">
                  Catalogue Index
                </p>
                <h3 className="text-xl font-bold text-[#10212B]">
                  Complete Equipment Categories (A–J)
                </h3>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
              >
                Search &amp; Filter All Products &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200">
              {PRODUCT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className="group p-5 bg-white hover:bg-[#F5F7F6] border-r border-b border-slate-200 flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#075B4B] bg-[#DDF2E8] px-2.5 py-1 shrink-0 mt-0.5">
                      {cat.code}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#10212B] group-hover:text-[#087F68] transition-colors">
                        {cat.name}
                      </p>
                      <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#087F68] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY EMERALD ENERGIES — NUMBERED ARCHITECTURAL MANIFESTO */}
      <section className="py-20 sm:py-24 bg-[#DDF2E8]/40 border-b border-slate-200 bg-architectural-grid-light">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#075B4B] mb-2">
                Corporate Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#10212B]">
                Why Emerald Energies
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Structured industrial procurement and engineering-aligned supply supporting
                utility, commercial, and industrial energy infrastructure.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-slate-300 bg-white">
            {WHY_EMERALD_STRENGTHS.map((strength, idx) => (
              <div
                key={strength.title}
                className="p-7 border-r border-b border-slate-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                    <span className="font-mono text-2xl font-semibold text-[#087F68]">
                      0{idx + 1}
                    </span>
                    <span className="w-6 h-[2px] bg-[#087F68]" />
                  </div>
                  <h3 className="text-base font-bold text-[#10212B] leading-snug mb-3">
                    {strength.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE — INTERACTIVE SECTOR SPOTLIGHT */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#087F68] mb-2">
                Sector Applications
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#10212B]">
                Industries We Serve
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
            >
              View All Industry Profiles
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <IndustriesSpotlight />
        </div>
      </section>

      {/* 7. GLOBAL SUPPLY & MANUFACTURING PARTNERSHIPS (MARQUEE) */}
      <PartnerMarquee />

      {/* 8. CORPORATE CALL TO ACTION */}
      <section className="py-20 sm:py-24 bg-[#075B4B] text-white bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-2xl border-l-2 border-[#DDF2E8] pl-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-3">
              {SITE_INFO.tagline}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white leading-[1.12]">
              Let&apos;s Build the Future of Energy Together.
            </h2>
            <p className="text-sm sm:text-base text-[#DDF2E8]/90 mt-4 leading-relaxed">
              Submit technical requirements, equipment inquiries, or project procurement scopes
              directly to our commercial and engineering specialists.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-[#DDF2E8] text-[#10212B] text-sm font-bold px-8 py-4 transition-colors"
            >
              Contact Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
