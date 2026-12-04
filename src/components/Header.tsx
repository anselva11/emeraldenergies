"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, Search } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { SOLUTIONS } from "@/data/solutions";
import { SITE_INFO } from "@/data/site";

type ActiveMenu = "products" | "solutions" | null;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuState, setMenuState] = useState<{
    menu: ActiveMenu;
    mobile: boolean;
    searchOpen: boolean;
    path: string;
  }>({ menu: null, mobile: false, searchOpen: false, path: pathname });
  const [mobileAccordion, setMobileAccordion] = useState<ActiveMenu>(null);
  const [quickQuery, setQuickQuery] = useState("");
  const headerRef = useRef<HTMLElement>(null);

  const activeMenu: ActiveMenu = menuState.path === pathname ? menuState.menu : null;
  const mobileOpen = menuState.path === pathname ? menuState.mobile : false;
  const searchOpen = menuState.path === pathname ? menuState.searchOpen : false;

  const setActiveMenu = (menu: ActiveMenu) =>
    setMenuState((prev) => ({
      menu,
      mobile: prev.path === pathname ? prev.mobile : false,
      searchOpen: false,
      path: pathname,
    }));

  const setMobileOpen = (mobile: boolean) =>
    setMenuState({
      menu: null,
      mobile,
      searchOpen: false,
      path: pathname,
    });

  const toggleSearch = () =>
    setMenuState((prev) => ({
      menu: null,
      mobile: false,
      searchOpen: prev.path === pathname ? !prev.searchOpen : true,
      path: pathname,
    }));

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuState({ menu: null, mobile: false, searchOpen: false, path: pathname });
      }
    }
    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuState({ menu: null, mobile: false, searchOpen: false, path: pathname });
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [pathname]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    setMenuState({ menu: null, mobile: false, searchOpen: false, path: pathname });
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  const navLinkClass = (href: string) => {
    const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `relative px-3 h-20 inline-flex items-center text-[13.5px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap after:absolute after:left-3 after:right-3 after:bottom-0 after:h-[2px] after:transition-transform after:duration-200 ${
      isActive
        ? "text-[#087F68] font-semibold after:bg-[#087F68] after:scale-x-100"
        : "text-[#10212B] hover:text-[#087F68] after:bg-[#087F68] after:scale-x-0 hover:after:scale-x-100"
    }`;
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white border-b border-slate-200">
      {/* Top Corporate Utility Bar */}
      <div className="bg-[#10212B] text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between text-[11.5px]">
          <div className="flex items-center gap-3 truncate">
            <span className="inline-block w-1.5 h-1.5 bg-[#087F68] shrink-0" />
            <span className="text-slate-200 tracking-wide font-medium truncate">
              {SITE_INFO.companyName}
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-[#DDF2E8]/90">{SITE_INFO.tagline}</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-slate-300">
            <Link href="/products" className="hover:text-white transition-colors">
              Catalogue A–J
            </Link>
            <Link href="/contact?mode=catalogue" className="hover:text-white transition-colors">
              Request Catalogue
            </Link>
            <Link href="/contact?mode=sales" className="hover:text-white transition-colors">
              Contact Sales Team
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Brand Logo without background container */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none py-2"
            aria-label={SITE_INFO.companyName}
          >
            <img
              src="/images/emerald-logo-nav.png"
              alt={SITE_INFO.companyName}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop 8-Item Navigation */}
          <nav className="hidden xl:flex items-center" aria-label="Main Navigation">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>

            <div className="relative" onMouseEnter={() => setActiveMenu("products")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "products" ? null : "products")}
                className={`relative px-3 h-20 inline-flex items-center gap-1 text-[13.5px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap cursor-pointer after:absolute after:left-3 after:right-3 after:bottom-0 after:h-[2px] after:transition-transform ${
                  pathname.startsWith("/products") || activeMenu === "products"
                    ? "text-[#087F68] font-semibold after:bg-[#087F68] after:scale-x-100"
                    : "text-[#10212B] hover:text-[#087F68] after:bg-[#087F68] after:scale-x-0"
                }`}
                aria-expanded={activeMenu === "products"}
              >
                Products
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    activeMenu === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            <div className="relative" onMouseEnter={() => setActiveMenu("solutions")}>
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "solutions" ? null : "solutions")}
                className={`relative px-3 h-20 inline-flex items-center gap-1 text-[13.5px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap cursor-pointer after:absolute after:left-3 after:right-3 after:bottom-0 after:h-[2px] after:transition-transform ${
                  pathname.startsWith("/solutions") || activeMenu === "solutions"
                    ? "text-[#087F68] font-semibold after:bg-[#087F68] after:scale-x-100"
                    : "text-[#10212B] hover:text-[#087F68] after:bg-[#087F68] after:scale-x-0"
                }`}
                aria-expanded={activeMenu === "solutions"}
              >
                Solutions
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    activeMenu === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            <Link href="/industries" className={navLinkClass("/industries")} onMouseEnter={() => setActiveMenu(null)}>
              Industries
            </Link>
            <Link href="/services" className={navLinkClass("/services")} onMouseEnter={() => setActiveMenu(null)}>
              Services
            </Link>
            <Link href="/about" className={navLinkClass("/about")} onMouseEnter={() => setActiveMenu(null)}>
              About Us
            </Link>
            <Link href="/insights" className={navLinkClass("/insights")} onMouseEnter={() => setActiveMenu(null)}>
              Insights
            </Link>
            <Link href="/contact" className={navLinkClass("/contact")} onMouseEnter={() => setActiveMenu(null)}>
              Contact
            </Link>
          </nav>

          {/* Right Utilities: Search + Request a Quote */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSearch}
              aria-label="Search Product Catalogue"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-slate-200 hover:border-[#087F68] text-[#10212B] hover:text-[#087F68] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <Link
              href="/contact?mode=quote"
              className="hidden sm:inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] text-white text-[13px] font-semibold px-5 h-11 transition-colors whitespace-nowrap"
            >
              Request a Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2.5 text-[#10212B] hover:text-[#087F68] border border-slate-200"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Inline Product Search Bar */}
      {searchOpen && (
        <div className="bg-[#F5F7F6] border-t border-slate-200">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-4">
            <form onSubmit={handleQuickSearch} className="flex items-center gap-3 max-w-2xl ml-auto">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  autoFocus
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Search equipment by name, category, or model (e.g., UTL 350 kVA, BESS, Switchgear)..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 text-[#10212B] focus:outline-none focus:border-[#087F68]"
                />
              </div>
              <button
                type="submit"
                className="bg-[#10212B] hover:bg-[#075B4B] text-white text-xs font-semibold px-5 py-3 transition-colors cursor-pointer"
              >
                Search Catalogue
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Desktop Mega Menu: Products */}
      {activeMenu === "products" && (
        <div
          onMouseLeave={() => setActiveMenu(null)}
          className="hidden xl:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-2xl"
        >
          <div className="max-w-[1380px] mx-auto px-6 lg:px-10 py-9">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-9">
                <div className="flex items-end justify-between pb-4 mb-5 border-b border-slate-200">
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#087F68]">
                      Equipment Portfolio &middot; Categories A–J
                    </p>
                    <h3 className="text-lg font-bold text-[#10212B] mt-0.5">
                      Industrial Solar, Energy Storage &amp; Electrical Infrastructure
                    </h3>
                  </div>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
                  >
                    Full Catalogue
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="group flex items-start gap-3.5 p-2.5 border-l-2 border-transparent hover:border-[#087F68] hover:bg-[#F5F7F6] transition-all"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#075B4B] bg-[#DDF2E8] px-2 py-0.5 shrink-0 mt-0.5">
                        {cat.code}
                      </span>
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#10212B] group-hover:text-[#087F68]">
                          {cat.name}
                        </p>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                          {cat.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-span-3 bg-[#10212B] text-white p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#DDF2E8] border border-[#087F68] px-2 py-0.5 inline-block mb-4">
                    Featured Listing
                  </span>
                  <h4 className="text-sm font-bold text-white leading-snug mb-2">
                    UTL 350 kVA Utility Scale MPPT On Grid Solar Inverter
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-5">
                    Utility-scale 350 kVA AC conversion unit for large commercial and utility solar power plants.
                  </p>
                  <Link
                    href="/products/utl-350-kva-utility-scale-mppt-on-grid-solar-inverter"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DDF2E8] hover:text-white"
                  >
                    Inspect Specifications
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="pt-5 mt-5 border-t border-white/15">
                  <Link
                    href="/products?category=bess"
                    className="inline-flex items-center justify-between w-full text-xs font-semibold text-white hover:text-[#DDF2E8] mb-1"
                  >
                    <span>Category H: BESS Catalogue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <p className="text-[11px] text-slate-400">
                    Integrated containerized solutions &amp; individual subsystem components.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Mega Menu: Solutions */}
      {activeMenu === "solutions" && (
        <div
          onMouseLeave={() => setActiveMenu(null)}
          className="hidden xl:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-2xl"
        >
          <div className="max-w-[1380px] mx-auto px-6 lg:px-10 py-9">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-slate-200">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#087F68]">
                  System Architectures
                </p>
                <h3 className="text-lg font-bold text-[#10212B] mt-0.5">
                  Integrated Energy &amp; Electrical Infrastructure Solutions
                </h3>
              </div>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087F68] hover:text-[#075B4B]"
              >
                All Solutions
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-5 gap-px bg-slate-200 border border-slate-200">
              {SOLUTIONS.map((sol, idx) => (
                <Link
                  key={sol.slug}
                  href={`/solutions/${sol.slug}`}
                  className="group bg-white p-5 hover:bg-[#F5F7F6] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#087F68] font-semibold block mb-2">
                      0{idx + 1}
                    </span>
                    <p className="text-sm font-bold text-[#10212B] group-hover:text-[#087F68] mb-2 leading-snug">
                      {sol.title}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {sol.tagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#087F68]">
                    View Solution
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === "products" ? null : "products")}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-[#F5F7F6] mb-1 border-l-2 border-[#087F68]">
                  <Link
                    href="/products"
                    className="block px-3 py-2 text-xs font-semibold text-[#087F68]"
                  >
                    All Products Catalogue
                  </Link>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="block px-3 py-1.5 text-xs text-slate-700 hover:text-[#087F68]"
                    >
                      {cat.code}. {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === "solutions" ? null : "solutions")}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "solutions" && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-[#F5F7F6] mb-1 border-l-2 border-[#087F68]">
                  <Link
                    href="/solutions"
                    className="block px-3 py-2 text-xs font-semibold text-[#087F68]"
                  >
                    All Solutions Overview
                  </Link>
                  {SOLUTIONS.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={`/solutions/${sol.slug}`}
                      className="block px-3 py-1.5 text-xs text-slate-700 hover:text-[#087F68]"
                    >
                      {sol.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/industries" className="block px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]">
              Industries
            </Link>
            <Link href="/services" className="block px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]">
              Services
            </Link>
            <Link href="/about" className="block px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]">
              About Us
            </Link>
            <Link href="/insights" className="block px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]">
              Insights
            </Link>
            <Link href="/contact" className="block px-3 py-2.5 text-sm font-medium text-[#10212B] hover:bg-[#F5F7F6]">
              Contact
            </Link>

            <div className="pt-3 border-t border-slate-200">
              <Link
                href="/contact?mode=quote"
                className="block w-full text-center bg-[#087F68] hover:bg-[#075B4B] text-white text-sm font-semibold px-4 py-3"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
