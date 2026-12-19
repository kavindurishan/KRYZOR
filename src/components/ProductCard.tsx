"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Check, ArrowUpRight } from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "./CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0] || "M");

  const num = String(index + 1).padStart(2, "0");
  const hasBackImage = Boolean(product.backImage && product.backImage !== product.frontImage);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.frontImage,
      size: selectedSize,
      color: product.colors[0] || "Black",
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null;

  return (
    <div
      className="group relative rounded-2xl overflow-hidden bg-[#0b0b10] border border-white/[0.08] hover:border-white/25 transition-all duration-500 flex flex-col hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-600/10"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container with Smooth Front/Back Crossfade */}
      <Link
        href={`/shop/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden bg-[#07070a] block"
      >
        <img
          src={product.frontImage}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
            hovered && hasBackImage ? "opacity-0" : "opacity-100"
          }`}
        />

        {hasBackImage && (
          <img
            src={product.backImage}
            alt={`${product.name} back view`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Subtle bottom gradient for legibility */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top-left Index */}
        <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 font-mono text-[10px] font-semibold tracking-widest text-zinc-200">
          {num}
        </span>

        {/* Top-right Badges */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
          {discountPercent && (
            <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-emerald-400 text-[10px] font-mono font-bold tracking-wider">
              -{discountPercent}%
            </span>
          )}
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-mono font-bold uppercase tracking-widest shadow-lg shadow-red-600/30">
              NEW
            </span>
          )}
        </div>

        {/* Floating Quick-Inspect Pill on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-black font-mono text-[10px] font-bold tracking-[0.2em] uppercase shadow-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <span>VIEW PIECE</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Bottom Metadata Row inside image */}
        <div className="absolute bottom-3 inset-x-3.5 flex items-center justify-between pointer-events-none">
          <span className="px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-300">
            {product.category}
          </span>
          {hasBackImage && (
            <span className="px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-300">
              {hovered ? "BACK VIEW" : "FRONT VIEW"}
            </span>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 bg-gradient-to-b from-[#0b0b10] to-[#08080c]">
        <div>
          <Link href={`/shop/${product.slug}`} className="block">
            <h3 className="text-sm font-semibold tracking-wide text-white group-hover:text-red-400 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-baseline gap-2.5 mt-1.5 font-mono">
            <span className="text-sm font-bold text-white">
              LKR {product.price.toLocaleString()}.00
            </span>
            {product.compareAtPrice && (
              <span className="text-[11px] text-zinc-500 line-through">
                LKR {product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Size Selector + Quick Add */}
        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`min-w-7 h-7 px-1.5 rounded-md text-[10px] font-mono uppercase border transition-all cursor-pointer ${
                  selectedSize === size
                    ? "bg-white text-black border-white font-bold shadow-sm"
                    : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white bg-white/[0.02]"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            title={`Add ${selectedSize} to Bag`}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 h-7 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              added
                ? "bg-emerald-500 text-black"
                : "bg-red-600 hover:bg-white hover:text-black text-white shadow-md shadow-red-600/20"
            }`}
          >
            {added ? (
              <>
                <Check className="w-3 h-3" />
                <span>ADDED</span>
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" />
                <span>ADD</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
