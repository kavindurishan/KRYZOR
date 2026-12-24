"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import type { Chapter, PublicProduct } from "@/types";
import { ProductCard } from "./ProductCard";
import { PageHeroBanner } from "./PageHeroBanner";

interface ShopClientProps {
  initialProducts: PublicProduct[];
  chapters: Chapter[];
  initialType?: string;
  initialChapter?: string;
  initialFilter?: string;
  initialSearch?: string;
}

export function ShopClient({
  initialProducts,
  chapters,
  initialType = "ALL",
  initialChapter = "ALL",
  initialFilter = "ALL",
  initialSearch = "",
}: ShopClientProps) {
  const [search, setSearch] = useState(initialSearch);
  const [productType, setProductType] = useState(initialType);
  const [chapterSlug, setChapterSlug] = useState(initialChapter);
  const [specialFilter, setSpecialFilter] = useState(initialFilter);
  const [selectedSize, setSelectedSize] = useState("ALL");
  const [selectedColor, setSelectedColor] = useState("ALL");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state when navigating between category/filter URLs (e.g. from Navbar or Mobile Drawer)
  useEffect(() => {
    setProductType(initialType);
    setChapterSlug(initialChapter);
    setSpecialFilter(initialFilter);
    setSearch(initialSearch);
  }, [initialType, initialChapter, initialFilter, initialSearch]);

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return ["ALL", ...Array.from(set)];
  }, [initialProducts]);

  const allColors = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => p.colors.forEach((c) => set.add(c)));
    return ["ALL", ...Array.from(set)];
  }, [initialProducts]);

  const releasedChapters = chapters.filter((c) => c.status === "AVAILABLE");

  const filtered = useMemo(() => {
    const matchesProductType = (p: PublicProduct, type: string) => {
      if (type === "ALL") return true;
      if (p.productType === type) return true;
      if (type === "REGULAR_TSHIRT" && p.category === "T-SHIRTS") return true;
      if (type === "OVERSIZED_TSHIRT" && p.category === "OVERSIZED") return true;
      if (type === "HOODIE" && p.category === "HOODIES") return true;
      return false;
    };

    const list = initialProducts.filter((p) => {
      if (!matchesProductType(p, productType)) return false;
      if (chapterSlug !== "ALL" && (p.chapterSlug || "the-origin") !== chapterSlug) return false;
      if (specialFilter === "new" && !p.isNew) return false;
      if (specialFilter === "limited" && !p.isLimitedEdition) return false;
      if (selectedSize !== "ALL" && !p.sizes.includes(selectedSize)) return false;
      if (selectedColor !== "ALL" && !p.colors.includes(selectedColor)) return false;
      if (onlyInStock && (p.stock <= 0 || p.status !== "AVAILABLE")) return false;
      if (p.price > maxPrice) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.designCode?.toLowerCase().includes(q) ?? false) ||
          (p.chapterName?.toLowerCase().includes(q) ?? false);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [
    initialProducts,
    productType,
    chapterSlug,
    specialFilter,
    selectedSize,
    selectedColor,
    onlyInStock,
    maxPrice,
    search,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch("");
    setProductType("ALL");
    setChapterSlug("ALL");
    setSpecialFilter("ALL");
    setSelectedSize("ALL");
    setSelectedColor("ALL");
    setOnlyInStock(false);
    setMaxPrice(25000);
    setSortBy("featured");
  };

  const typeTabs = [
    { key: "ALL", label: "All Products" },
    { key: "REGULAR_TSHIRT", label: "Regular T-Shirts" },
    { key: "OVERSIZED_TSHIRT", label: "Oversized T-Shirts" },
    { key: "HOODIE", label: "Hoodies" },
  ];

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5] min-h-screen">
      {/* Header */}
      <PageHeroBanner
        image="/images/editorial/hero-shop.jpg"
        imageAlt="NOVERTH Collection Studio"
        eyebrow="NOVERTH CATALOG"
        title="SHOP THE COLLECTION"
        description="Verified available pieces across released NOVERTH chapters. All prices in Sri Lankan Rupees (LKR)."
        compact
      >
        <div className="relative w-full max-w-md pt-2">
          <Search className="w-4 h-4 text-[#BFC3C9]/70 absolute left-3.5 top-1/2 -translate-y-1/2 mt-1" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or design code..."
            aria-label="Search products"
            className="w-full bg-[#121215]/80 backdrop-blur-md border border-[#363636] pl-10 pr-4 py-3.5 text-xs font-code tracking-wider text-[#F5F5F5] placeholder:text-[#BFC3C9]/60 focus:outline-none focus:border-[#0095ff] transition-colors"
          />
        </div>
      </PageHeroBanner>

      {/* Filters */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 border-b border-[#363636]/70 bg-[#121215]/40">
        <div className="max-w-[1380px] mx-auto space-y-5">
          {/* Row 1: Product Types + Special */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {typeTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setProductType(tab.key);
                    setSpecialFilter("ALL");
                  }}
                  className={`px-4 py-2 font-code text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    productType === tab.key && specialFilter === "ALL"
                      ? "bg-[#F5F5F5] text-[#0D0D0D] border-[#F5F5F5] font-semibold"
                      : "bg-[#0D0D0D] text-[#BFC3C9] border-[#363636] hover:border-[#F5F5F5]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSpecialFilter(specialFilter === "new" ? "ALL" : "new")}
                className={`px-4 py-2 font-code text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                  specialFilter === "new"
                    ? "bg-[#14243D] text-[#F5F5F5] border-[#BFC3C9]"
                    : "bg-[#0D0D0D] text-[#BFC3C9] border-[#363636] hover:border-[#F5F5F5]"
                }`}
              >
                New Arrivals
              </button>
              <button
                type="button"
                onClick={() => setSpecialFilter(specialFilter === "limited" ? "ALL" : "limited")}
                className={`px-4 py-2 font-code text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                  specialFilter === "limited"
                    ? "bg-[#14243D] text-[#F5F5F5] border-[#BFC3C9]"
                    : "bg-[#0D0D0D] text-[#BFC3C9] border-[#363636] hover:border-[#F5F5F5]"
                }`}
              >
                Limited Editions
              </button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="md:hidden inline-flex items-center gap-2 px-3.5 py-2 bg-[#0D0D0D] border border-[#363636] text-[#F5F5F5] font-code text-[11px] uppercase tracking-wider cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0095FF]" />
                <span>FILTERS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    mobileFiltersOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="hidden md:block w-3.5 h-3.5 text-[#BFC3C9]" />
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
                  }
                  aria-label="Sort products"
                  className="bg-[#0D0D0D] border border-[#363636] px-3 py-2 font-code text-[11px] uppercase text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Row 2: Chapter, Size, Color, Availability, Max Price */}
          <div
            className={`${
              mobileFiltersOpen ? "grid" : "hidden md:grid"
            } grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-[#363636]/50`}
          >
            <select
              value={chapterSlug}
              onChange={(e) => setChapterSlug(e.target.value)}
              aria-label="Filter by chapter"
              className="bg-[#0D0D0D] border border-[#363636] px-3 py-2.5 font-code text-[11px] uppercase text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
            >
              <option value="ALL">Chapter: All Released</option>
              {releasedChapters.map((c) => (
                <option key={c.slug} value={c.slug}>
                  Ch {c.number} — {c.name}
                </option>
              ))}
            </select>

            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              aria-label="Filter by size"
              className="bg-[#0D0D0D] border border-[#363636] px-3 py-2.5 font-code text-[11px] uppercase text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
            >
              {allSizes.map((s) => (
                <option key={s} value={s}>
                  Size: {s}
                </option>
              ))}
            </select>

            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              aria-label="Filter by color"
              className="bg-[#0D0D0D] border border-[#363636] px-3 py-2.5 font-code text-[11px] uppercase text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
            >
              {allColors.map((c) => (
                <option key={c} value={c}>
                  Color: {c}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2 bg-[#0D0D0D] border border-[#363636] px-3 py-2">
              <span className="font-code text-[10px] uppercase text-[#BFC3C9] whitespace-nowrap">
                MAX LKR {maxPrice.toLocaleString()}
              </span>
              <input
                type="range"
                min={2000}
                max={25000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#F5F5F5] cursor-pointer"
              />
            </div>

            <label className="flex items-center gap-2.5 bg-[#0D0D0D] border border-[#363636] px-3 py-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="accent-[#F5F5F5]"
              />
              <span className="font-code text-[11px] uppercase text-[#F5F5F5]">
                In Stock Only
              </span>
            </label>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1380px] mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <p className="font-code text-xs uppercase tracking-[0.2em] text-[#BFC3C9]">
              SHOWING {filtered.length} {filtered.length === 1 ? "PIECE" : "PIECES"}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-wider text-[#BFC3C9] hover:text-[#F5F5F5] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>RESET FILTERS</span>
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 px-6 bg-[#121215] border border-[#363636] text-center space-y-4">
              <p className="font-code text-xs uppercase tracking-[0.22em] text-[#F5F5F5]">
                NO PIECES MATCH YOUR CURRENT FILTERS
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-3 bg-[#F5F5F5] text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
              >
                RESET ALL FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
