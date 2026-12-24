"use client";

import React from "react";
import Link from "next/link";
import { Heart, Trash2, ArrowRight } from "lucide-react";
import { useWishlist } from "@/components/WishlistContext";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5] min-h-[75vh]">
      <PageHeroBanner
        image="/images/products/evolve-hoodie-black-back.jpg"
        imageAlt="NOVERTH Saved Wishlist"
        eyebrow="SAVED PIECES"
        title={`WISHLIST (${items.length})`}
        description="Your curated NOVERTH archive. Pieces saved for your next chapter."
        compact
      />

      <section className="py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto">
          {items.length === 0 ? (
            <div className="p-16 bg-[#121215] border border-[#363636] text-center space-y-5">
              <Heart className="w-8 h-8 text-[#BFC3C9]/50 mx-auto" />
              <p className="font-code text-xs uppercase tracking-[0.22em] text-[#BFC3C9]">
                Your wishlist is currently empty
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F5F5F5] text-[#0D0D0D] hover:bg-[#BFC3C9] font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
              >
                <span>EXPLORE THE COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="bg-[#121215] border border-[#363636]/70 flex flex-col"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="aspect-[4/5] bg-[#0D0D0D] overflow-hidden block"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1">
                      {item.chapterName && (
                        <p className="font-code text-[10px] uppercase tracking-[0.2em] text-[#BFC3C9]/70">
                          {item.chapterName}
                        </p>
                      )}
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5F5F5] hover:text-[#BFC3C9]"
                      >
                        {item.name}
                      </Link>
                      <p className="font-code text-sm font-semibold text-[#F5F5F5] pt-1">
                        LKR {item.price.toLocaleString()}.00
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#363636]/60">
                      <Link
                        href={`/products/${item.slug}`}
                        className="px-4 py-2 bg-[#F5F5F5] text-[#0D0D0D] hover:bg-[#BFC3C9] font-code text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors"
                      >
                        VIEW PIECE
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="p-2 text-[#BFC3C9]/70 hover:text-rose-400 transition-colors cursor-pointer"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
