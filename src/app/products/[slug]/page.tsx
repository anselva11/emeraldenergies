import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  Layers,
  MessageSquare,
} from "lucide-react";
import { ALL_PRODUCTS, getProductBySlug, getRelatedProducts } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { SITE_INFO } from "@/data/site";
import ProductCard from "@/components/ProductCard";
import InquiryForm from "@/components/InquiryForm";

export async function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product, 3);

  return (
    <div className="bg-white">
      {/* Breadcrumb Strip */}
      <div className="bg-[#F5F7F6] border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-slate-600">
            <Link href="/" className="hover:text-[#087F68]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#087F68]">
              Products
            </Link>
            {category && (
              <>
                <span>/</span>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="hover:text-[#087F68]"
                >
                  {category.code}. {category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="font-semibold text-[#10212B]">{product.name}</span>
          </nav>

          <Link
            href={category ? `/products?category=${category.slug}` : "/products"}
            className="inline-flex items-center gap-1.5 font-semibold text-[#087F68] hover:text-[#075B4B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to {category?.shortName ?? "Catalogue"}
          </Link>
        </div>
      </div>

      {/* Primary Product Overview */}
      <section className="py-12 border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Large Product Photograph */}
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] bg-[#F5F7F6] border border-slate-200 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {category && (
                  <span className="absolute top-0 left-0 font-mono text-xs font-semibold uppercase tracking-wider bg-[#10212B] text-white px-3 py-1.5">
                    Category {category.code}
                  </span>
                )}
              </div>
              <p className="font-mono text-[11px] text-slate-500 mt-3">
                Representative industrial product photograph. Final physical dimensions and terminal
                details follow the confirmed manufacturer datasheet.
              </p>
            </div>

            {/* Product Summary & Primary CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {category && (
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#075B4B] bg-[#DDF2E8] px-2.5 py-1">
                      Category {category.code} &middot; {category.name}
                    </span>
                  )}
                  {product.bessClassification && (
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 ${
                        product.bessClassification === "Integrated BESS Solution"
                          ? "bg-[#087F68] text-white"
                          : "bg-[#10212B] text-[#DDF2E8]"
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      {product.bessClassification}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#10212B] leading-tight">
                  {product.name}
                </h1>
                <p className="font-mono text-xs text-slate-500 mt-2.5">
                  Type: {product.productType} &middot; Voltage Class: {product.voltageClass}
                  {product.manufacturer ? ` · Manufacturer: ${product.manufacturer}` : ""}
                </p>
              </div>

              <p className="text-base text-slate-700 leading-relaxed">{product.description}</p>

              {/* Pricing / Availability Notice */}
              <div className="bg-[#F5F7F6] border-l-4 border-[#087F68] p-4 border-t border-r border-b border-slate-200">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#075B4B] mb-1">
                  Pricing &amp; Availability
                </p>
                <p className="text-sm font-semibold text-[#10212B]">
                  {SITE_INFO.pricingNotice}
                </p>
              </div>

              {/* Two Main Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#product-inquiry"
                  className="inline-flex items-center justify-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-xs font-bold uppercase tracking-wider px-6 py-4 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Request a Quote
                </a>
                <a
                  href={`/api/datasheet/${product.slug}`}
                  download={`emerald-energies-${product.slug}-datasheet.pdf`}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F7F6] border border-slate-300 hover:border-[#087F68] text-[#10212B] text-xs font-bold uppercase tracking-wider px-6 py-4 transition-colors"
                >
                  <Download className="w-4 h-4 text-[#087F68]" />
                  Download Datasheet
                </a>
              </div>

              {/* Key Features */}
              <div className="pt-5 border-t border-slate-200">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#10212B] mb-3.5">
                  Key Engineering Features
                </h2>
                <ul className="space-y-2.5">
                  {product.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#087F68] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications, Applications, Configurations & Documentation */}
      <section className="py-14 bg-[#F5F7F6] border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-slate-200">
              <div className="px-6 py-4 bg-[#10212B] text-white flex items-center justify-between">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider">
                  Technical Specifications
                </h2>
                <span className="font-mono text-[11px] text-[#DDF2E8]">
                  Datasheet-Ready Parameters
                </span>
              </div>
              <div className="divide-y divide-slate-200">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5 gap-2 text-sm"
                  >
                    <div className="sm:col-span-5 font-semibold text-[#10212B]">
                      {spec.label}
                    </div>
                    <div className="sm:col-span-7 text-slate-700">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 p-6">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#10212B] mb-3.5">
                  Applications
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="text-xs font-semibold bg-[#DDF2E8] text-[#075B4B] px-3 py-1.5"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#10212B] mb-3.5">
                  Available Configurations
                </h2>
                <ul className="space-y-2.5">
                  {product.availableConfigurations.map((cfg) => (
                    <li key={cfg} className="text-sm text-slate-700 flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#087F68] mt-2 shrink-0" />
                      <span>{cfg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 p-6">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#10212B] mb-3">
                  Technical Documentation
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {product.documentationNote}
                </p>
                <a
                  href={`/api/datasheet/${product.slug}`}
                  download={`emerald-energies-${product.slug}-datasheet.pdf`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
                >
                  <FileText className="w-4 h-4" />
                  Download Specification Sheet (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#10212B] mb-6">
            Related Equipment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <ProductCard key={rel.slug} product={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Product Inquiry / Quote Form */}
      <section id="product-inquiry" className="py-16 bg-[#F5F7F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087F68] mb-1">
              Commercial &amp; Technical Desk
            </p>
            <h2 className="text-2xl font-bold text-[#10212B]">
              Inquire About {product.name}
            </h2>
          </div>
          <InquiryForm
            defaultMode="quote"
            defaultCategory={category?.name ?? ""}
            defaultProduct={product.name}
          />
        </div>
      </section>
    </div>
  );
}
