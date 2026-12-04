import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, FileEdit } from "lucide-react";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";

export async function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <div className="bg-white">
      <div className="bg-[#F5F7F6] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between text-xs">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 font-semibold text-[#087F68] hover:text-[#075B4B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Insights &amp; News
          </Link>
          <span className="text-slate-500">{article.category}</span>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
          <span className="font-bold uppercase tracking-wider text-[#075B4B] bg-[#DDF2E8] px-2.5 py-1 rounded-sm">
            {article.category}
          </span>
          {article.isDraft && (
            <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider bg-[#10212B] text-white px-2.5 py-1 rounded-sm">
              <FileEdit className="w-3 h-3" />
              Draft Content
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            {article.publishedDate}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#10212B] leading-tight mb-6">
          {article.title}
        </h1>

        <div className="aspect-[16/9] bg-slate-100 border border-slate-200 rounded-sm overflow-hidden mb-8">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-5 text-base text-slate-700 leading-relaxed">
          {article.content.map((para, i) => (
            <p key={i} className={i === 0 ? "p-4 bg-[#F5F7F6] border-l-4 border-[#087F68] text-sm text-slate-600" : ""}>
              {para}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
