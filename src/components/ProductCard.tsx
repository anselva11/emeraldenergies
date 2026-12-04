import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Product } from "@/data/types";
import { getCategoryBySlug } from "@/data/categories";

interface ProductCardProps {
  product: Product;
  showCategoryBadge?: boolean;
}

export default function ProductCard({
  product,
  showCategoryBadge = true,
}: ProductCardProps) {
  const category = getCategoryBySlug(product.categorySlug);

  return (
    <article className="group bg-white border border-slate-200 flex flex-col hover:border-[#087F68] transition-colors duration-200">
      {/* Visual Stage */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] bg-[#F5F7F6] overflow-hidden block border-b border-slate-200"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          loading="lazy"
        />
        {category && (
          <span className="absolute top-0 left-0 font-mono text-[10.5px] font-semibold tracking-wider uppercase bg-white/95 text-[#10212B] px-2.5 py-1 border-r border-b border-slate-200">
            CAT. {category.code}
          </span>
        )}
        {product.bessClassification && (
          <span
            className={`absolute bottom-0 left-0 font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 ${
              product.bessClassification === "Integrated BESS Solution"
                ? "bg-[#087F68] text-white"
                : "bg-[#10212B] text-[#DDF2E8]"
            }`}
          >
            {product.bessClassification}
          </span>
        )}
      </Link>

      {/* Specification Summary */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {showCategoryBadge && category && (
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#087F68] mb-2">
              {category.shortName} &middot; {product.voltageClass}
            </p>
          )}
          <h3 className="text-[17px] font-bold text-[#10212B] tracking-[-0.01em] leading-snug mb-2.5 group-hover:text-[#087F68] transition-colors">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="text-[13.5px] text-slate-600 leading-relaxed line-clamp-2 mb-5">
            {product.shortDescription}
          </p>
        </div>

        {/* Crisp Split Action Bar */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B] transition-colors"
          >
            View Product
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/contact?mode=inquiry&category=${encodeURIComponent(
              category?.name ?? ""
            )}&product=${encodeURIComponent(product.name)}`}
            className="text-xs font-semibold text-slate-600 hover:text-[#10212B] border-b border-slate-300 hover:border-[#10212B] pb-0.5 transition-colors"
          >
            Request Information
          </Link>
        </div>
      </div>
    </article>
  );
}
