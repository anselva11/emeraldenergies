import React, { Suspense } from "react";
import type { Metadata } from "next";
import ProductCatalogueClient from "@/components/ProductCatalogueClient";

export const metadata: Metadata = {
  title: "Products Catalogue",
  description:
    "Explore Emerald Energies Infrastructure industrial equipment catalogue across Solar PV Modules, Solar Inverters, Mounting Structures, Transformers, Switchgear, BESS, and Renewable Energy Equipment.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-14 border-b border-slate-800 bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-l-2 border-[#087F68] pl-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-2">
              Industrial Equipment Portfolio &middot; Categories A–J
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
              Products &amp; Technical Catalogue
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Structured equipment directory spanning photovoltaic generation, power conversion,
              structural mounting, electrical protection, transformers, and battery energy storage
              systems.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-slate-500">
                Loading product catalogue...
              </div>
            }
          >
            <ProductCatalogueClient />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
