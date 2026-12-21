"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ArrowUpRight } from "lucide-react";
import type { PublicProduct } from "@/types";
import { useWishlist } from "./WishlistContext";

interface ProductCardProps {
  product: PublicProduct;
  index?: number;
}

function getSwatchColor(colorName: string): string {
  const c = colorName.toLowerCase();
  if (c.includes("white") || c.includes("ivory")) return "#F5F5F5";
  if (c.includes("navy") || c.includes("blue")) return "#14243D";
  if (c.includes("red") || c.includes("crimson") || c.includes("burgundy")) return "#B91C1C";
  if (c.includes("grey") || c.includes("gray") || c.includes("charcoal")) return "#4B5563";
  if (c.includes("gold") || c.includes("bronze")) return "#C9B382";
  return "#111111";
}

export function ProductCard({ product }: ProductCardProps) {
  const { toggleItem, isWishlisted } = useWishlist();
  const [hovered, setHovered] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const hasBackImage = Boolean(product.backImage && product.backImage !== product.frontImage);
  const isComingSoon = product.status === "COMING_SOON";
  const isOutOfStock = !isComingSoon && product.stock <= 0;
  const isLowStock = !isComingSoon && product.stock > 0 && product.stock <= 10;

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      designCode: product.designCode,
      chapterName: product.chapterName,
      price: product.price,
      image: product.frontImage,
    });
  };

  return (
    <article
      className="group bg-[#10131C] border border-white/[0.08] hover:border-[#0095FF]/55 hover:shadow-[0_14px_45px_rgba(0,149,255,0.12)] transition-all duration-300 flex flex-col hover:-translate-y-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden bg-[#0D0D0D] block"
      >
        <img
          src={product.frontImage}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] ${
            isOutOfStock ? "grayscale contrast-125 opacity-60" : ""
          } ${hovered && hasBackImage ? "opacity-0" : "opacity-100"}`}
        />

        {hasBackImage && (
          <img
            src={product.backImage}
            alt={`${product.name} back view`}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] ${
              isOutOfStock ? "grayscale contrast-125 opacity-60" : ""
            } ${hovered ? "opacity-100" : "opacity-0"}`}
          />
        )}

        {/* Vaulted Sold Out Stamp */}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <span className="-rotate-12 px-4 py-1.5 border-2 border-rose-500 bg-[#05070D]/85 backdrop-blur-sm font-display text-sm font-bold uppercase tracking-[0.26em] text-rose-400 shadow-[0_0_24px_rgba(244,63,94,0.45)]">
              SOLD OUT • VAULTED
            </span>
          </div>
        )}

        {/* Top Bar: Design Code & Wishlist */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {product.designCode && (
              <span className="px-2 py-0.5 bg-[#05070D]/85 backdrop-blur-md border border-[#0095FF]/40 font-code text-[10px] tracking-[0.18em] text-[#0095FF]">
                {product.designCode}
              </span>
            )}
            {isComingSoon && (
              <span className="px-2 py-0.5 bg-[#14243D] border border-[#0095FF]/40 font-code text-[10px] tracking-[0.16em] text-[#F5F5F5]">
                COMING SOON
              </span>
            )}
            {!isComingSoon && (
              <span className="px-2 py-0.5 bg-[#C9B382]/15 backdrop-blur-md border border-[#C9B382]/50 font-code text-[10px] tracking-[0.16em] text-[#C9B382]">
                LIMITED RUN
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            className={`w-8 h-8 flex items-center justify-center bg-[#05070D]/80 backdrop-blur-md border transition-colors cursor-pointer ${
              wishlisted
                ? "border-rose-500 text-rose-500 bg-rose-500/15"
                : "border-white/15 text-[#BFC3C9] hover:border-rose-400 hover:text-rose-400"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Bottom Status Strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span
            className={`px-2 py-0.5 bg-[#05070D]/85 backdrop-blur-md border font-code text-[9px] uppercase tracking-[0.18em] ${
              isComingSoon
                ? "border-[#0095FF]/40 text-[#0095FF]"
                : isOutOfStock
                  ? "border-rose-500/50 text-rose-400"
                  : isLowStock
                    ? "border-amber-400/50 text-amber-300"
                    : "border-emerald-500/40 text-emerald-400"
            }`}
          >
            {isComingSoon
              ? "UNRELEASED"
              : isOutOfStock
                ? "VAULTED • NO RESTOCK"
                : isLowStock
                  ? "LOW STOCK"
                  : "LIMITED STOCK"}
          </span>
          {hasBackImage && (
            <span className="px-2 py-0.5 bg-[#05070D]/85 backdrop-blur-md border border-white/15 font-code text-[9px] uppercase tracking-[0.18em] text-[#BFC3C9]">
              {hovered ? "BACK" : "FRONT"}
            </span>
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          {product.chapterName && (
            <p className="font-code text-[10px] uppercase tracking-[0.2em] text-[#BFC3C9]/70">
              {product.chapterName}
            </p>
          )}
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#F5F5F5] group-hover:text-[#BFC3C9] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-baseline gap-2.5 pt-1 font-code">
            <span className="text-sm font-semibold text-[#F5F5F5]">
              LKR {product.price.toLocaleString()}.00
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[11px] text-[#BFC3C9]/50 line-through">
                LKR {product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>

          {!isComingSoon && !isOutOfStock && (
            <div className="pt-2 space-y-1">
              <div className="flex items-center justify-between font-code text-[9px] uppercase tracking-[0.18em]">
                <span className={isLowStock ? "text-rose-400" : "text-[#BFC3C9]/70"}>
                  {isLowStock ? "SELLING FAST — NO RESTOCK" : "STRICTLY LIMITED — NO RESTOCK"}
                </span>
              </div>
              <div className="h-1 w-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full ${
                    isLowStock
                      ? "bg-gradient-to-r from-amber-400 to-rose-500"
                      : "bg-gradient-to-r from-[#0095FF] to-[#C9B382]"
                  }`}
                  style={{ width: isLowStock ? "86%" : "68%" }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3 text-[11px] font-code text-[#BFC3C9]/80">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1 shrink-0">
              {product.colors.slice(0, 4).map((color) => (
                <span
                  key={color}
                  title={color}
                  className="w-3 h-3 rounded-full border border-white/30"
                  style={{ backgroundColor: getSwatchColor(color) }}
                />
              ))}
            </div>
            <span className="text-white/20">|</span>
            <span className="truncate">{product.sizes.join(" · ")}</span>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="shrink-0 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-[#0095FF] hover:text-[#F5F5F5] transition-colors"
          >
            <span>VIEW</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
