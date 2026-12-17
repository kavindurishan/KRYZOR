"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ShopClientProps {
  initialProducts: Product[];
  initialCategory?: string;
  initialShade?: string;
}

export function ShopClient({
  initialProducts,
  initialCategory = "ALL",
  initialShade = "ALL",
}: ShopClientProps) {
  const [category, setCategory] = useState(initialCategory);
  const [shade, setShade] = useState(initialShade);
  const [search, setSearch] = useState("");

  const categories = ["ALL", "OVERSIZED", "HOODIES", "T-SHIRTS"];
  const shades = ["ALL", "BLACK", "WHITE", "NAVY"];

  const filtered = useMemo(() => {
    return initialProducts.filter((p) => {
      if (category !== "ALL" && p.category !== category) return false;
      if (shade !== "ALL" && p.shade !== shade) return false;
      if (
        search.trim() &&
        !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.description.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [initialProducts, category, shade, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Banner */}
      <div className="pb-10 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
            // ARCHIVE 2026
          </span>
          <h1 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide text-white mt-1">
            CARRY THE STANDARD.
          </h1>
          <p className="text-sm text-zinc-400 mt-2 max-w-xl">
            Every KRYZOR piece is produced in limited batches. Hover any item to inspect the back
            graphic and select your size.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="SEARCH APPAREL..."
            className="w-full bg-[#0b0b10] border border-white/15 pl-10 pr-4 py-3 text-xs font-mono tracking-wider text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#0095ff]"
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="py-6 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                category === cat
                  ? "bg-white text-black border-white font-bold"
                  : "bg-[#0b0b10] text-zinc-400 border-white/15 hover:border-white/40 hover:text-white"
              }`}
            >
              {cat === "ALL" ? "ALL CATEGORIES" : cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-mono text-zinc-500 uppercase mr-1">SHADE:</span>
          {shades.map((sh) => (
            <button
              key={sh}
              onClick={() => setShade(sh)}
              className={`px-3 py-1.5 text-[11px] font-mono uppercase border transition-colors cursor-pointer ${
                shade === sh
                  ? "bg-[#0095ff] text-white border-[#0095ff] font-bold"
                  : "border-white/15 text-zinc-400 hover:border-white/40"
              }`}
            >
              {sh}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="py-4 text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
        SHOWING {filtered.length} {filtered.length === 1 ? "PRODUCT" : "PRODUCTS"}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center border border-white/10 bg-[#0b0b10]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
            No products match your current filter.
          </p>
          <button
            onClick={() => {
              setCategory("ALL");
              setShade("ALL");
              setSearch("");
            }}
            className="mt-4 px-5 py-2.5 bg-white text-black text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}

      {/* Editorial Callout Strip */}
      <div className="mt-16 p-8 sm:p-12 bg-[#0b0b10] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
            // KRYZOR STANDARD
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl tracking-wide mt-1">
            NOT BASICS. STATEMENTS.
          </h2>
        </div>
        <p className="text-sm text-zinc-400 max-w-md font-mono">
          Crafted with heavyweight fabrics and precision prints. Direct bank transfer checkout with
          verified slip approval.
        </p>
      </div>
    </div>
  );
}
