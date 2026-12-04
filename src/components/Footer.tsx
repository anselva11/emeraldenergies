import React from "react";
import Link from "next/link";
import { SITE_INFO } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-[#10212B] text-white border-t border-slate-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/images/emerald-logo.png"
                alt={SITE_INFO.companyName}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-semibold text-[#DDF2E8] tracking-wide">
              {SITE_INFO.tagline}
            </p>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              {SITE_INFO.positioning}
            </p>
            <div className="pt-3 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
              <p>
                <a
                  href={`mailto:${SITE_INFO.contactPlaceholders.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_INFO.contactPlaceholders.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${SITE_INFO.contactPlaceholders.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_INFO.contactPlaceholders.phone}
                </a>
              </p>
              <p className="text-slate-400">{SITE_INFO.contactPlaceholders.headquarters}</p>
            </div>
          </div>

          {/* 5 Structured Corporate Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DDF2E8] mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about#corporate-profile" className="hover:text-white transition-colors">
                    Corporate Profile
                  </Link>
                </li>
                <li>
                  <Link href="/about#business-segments" className="hover:text-white transition-colors">
                    Business Overview
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DDF2E8] mb-4">
                Products
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/products?category=solar-pv-modules" className="hover:text-white transition-colors">
                    Solar PV Modules
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=solar-inverters" className="hover:text-white transition-colors">
                    Solar Inverters
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=solar-mounting-structures" className="hover:text-white transition-colors">
                    Mounting Structures
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=electrical-protection-switchgear" className="hover:text-white transition-colors">
                    Electrical Equipment
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=bess" className="hover:text-white transition-colors">
                    BESS
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=power-infrastructure-equipment" className="hover:text-white transition-colors">
                    Power Infrastructure
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DDF2E8] mb-4">
                Solutions
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/solutions/solar-power-solutions" className="hover:text-white transition-colors">
                    Solar Power
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/battery-energy-storage-solutions" className="hover:text-white transition-colors">
                    Energy Storage
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/renewable-energy-integration" className="hover:text-white transition-colors">
                    Renewable Energy
                  </Link>
                </li>
                <li>
                  <Link href="/solutions/electrical-power-infrastructure" className="hover:text-white transition-colors">
                    Electrical Infrastructure
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DDF2E8] mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/services#product-supply-distribution" className="hover:text-white transition-colors">
                    Product Supply
                  </Link>
                </li>
                <li>
                  <Link href="/services#international-procurement" className="hover:text-white transition-colors">
                    Procurement
                  </Link>
                </li>
                <li>
                  <Link href="/services#engineering-design" className="hover:text-white transition-colors">
                    Engineering
                  </Link>
                </li>
                <li>
                  <Link href="/services#epc" className="hover:text-white transition-colors">
                    EPC
                  </Link>
                </li>
                <li>
                  <Link href="/services#operation-maintenance" className="hover:text-white transition-colors">
                    Maintenance
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DDF2E8] mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact?mode=quote" className="hover:text-white transition-colors">
                    Request a Quote
                  </Link>
                </li>
                <li>
                  <Link href="/contact?mode=inquiry" className="hover:text-white transition-colors">
                    Product Inquiry
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {SITE_INFO.legal.copyrightYear} {SITE_INFO.legal.copyrightOwner}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
