import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { SOLUTIONS, getSolutionBySlug } from "@/data/solutions";
import { getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export async function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return { title: "Solution Not Found" };
  return {
    title: solution.title,
    description: solution.description,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  const relatedCategories = solution.relatedCategorySlugs
    .map((s) => getCategoryBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const sampleProducts = relatedCategories
    .flatMap((cat) => getProductsByCategory(cat.slug).slice(0, 1))
    .slice(0, 3);

  return (
    <div className="bg-white">
      <div className="bg-[#F5F7F6] border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex items-center justify-between text-xs">
          <nav className="flex items-center gap-2 text-slate-600">
            <Link href="/" className="hover:text-[#087F68]">
              Home
            </Link>
            <span>/</span>
            <Link href="/solutions" className="hover:text-[#087F68]">
              Solutions
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#10212B]">{solution.title}</span>
          </nav>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 font-semibold text-[#087F68] hover:text-[#075B4B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Solutions
          </Link>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="relative bg-[#10212B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={solution.image}
            alt={solution.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#10212B]/95 via-[#10212B]/80 to-[#10212B]/40" />
        </div>
        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="border-l-2 border-[#087F68] pl-6 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-3">
              Integrated Energy Solution
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white mb-4">
              {solution.title}
            </h1>
            <p className="text-base sm:text-lg text-[#DDF2E8] font-medium mb-4">
              {solution.tagline}
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-8">
              {solution.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact?mode=quote"
                className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-xs font-bold uppercase tracking-wider px-6 py-4 transition-colors"
              >
                Request Solution Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#DDF2E8] text-[#10212B] text-xs font-bold uppercase tracking-wider px-6 py-4 transition-colors"
              >
                Browse Equipment Catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-xs uppercase tracking-wider text-[#087F68] mb-2">
              Architectural Overview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#10212B] mb-3">
              System Overview
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">{solution.overview}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-slate-200">
            <div className="bg-[#F5F7F6] border-r border-b border-slate-200 p-7">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#075B4B] mb-5">
                01 / Target Applications
              </h3>
              <ul className="space-y-3">
                {solution.applications.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#087F68] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border-r border-b border-slate-200 p-7">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#075B4B] mb-5">
                02 / Key Equipment Scope
              </h3>
              <ul className="space-y-3">
                {solution.keyComponents.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Layers className="w-4 h-4 text-[#087F68] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#DDF2E8]/45 border-r border-b border-slate-200 p-7">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#075B4B] mb-5">
                03 / Engineering &amp; Integration
              </h3>
              <ul className="space-y-3">
                {solution.engineeringScope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#075B4B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Product Categories & Sample Equipment */}
      <section className="py-16 bg-[#F5F7F6]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#10212B] mb-5">
              Related Product Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
              {relatedCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className="border-r border-b border-slate-200 hover:bg-[#DDF2E8]/35 p-6 transition-colors"
                >
                  <span className="inline-block font-mono text-xs font-bold text-[#075B4B] bg-[#DDF2E8] px-2 py-0.5 mb-3">
                    Category {cat.code}
                  </span>
                  <h3 className="text-sm font-bold text-[#10212B] mb-1.5">{cat.name}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{cat.description}</p>
                </Link>
              ))}
            </div>
          </div>

          {sampleProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#10212B] mb-5">
                Representative Equipment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sampleProducts.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
