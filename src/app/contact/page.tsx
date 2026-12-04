import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, Building2 } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact Emerald Energies Infrastructure to submit a product inquiry, request a quote, request a product catalogue, or connect with our sales team.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-14 border-b border-slate-800 bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-l-2 border-[#087F68] pl-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-2">
              Commercial &amp; Technical Inquiries
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
              Contact &amp; Request a Quote
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Connect with our commercial and engineering teams for equipment pricing, technical
              datasheets, project procurement packages, or product catalogue requests.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F5F7F6]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 p-7 space-y-5">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#087F68] mb-1">
                  Corporate Desk
                </p>
                <h2 className="text-lg font-bold text-[#10212B]">{SITE_INFO.companyName}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Direct corporate, procurement, and technical inquiry desk.
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-slate-200 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#087F68] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-[#10212B]">Corporate Email</p>
                    <a
                      href={`mailto:${SITE_INFO.contactPlaceholders.email}`}
                      className="text-xs text-[#087F68] hover:text-[#075B4B] font-medium"
                    >
                      {SITE_INFO.contactPlaceholders.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#087F68] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-[#10212B]">Telephone</p>
                    <a
                      href={`tel:${SITE_INFO.contactPlaceholders.phone}`}
                      className="text-xs text-slate-700 hover:text-[#087F68] font-medium"
                    >
                      {SITE_INFO.contactPlaceholders.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#087F68] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-[#10212B]">Location</p>
                    <p className="text-xs text-slate-700 font-medium">
                      {SITE_INFO.contactPlaceholders.headquarters}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#087F68] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-[#10212B]">Business Hours</p>
                    <p className="text-xs text-slate-600">
                      {SITE_INFO.contactPlaceholders.businessHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#087F68] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-[#10212B]">Corporate Channels</p>
                    <p className="text-xs text-slate-600">
                      {SITE_INFO.contactPlaceholders.socialNotice}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#DDF2E8]/50 border-l-4 border-[#087F68] border-t border-r border-b border-slate-200 p-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#075B4B] mb-2">
                Pricing &amp; Availability Policy
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                {SITE_INFO.pricingNotice} Equipment quotations are issued based on confirmed project
                specifications, required quantities, destination incoterms, and current supplier
                production schedules.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="bg-white border border-slate-200 p-8 text-sm text-slate-500">
                  Loading inquiry form...
                </div>
              }
            >
              <ContactPageClient />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
