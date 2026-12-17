"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Eye } from "lucide-react";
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
      className="group relative bg-[#0b0b10] border border-white/10 hover:border-[#0095ff]/60 transition-all duration-300 flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top Bar inside Card */}
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/10 bg-[#08080c]">
        <span className="font-mono text-xs text-zinc-500">{num}</span>
        <div className="flex items-center gap-1.5">
          {product.isNew && (
            <span className="px-2 py-0.5 bg-rose-600 text-white text-[10px] font-mono font-bold uppercase tracking-widest">
              NEW
            </span>
          )}
          <span className="px-2 py-0.5 bg-white/5 text-zinc-400 text-[10px] font-mono uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>

      {/* Image Container */}
      <Link href={`/shop/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-black block">
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle Front/Back Indicator */}
        {product.backImage && product.backImage !== product.frontImage && (
          <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/70 backdrop-blur-sm border border-white/15 text-[10px] font-mono uppercase tracking-widest text-zinc-300">
            {hovered ? "BACK VIEW" : "FRONT VIEW"}
          </div>
        )}

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider">
            <Eye className="w-3 h-3" /> VIEW
          </span>
        </div>
      </Link>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <Link href={`/shop/${product.slug}`}>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white group-hover:text-[#0095ff] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-baseline gap-2.5 mt-1 font-mono">
            <span className="text-sm font-bold text-white">
              LKR {product.price.toLocaleString()}.00
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-zinc-500 line-through">
                LKR {product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Size selector + Quick Add */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-2 py-1 text-[10px] font-mono uppercase border transition-colors cursor-pointer ${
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
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 bg-[#0095ff] hover:bg-white hover:text-black text-white text-[10px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>ADD</span>
          </button>
        </div>
      </div>
    </div>
  );
}
