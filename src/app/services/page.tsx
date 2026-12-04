import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product Supply & Distribution, International and Project Procurement, Engineering & Design, EPC, Electrical Installation, System Integration, Testing & Commissioning, and O&M.",
};

export default function ServicesPage() {
  const supplyServices = SERVICES.filter(
    (s) => s.classification === "Product Supply & Procurement"
  );
  const deliveryServices = SERVICES.filter(
    (s) => s.classification === "Engineering, Project Delivery & Lifecycle Services"
  );

  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-14 border-b border-slate-800 bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-l-2 border-[#087F68] pl-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-2">
              Supply, Engineering &amp; Project Delivery
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
              Services &amp; Capabilities
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Emerald Energies Infrastructure distinguishes clearly between physical equipment supply
              and qualified engineering, installation, integration, and lifecycle project services.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#DDF2E8]/45 border-b border-[#087F68]/20 py-5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#075B4B] shrink-0 mt-0.5" />
          <p className="text-sm text-[#10212B] leading-relaxed">
            <span className="font-bold">Scope Clarity:</span> Equipment listed in our{" "}
            <Link href="/products" className="font-semibold text-[#075B4B] underline underline-offset-2">
              Products Catalogue
            </Link>{" "}
            is supplied through Emerald Energies Infrastructure commercial procurement channels,
            while engineering, EPC, field installation, commissioning, and O&amp;M services below
            are scoped and qualified individually per project location, regulatory licensing, and
            technical requirements.
          </p>
        </div>
      </section>

      {/* Group 1 */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#087F68] mb-1">
              01 / Commercial Equipment Supply
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B]">
              Product Supply &amp; Procurement Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-slate-200">
            {supplyServices.map((srv, idx) => (
              <div
                key={srv.id}
                id={srv.id}
                className="bg-white border-r border-b border-slate-200 p-7 flex flex-col justify-between scroll-mt-32"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                    <span className="font-mono text-lg font-semibold text-[#087F68]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-wider bg-[#DDF2E8] text-[#075B4B] px-2.5 py-1">
                      Supply &amp; Procurement
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#10212B] mb-2">{srv.title}</h3>
                  <p className="text-sm font-medium text-slate-700 mb-3">{srv.summary}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{srv.description}</p>
                  <ul className="space-y-2 mb-6">
                    {srv.scopeItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#087F68] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="font-mono text-[11px] text-slate-500 pt-4 border-t border-slate-100">
                  {srv.availabilityNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Group 2 */}
      <section className="py-16 bg-[#F5F7F6] border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#087F68] mb-1">
              02 / Qualified Project Execution
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B]">
              Engineering, EPC, Installation &amp; Lifecycle Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white">
            {deliveryServices.map((srv, idx) => (
              <div
                key={srv.id}
                id={srv.id}
                className="border-r border-b border-slate-200 p-7 flex flex-col justify-between scroll-mt-32"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                    <span className="font-mono text-lg font-semibold text-[#10212B]">
                      0{idx + 4}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-wider bg-[#10212B] text-[#DDF2E8] px-2.5 py-1">
                      Qualified Scope
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#10212B] mb-2">{srv.title}</h3>
                  <p className="text-sm font-medium text-slate-700 mb-3">{srv.summary}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{srv.description}</p>
                  <ul className="space-y-2 mb-6">
                    {srv.scopeItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#087F68] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="font-mono text-[11px] text-slate-500 pt-4 border-t border-slate-100">
                  {srv.availabilityNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-[#DDF2E8]/45 border border-[#087F68]/30 p-8 sm:p-10">
          <div>
            <h2 className="text-2xl font-bold text-[#10212B] mb-2">
              Need Equipment Supply or Project Engineering Scoping?
            </h2>
            <p className="text-sm text-slate-700 max-w-2xl">
              Share your bill of materials, single-line diagram, or project requirements with our
              team to confirm service qualification and procurement scheduling.
            </p>
          </div>
          <Link
            href="/contact?mode=quote"
            className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-xs font-bold uppercase tracking-wider px-6 py-4 transition-colors shrink-0"
          >
            Contact Our Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
