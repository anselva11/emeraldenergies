"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, Layers } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/products";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { ApplicationScope, VoltageClass } from "@/data/types";
import ProductCard from "@/components/ProductCard";

const APPLICATION_OPTIONS: ApplicationScope[] = [
  "Utility-Scale",
  "Commercial & Industrial",
  "Residential",
  "Substations & Grid",
  "Energy Storage",
];

const VOLTAGE_OPTIONS: VoltageClass[] = [
  "DC Photovoltaic",
  "Low Voltage (LV)",
  "Medium Voltage (MV)",
  "High Voltage (HV)",
  "Not Applicable / Structural",
];

export default function ProductCatalogueClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedCategory = searchParams.get("category") ?? "all";
  const initialSearch = searchParams.get("q") ?? "";

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedApplication, setSelectedApplication] = useState<string>("all");
  const [selectedVoltage, setSelectedVoltage] = useState<string>("all");
  const [selectedProductType, setSelectedProductType] = useState<string>("all");
  const [selectedManufacturer, setSelectedManufacturer] = useState<string>("all");
  const [bessFilter, setBessFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"name-asc" | "name-desc" | "category">("category");

  const verifiedManufacturers = useMemo(() => {
    const set = new Set<string>();
    ALL_PRODUCTS.forEach((p) => {
      if (p.manufacturer) set.add(p.manufacturer);
    });
    return Array.from(set).sort();
  }, []);

  const productTypeOptions = useMemo(() => {
    const source =
      selectedCategory === "all"
        ? ALL_PRODUCTS
        : ALL_PRODUCTS.filter((p) => p.categorySlug === selectedCategory);
    return Array.from(new Set(source.map((p) => p.productType))).sort();
  }, [selectedCategory]);

  const activeCategoryObj = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.slug === selectedCategory),
    [selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const list = ALL_PRODUCTS.filter((product) => {
      if (selectedCategory !== "all" && product.categorySlug !== selectedCategory) {
        return false;
      }
      if (
        selectedApplication !== "all" &&
        !product.applications.includes(selectedApplication as ApplicationScope)
      ) {
        return false;
      }
      if (selectedVoltage !== "all" && product.voltageClass !== selectedVoltage) {
        return false;
      }
      if (selectedProductType !== "all" && product.productType !== selectedProductType) {
        return false;
      }
      if (
        selectedManufacturer !== "all" &&
        product.manufacturer !== selectedManufacturer
      ) {
        return false;
      }
      if (bessFilter !== "all" && product.bessClassification !== bessFilter) {
        return false;
      }
      if (query) {
        const cat = PRODUCT_CATEGORIES.find((c) => c.slug === product.categorySlug);
        const haystack = [
          product.name,
          product.productType,
          product.shortDescription,
          product.manufacturer ?? "",
          cat?.name ?? "",
          cat?.shortName ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      const catOrder = new Map(PRODUCT_CATEGORIES.map((c, idx) => [c.slug, idx]));
      sorted.sort((a, b) => {
        const diff = (catOrder.get(a.categorySlug) ?? 99) - (catOrder.get(b.categorySlug) ?? 99);
        return diff !== 0 ? diff : a.name.localeCompare(b.name);
      });
    }
    return sorted;
  }, [
    searchTerm,
    selectedCategory,
    selectedApplication,
    selectedVoltage,
    selectedProductType,
    selectedManufacturer,
    bessFilter,
    sortBy,
  ]);

  const selectCategory = (slug: string) => {
    setSelectedProductType("all");
    setBessFilter("all");
    if (slug === "all") {
      router.replace("/products", { scroll: false });
    } else {
      router.replace(`/products?category=${slug}`, { scroll: false });
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedApplication("all");
    setSelectedVoltage("all");
    setSelectedProductType("all");
    setSelectedManufacturer("all");
    setBessFilter("all");
    selectCategory("all");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Industrial Specification Filter Rail */}
      <aside className="lg:col-span-3 bg-[#F5F7F6] border border-slate-200 divide-y divide-slate-200 lg:sticky lg:top-32">
        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#087F68]" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#10212B]">
              Specification Filters
            </span>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#087F68] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {/* Category List */}
        <div className="p-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#075B4B] mb-3">
            Categories (A–J)
          </p>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#10212B] text-white"
                  : "text-[#10212B] hover:bg-white"
              }`}
            >
              <span>All Categories</span>
              <span className="font-mono opacity-75">{ALL_PRODUCTS.length}</span>
            </button>
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = ALL_PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => selectCategory(cat.slug)}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? "bg-[#087F68] text-white font-semibold"
                      : "text-slate-700 hover:bg-white hover:text-[#10212B]"
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono mr-1.5">{cat.code}.</span>
                    {cat.shortName}
                  </span>
                  <span className="font-mono text-[11px] opacity-80 shrink-0">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Attribute Selectors */}
        <div className="p-5 space-y-4">
          <div>
            <label
              htmlFor="filter-application"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10212B] mb-1.5"
            >
              Application
            </label>
            <select
              id="filter-application"
              value={selectedApplication}
              onChange={(e) => setSelectedApplication(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 text-[#10212B] focus:outline-none focus:border-[#087F68]"
            >
              <option value="all">All Applications</option>
              {APPLICATION_OPTIONS.map((app) => (
                <option key={app} value={app}>
                  {app}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-voltage"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10212B] mb-1.5"
            >
              Voltage Class
            </label>
            <select
              id="filter-voltage"
              value={selectedVoltage}
              onChange={(e) => setSelectedVoltage(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 text-[#10212B] focus:outline-none focus:border-[#087F68]"
            >
              <option value="all">All Voltage Classes</option>
              {VOLTAGE_OPTIONS.map((vc) => (
                <option key={vc} value={vc}>
                  {vc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-type"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10212B] mb-1.5"
            >
              Product Type
            </label>
            <select
              id="filter-type"
              value={selectedProductType}
              onChange={(e) => setSelectedProductType(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 text-[#10212B] focus:outline-none focus:border-[#087F68]"
            >
              <option value="all">All Product Types</option>
              {productTypeOptions.map((pt) => (
                <option key={pt} value={pt}>
                  {pt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-manufacturer"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10212B] mb-1.5"
            >
              Verified Manufacturer
            </label>
            <select
              id="filter-manufacturer"
              value={selectedManufacturer}
              onChange={(e) => setSelectedManufacturer(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 text-[#10212B] focus:outline-none focus:border-[#087F68]"
            >
              <option value="all">All Listings</option>
              {verifiedManufacturers.map((m) => (
                <option key={m} value={m}>
                  {m} (Verified)
                </option>
              ))}
            </select>
          </div>
        </div>
      </aside>

      {/* Right Main Catalogue Workspace */}
      <div className="lg:col-span-9 space-y-6">
        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-white border border-slate-200 p-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by product name, model, or category..."
              aria-label="Search by product name or category"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F5F7F6] border border-slate-200 text-[#10212B] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#087F68]"
            />
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <label htmlFor="sort-products" className="font-mono text-xs text-slate-500">
              Sort:
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "name-asc" | "name-desc" | "category")}
              className="px-3 py-2.5 text-xs font-medium bg-[#F5F7F6] border border-slate-200 text-[#10212B] focus:outline-none focus:border-[#087F68]"
            >
              <option value="category">Category Sequence (A–J)</option>
              <option value="name-asc">Product Name (A–Z)</option>
              <option value="name-desc">Product Name (Z–A)</option>
            </select>
          </div>
        </div>

        {/* Active Category Brief */}
        {activeCategoryObj && (
          <div className="border-l-4 border-[#087F68] bg-[#DDF2E8]/40 p-6 border-t border-r border-b border-slate-200">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#075B4B] mb-1">
              Category {activeCategoryObj.code} &middot; Equipment Group
            </p>
            <h2 className="text-xl font-bold text-[#10212B] mb-1.5">
              {activeCategoryObj.name}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
              {activeCategoryObj.description}
            </p>
          </div>
        )}

        {/* Dedicated BESS Classification Filter */}
        {selectedCategory === "bess" && (
          <div className="bg-[#10212B] text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-800">
            <div className="flex items-start gap-3">
              <Layers className="w-5 h-5 text-[#DDF2E8] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  Integrated BESS Solutions vs. Individual Components
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Clearly separate turnkey containerized/cabinet BESS packages from individual
                  subsystems (racks, modules, BMS, PCS, EMS, cooling, fire suppression, transformers,
                  and switchgear).
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {[
                { id: "all", label: "All BESS (12)" },
                { id: "Integrated BESS Solution", label: "Integrated Solutions" },
                { id: "Individual Component", label: "Individual Components" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBessFilter(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    bessFilter === opt.id
                      ? "bg-[#087F68] border-[#087F68] text-white"
                      : "bg-slate-800 border-slate-700 text-slate-200 hover:border-[#087F68]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Count Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pb-2 border-b border-slate-200">
          <p>
            Displaying <span className="font-mono font-bold text-[#10212B]">{filteredProducts.length}</span>{" "}
            {filteredProducts.length === 1 ? "equipment item" : "equipment items"}
            {activeCategoryObj ? ` in ${activeCategoryObj.name}` : " across Categories A–J"}
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Pricing &amp; Availability: Contact us for pricing and availability.
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#F5F7F6] border border-slate-200 p-14 text-center">
            <p className="text-base font-bold text-[#10212B] mb-2">
              No matching equipment found
            </p>
            <p className="text-sm text-slate-600 mb-6">
              Clear active filters or submit a custom procurement inquiry for specialized specifications.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-[#087F68] hover:bg-[#075B4B] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
