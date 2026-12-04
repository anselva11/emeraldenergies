import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Calendar, FileEdit } from "lucide-react";
import { INSIGHTS } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights & News",
  description:
    "Editorial insights on renewable energy, solar power systems, battery energy storage (BESS), power infrastructure, and industry developments.",
};

export default function InsightsPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#10212B] text-white py-14 border-b border-slate-800 bg-architectural-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-l-2 border-[#087F68] pl-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DDF2E8] mb-2">
              Editorial &amp; Industry Perspectives
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
              Insights &amp; News
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Technical commentary and sector updates across renewable energy, solar generation,
              battery energy storage systems, and electrical power infrastructure.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#DDF2E8]/45 border-b border-[#087F68]/20 py-4">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center gap-2.5 text-xs sm:text-sm text-[#075B4B]">
          <FileEdit className="w-4 h-4 shrink-0" />
          <span>
            <span className="font-bold">Editorial Placeholder Notice:</span> Articles below are
            clearly marked as <span className="font-semibold">Draft Content</span> structural
            placeholders until official Emerald Energies Infrastructure publications are released.
          </span>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSIGHTS.map((article) => (
            <article
              key={article.slug}
              className="group bg-white border border-slate-200 flex flex-col hover:border-[#087F68] transition-colors"
            >
              <Link
                href={`/insights/${article.slug}`}
                className="aspect-[16/10] bg-slate-100 overflow-hidden block relative border-b border-slate-200"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                {article.isDraft && (
                  <span className="absolute top-0 left-0 font-mono text-[10.5px] font-semibold uppercase tracking-wider bg-[#10212B] text-[#DDF2E8] px-3 py-1">
                    Draft Content
                  </span>
                )}
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#087F68]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      <Calendar className="w-3 h-3" />
                      {article.publishedDate}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#10212B] leading-snug mb-2.5 group-hover:text-[#087F68] transition-colors">
                    <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
                  >
                    Read Article
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
