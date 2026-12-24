"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Ruler,
  ZoomIn,
  X,
  Plus,
  Minus,
  Truck,
  RefreshCw,
  BookOpen,
  Check,
  Sparkles,
} from "lucide-react";
import type { Chapter, PublicProduct, StoreSettings } from "@/types";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: PublicProduct;
  chapter: Chapter | null;
  relatedProducts: PublicProduct[];
  settings: StoreSettings;
  isPurchasable: boolean;
}

export function ProductDetailClient({
  product,
  chapter,
  relatedProducts,
  settings,
  isPurchasable,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const { toggleItem, isWishlisted } = useWishlist();

  const images = [
    { label: "FRONT VIEW", url: product.frontImage },
    ...(product.backImage && product.backImage !== product.frontImage
      ? [{ label: "BACK VIEW", url: product.backImage }]
      : []),
    ...(product.galleryImages || []).map((url, idx) => ({
      label: `DETAIL ${idx + 1}`,
      url,
    })),
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0] || "M");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "Obsidian Black");
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;
  const maxQty = Math.max(1, Math.min(10, product.stock));

  const getSwatchHex = (colorName: string) => {
    const c = colorName.toLowerCase();
    if (c.includes("white") || c.includes("ivory")) return "#F5F5F5";
    if (c.includes("navy") || c.includes("blue")) return "#14243D";
    if (c.includes("red") || c.includes("crimson") || c.includes("burgundy")) return "#B91C1C";
    if (c.includes("grey") || c.includes("gray") || c.includes("charcoal")) return "#4B5563";
    return "#111111";
  };

  const handleAddToCart = () => {
    if (!isPurchasable || outOfStock) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      designCode: product.designCode,
      chapterName: product.chapterName,
      price: product.price,
      image: product.frontImage,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="bg-[#07090F] text-[#F5F5F5]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.2em] text-[#BFC3C9] hover:text-[#F5F5F5]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO SHOP</span>
          </Link>
          {chapter && (
            <Link
              href={`/chapters/${chapter.slug}`}
              className="font-code text-xs uppercase tracking-[0.2em] text-[#BFC3C9] hover:text-[#F5F5F5]"
            >
              CHAPTER {chapter.number} — {chapter.name}
            </Link>
          )}
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Gallery & Zoom */}
          <div className="lg:col-span-7 space-y-4">
            <div
              onClick={() => setZoomOpen(true)}
              className="group relative aspect-[4/5] bg-[#121215] border border-[#363636] overflow-hidden cursor-zoom-in"
            >
              <img
                src={images[activeIdx]?.url}
                alt={`${product.name} — ${images[activeIdx]?.label}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <button
                type="button"
                aria-label="Zoom image"
                className="absolute bottom-4 right-4 p-2.5 bg-[#0D0D0D]/85 border border-[#363636] text-[#F5F5F5] flex items-center gap-1.5 font-code text-[10px] uppercase tracking-widest cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>ZOOM</span>
              </button>
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={img.label + idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`border p-1.5 bg-[#121215] text-left transition-colors cursor-pointer ${
                      activeIdx === idx
                        ? "border-[#F5F5F5]"
                        : "border-[#363636]/70 hover:border-[#BFC3C9]"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.label}
                      className="w-full aspect-[4/5] object-cover mb-1.5"
                    />
                    <span className="block font-code text-[9px] uppercase tracking-widest text-[#BFC3C9] truncate">
                      {img.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-5 space-y-7">
            {/* Title & Price */}
            <div className="border-b border-white/10 pb-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-code text-[11px] uppercase tracking-[0.22em] text-[#BFC3C9]">
                {product.designCode && (
                  <span className="px-2 py-0.5 bg-[#0095FF]/15 border border-[#0095FF]/40 text-[#0095FF]">
                    {product.designCode}
                  </span>
                )}
                <span className="px-2 py-0.5 bg-[#C9B382]/15 border border-[#C9B382]/40 text-[#C9B382]">
                  STRICTLY LIMITED RUN
                </span>
                <span>{product.chapterName || "CHAPTER 01 — THE ORIGIN"}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5]">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 pt-1 font-code">
                <span className="text-2xl font-semibold text-[#F5F5F5]">
                  LKR {product.price.toLocaleString()}.00
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-sm text-[#BFC3C9]/50 line-through">
                    LKR {product.compareAtPrice.toLocaleString()}.00
                  </span>
                )}
              </div>

              {/* Strictly Limited Stock Allocation Telemetry */}
              <div className="p-4 bg-[#0C101A] border border-white/10 space-y-2.5 mt-2">
                <div className="flex items-center justify-between gap-2 font-code text-[11px] uppercase tracking-[0.18em]">
                  {!isPurchasable ? (
                    <span className="text-[#0095FF]">COMING SOON (UNRELEASED)</span>
                  ) : outOfStock ? (
                    <span className="text-rose-400 font-semibold">VAULTED • SOLD OUT</span>
                  ) : isLowStock ? (
                    <span className="text-rose-400 font-semibold">
                      LOW STOCK — SELLING FAST
                    </span>
                  ) : (
                    <span className="text-emerald-400 font-semibold">
                      LIMITED STOCK AVAILABLE
                    </span>
                  )}
                  <span className="text-[10px] text-[#C9B382]">NO RESTOCKS</span>
                </div>
                {isPurchasable && (
                  <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full ${
                        outOfStock
                          ? "bg-rose-600"
                          : isLowStock
                            ? "bg-gradient-to-r from-amber-400 to-rose-500"
                            : "bg-gradient-to-r from-[#0095FF] to-[#C9B382]"
                      }`}
                      style={{
                        width: outOfStock ? "100%" : isLowStock ? "86%" : "68%",
                      }}
                    />
                  </div>
                )}
                <p className="font-code text-[10px] text-[#BFC3C9]/75 tracking-wider">
                  {outOfStock
                    ? "This limited pressing has sold out and is permanently archived."
                    : "Once this limited batch sells out, this design will never be restocked."}
                </p>
              </div>
            </div>

            {/* Product Meaning */}
            {product.meaning && (
              <div className="p-4 bg-[#121215] border-l-2 border-[#F5F5F5] space-y-1.5">
                <span className="font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]">
                  DESIGN MEANING
                </span>
                <p className="text-sm text-[#F5F5F5]/90 leading-relaxed">{product.meaning}</p>
              </div>
            )}

            <p className="text-sm text-[#BFC3C9] leading-relaxed">{product.description}</p>

            {/* Conditional Story Card Notice — ONLY when actually included */}
            {product.includesStoryCard && (
              <div className="flex items-center gap-3 p-3.5 bg-[#14243D]/40 border border-[#BFC3C9]/30">
                <Sparkles className="w-4 h-4 text-[#F5F5F5] shrink-0" />
                <span className="font-code text-xs tracking-wider text-[#F5F5F5]">
                  Includes an exclusive Chapter 01 Story Card.
                </span>
              </div>
            )}

            {/* Color Selector */}
            <div className="space-y-2.5">
              <span className="block font-code text-[11px] uppercase tracking-[0.2em] text-[#BFC3C9]">
                COLOR: <span className="text-[#F5F5F5]">{selectedColor}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`inline-flex items-center gap-2 px-4 py-2 font-code text-xs uppercase border transition-all cursor-pointer ${
                      selectedColor === c
                        ? "bg-[#0095FF]/15 text-[#F5F5F5] border-[#0095FF] ring-1 ring-[#0095FF] font-semibold"
                        : "bg-[#0C101A] border-white/15 text-[#BFC3C9] hover:border-white/50"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/35"
                      style={{ backgroundColor: getSwatchHex(c) }}
                    />
                    <span>{c}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-code text-[11px] uppercase tracking-[0.2em] text-[#BFC3C9]">
                  SIZE: <span className="text-[#F5F5F5]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-wider text-[#BFC3C9] hover:text-[#F5F5F5] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>SIZE GUIDE</span>
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`py-2.5 font-code text-xs uppercase border transition-all cursor-pointer ${
                      selectedSize === s
                        ? "bg-[#0095FF]/15 text-[#F5F5F5] border-[#0095FF] ring-1 ring-[#0095FF] font-semibold"
                        : "bg-[#0C101A] border-white/15 text-[#BFC3C9] hover:border-white/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="space-y-3 pt-2">
              {isPurchasable && !outOfStock && (
                <div className="flex items-center gap-4">
                  <span className="font-code text-[11px] uppercase tracking-[0.2em] text-[#BFC3C9]">
                    QUANTITY
                  </span>
                  <div className="inline-flex items-center border border-[#363636]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-[#BFC3C9] hover:text-[#F5F5F5] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 font-code text-xs text-[#F5F5F5]">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                      aria-label="Increase quantity"
                      className="p-2.5 text-[#BFC3C9] hover:text-[#F5F5F5] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  disabled={!isPurchasable || outOfStock}
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-[#0095FF] hover:bg-[#0080E6] disabled:bg-[#1E2433] disabled:text-[#BFC3C9]/50 text-white font-subheading text-xs font-semibold uppercase tracking-[0.22em] inline-flex items-center justify-center gap-2 transition-all shadow-[0_0_28px_rgba(0,149,255,0.28)] cursor-pointer disabled:cursor-not-allowed disabled:shadow-none"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>ADDED TO BAG</span>
                    </>
                  ) : !isPurchasable ? (
                    <span>COMING SOON</span>
                  ) : outOfStock ? (
                    <span>SOLD OUT • VAULTED</span>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD LIMITED PIECE TO BAG</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    toggleItem({
                      productId: product.id,
                      slug: product.slug,
                      name: product.name,
                      designCode: product.designCode,
                      chapterName: product.chapterName,
                      price: product.price,
                      image: product.frontImage,
                    })
                  }
                  aria-label="Toggle Wishlist"
                  className={`px-4 border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? "border-[#F5F5F5] bg-[#14243D] text-[#F5F5F5]"
                      : "border-[#363636] text-[#BFC3C9] hover:border-[#F5F5F5]"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>

            {/* Technical Specs & Care */}
            <div className="border-t border-[#363636]/70 pt-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-[#121215] border border-[#363636]/60">
                  <span className="font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]/65 block mb-1">
                    FABRIC COMPOSITION
                  </span>
                  <span className="text-[#F5F5F5]">{product.fabric}</span>
                </div>
                <div className="p-3.5 bg-[#121215] border border-[#363636]/60">
                  <span className="font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]/65 block mb-1">
                    WEIGHT / GSM
                  </span>
                  <span className="text-[#F5F5F5]">
                    {product.gsm
                      ? product.gsm
                      : product.productType === "HOODIE"
                        ? "330 GSM (Target — Unconfirmed)"
                        : "220 GSM (Target — Unconfirmed)"}
                  </span>
                </div>
              </div>

              {product.fit && (
                <div className="p-3.5 bg-[#121215] border border-[#363636]/60">
                  <span className="font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]/65 block mb-1">
                    FIT INFORMATION
                  </span>
                  <span className="text-[#F5F5F5]">{product.fit}</span>
                </div>
              )}

              {product.careInstructions && product.careInstructions.length > 0 && (
                <div className="p-4 bg-[#121215] border border-[#363636]/60 space-y-2">
                  <span className="font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]/65 block">
                    GARMENT CARE
                  </span>
                  <ul className="space-y-1 text-[#BFC3C9] list-disc list-inside">
                    {product.careInstructions.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5 pt-2 text-[#BFC3C9]">
                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 shrink-0 mt-0.5 text-[#F5F5F5]" />
                  <span>
                    {settings.deliveryEstimate || "Islandwide delivery across Sri Lanka."}
                    {settings.shippingFee > 0 &&
                      ` Standard delivery: LKR ${settings.shippingFee.toLocaleString()}.`}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <RefreshCw className="w-4 h-4 shrink-0 mt-0.5 text-[#F5F5F5]" />
                  <span>
                    Size exchanges &amp; returns available per our{" "}
                    <Link href="/policies/returns" className="underline text-[#F5F5F5]">
                      Returns Policy
                    </Link>
                    .
                  </span>
                </div>
              </div>
            </div>

            {/* Chapter Story */}
            {chapter && (
              <div className="p-5 bg-[#121215] border border-[#363636] space-y-2">
                <div className="flex items-center gap-2 font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    CHAPTER {chapter.number} — {chapter.name}
                  </span>
                </div>
                <p className="text-xs text-[#BFC3C9]/90 leading-relaxed">{chapter.story}</p>
                <Link
                  href={`/chapters/${chapter.slug}`}
                  className="inline-block pt-1 font-code text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5] underline underline-offset-4"
                >
                  EXPLORE FULL CHAPTER →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-[#363636]/70 space-y-10">
            <div>
              <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#BFC3C9]/80">
                COMPLETE THE SILHOUETTE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] mt-1">
                RELATED PIECES
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close Zoom"
            className="absolute top-6 right-6 p-2.5 bg-[#121215] border border-[#363636] text-[#F5F5F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={images[activeIdx]?.url}
            alt={product.name}
            className="max-h-[90vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-[#121215] border border-[#363636] p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#363636] pb-4">
              <div>
                <span className="font-code text-[10px] uppercase tracking-[0.24em] text-[#BFC3C9]">
                  NOVERTH FIT REFERENCE
                </span>
                <h2 className="font-display text-2xl font-bold uppercase">SIZE GUIDE (INCHES)</h2>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="p-1.5 text-[#BFC3C9] hover:text-[#F5F5F5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-code text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#363636] text-[#BFC3C9]">
                    <th className="py-2.5 pr-4">SIZE</th>
                    <th className="py-2.5 pr-4">CHEST (WIDTH)</th>
                    <th className="py-2.5 pr-4">LENGTH</th>
                    <th className="py-2.5">FIT NOTE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#363636]/50 text-[#F5F5F5]">
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">S</td>
                    <td className="py-2.5 pr-4">20&quot; – 21&quot;</td>
                    <td className="py-2.5 pr-4">27.5&quot;</td>
                    <td className="py-2.5 text-[#BFC3C9]">Standard / Relaxed</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">M</td>
                    <td className="py-2.5 pr-4">21.5&quot; – 22.5&quot;</td>
                    <td className="py-2.5 pr-4">28.5&quot;</td>
                    <td className="py-2.5 text-[#BFC3C9]">True to Streetwear Fit</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">L</td>
                    <td className="py-2.5 pr-4">23&quot; – 24&quot;</td>
                    <td className="py-2.5 pr-4">29.5&quot;</td>
                    <td className="py-2.5 text-[#BFC3C9]">Relaxed Drape</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">XL</td>
                    <td className="py-2.5 pr-4">24.5&quot; – 25.5&quot;</td>
                    <td className="py-2.5 pr-4">30.5&quot;</td>
                    <td className="py-2.5 text-[#BFC3C9]">Boxy Streetwear</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">2XL</td>
                    <td className="py-2.5 pr-4">26&quot; – 27&quot;</td>
                    <td className="py-2.5 pr-4">31.5&quot;</td>
                    <td className="py-2.5 text-[#BFC3C9]">Generous Oversized</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] font-code text-[#BFC3C9]/70">
              Note: Reference garment measurements (±0.5&quot; tolerance). Final production specs may
              vary slightly by silhouette.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
