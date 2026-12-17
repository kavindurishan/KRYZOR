"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "./CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0] || "M");

  const num = String(index + 1).padStart(2, "0");
  const displayImage =
    hovered && product.backImage && product.backImage !== product.frontImage
      ? product.backImage
      : product.frontImage;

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
  };

  return (
    <div
      className="group relative bg-[#0c0c11] border border-white/15 hover:border-red-600/80 transition-all duration-300 flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container with Floating Number + NEW Badge + Circular VIEW Cursor */}
      <Link href={`/shop/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-black block">
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Top-left Index */}
        <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/75 backdrop-blur-sm border border-white/15 font-mono text-[11px] font-bold text-white">
          {num}
        </span>

        {/* Top-right NEW badge */}
        {product.isNew && (
          <span className="absolute top-3 right-3 px-2.5 py-0.5 bg-red-600 text-white text-[10px] font-mono font-bold uppercase tracking-widest">
            NEW
          </span>
        )}

        {/* Center-right Floating Red VIEW Circle (like Velmora video) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="w-14 h-14 rounded-full bg-red-600 text-white font-mono text-[10px] font-bold tracking-[0.2em] flex items-center justify-center shadow-xl shadow-red-600/30">
            VIEW
          </span>
        </div>

        {/* Front/Back Indicator */}
        {product.backImage && product.backImage !== product.frontImage && (
          <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-black/75 text-[9px] font-mono uppercase tracking-widest text-zinc-300">
            {hovered ? "BACK" : "FRONT"}
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3 bg-[#0a0a0f]">
        <div>
          <Link href={`/shop/${product.slug}`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-red-500 group-hover:text-white transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-baseline gap-2.5 mt-1 font-mono">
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

        {/* Size selector + Quick Add */}
        <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-1.5 py-0.5 text-[10px] font-mono uppercase border transition-colors cursor-pointer ${
                  selectedSize === size
                    ? "bg-white text-black border-white font-bold"
                    : "border-white/15 text-zinc-400 hover:border-white/40 hover:text-white"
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
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 bg-red-600 hover:bg-white hover:text-black text-white text-[10px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            <span>ADD</span>
          </button>
        </div>
      </div>
    </div>
  );
}
