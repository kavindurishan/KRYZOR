"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, ShieldCheck, Truck, Ruler } from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "./CartContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0] || "M");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "Black");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<"front" | "back">("front");

  const hasBackImage = product.backImage && product.backImage !== product.frontImage;
  const currentImg = activeImage === "back" && hasBackImage ? product.backImage : product.frontImage;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.frontImage,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO SHOP</span>
      </Link>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left Images */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/5] bg-black border border-white/15 overflow-hidden relative">
            <img src={currentImg} alt={product.name} className="w-full h-full object-cover" />
            {product.isNew && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-rose-600 text-white text-xs font-mono font-bold uppercase tracking-widest">
                NEW DROP
              </span>
            )}
          </div>

          {hasBackImage && (
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setActiveImage("front")}
                className={`p-2 border text-left transition-colors cursor-pointer ${
                  activeImage === "front"
                    ? "border-[#0095ff] bg-[#0095ff]/10"
                    : "border-white/10 bg-[#0b0b10] hover:border-white/30"
                }`}
              >
                <img
                  src={product.frontImage}
                  alt="Front View"
                  className="w-full h-28 object-cover mb-2"
                />
                <span className="text-[11px] font-mono uppercase tracking-widest">FRONT VIEW</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveImage("back")}
                className={`p-2 border text-left transition-colors cursor-pointer ${
                  activeImage === "back"
                    ? "border-[#0095ff] bg-[#0095ff]/10"
                    : "border-white/10 bg-[#0b0b10] hover:border-white/30"
                }`}
              >
                <img
                  src={product.backImage}
                  alt="Back View"
                  className="w-full h-28 object-cover mb-2"
                />
                <span className="text-[11px] font-mono uppercase tracking-widest">BACK VIEW</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border-b border-white/10 pb-6">
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
              {product.category} // {product.shade}
            </span>
            <h1 className="font-[family-name:var(--font-bebas)] text-5xl tracking-wide text-white mt-2">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 mt-3 font-mono">
              <span className="text-2xl font-bold text-white">
                LKR {product.price.toLocaleString()}.00
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-zinc-500 line-through">
                  LKR {product.compareAtPrice.toLocaleString()}.00
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed">{product.description}</p>

          {/* Color */}
          <div>
            <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-2.5">
              COLOR: <span className="text-white">{selectedColor}</span>
            </span>
            <div className="flex gap-2 flex-wrap">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className={`px-4 py-2 text-xs font-mono border cursor-pointer ${
                    selectedColor === c
                      ? "bg-white text-black border-white font-bold"
                      : "border-white/15 text-zinc-300 hover:border-white/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                SELECT SIZE: <span className="text-white">{selectedSize}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500">
                <Ruler className="w-3.5 h-3.5" /> True to streetwear fit
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`py-3 text-xs font-mono uppercase border transition-colors cursor-pointer ${
                    selectedSize === s
                      ? "bg-[#0095ff] text-white border-[#0095ff] font-bold"
                      : "bg-[#0b0b10] border-white/15 text-zinc-300 hover:border-white/40"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Bag */}
          <div className="flex gap-3 pt-2">
            <div className="flex items-center border border-white/15 bg-[#0b0b10]">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3.5 text-sm font-mono hover:bg-white/10 cursor-pointer"
              >
                -
              </button>
              <span className="px-4 text-sm font-mono">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3.5 text-sm font-mono hover:bg-white/10 cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 flex items-center justify-center gap-2.5 py-4 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#0095ff] hover:text-white transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ADD TO BAG — LKR {(product.price * quantity).toLocaleString()}</span>
            </button>
          </div>

          {/* Specs */}
          <div className="pt-6 border-t border-white/10 space-y-3 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#0095ff] shrink-0" />
              <span>FABRIC: {product.fabric}</span>
            </div>
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-[#0095ff] shrink-0" />
              <span>ISLANDWIDE COURIER: 2–4 WORKING DAYS AFTER SLIP VERIFICATION</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
