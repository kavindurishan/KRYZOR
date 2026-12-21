"use client";

import React from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      <div className="relative z-10 w-full max-w-md bg-[#0D0D0D] border-l border-[#363636] h-full flex flex-col">
        <div className="px-6 py-5 border-b border-[#363636] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-4 h-4 text-[#BFC3C9]" />
            <h2 className="font-display text-lg font-semibold uppercase tracking-[0.18em] text-[#F5F5F5]">
              SHOPPING BAG
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close Shopping Bag"
            className="p-1.5 text-[#BFC3C9] hover:text-[#F5F5F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#BFC3C9]/70 mb-6">
                Your shopping bag is empty
              </p>
              <Link
                href="/shop"
                onClick={() => setIsOpen(false)}
                className="px-7 py-3.5 bg-[#F5F5F5] text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#BFC3C9] transition-colors"
              >
                EXPLORE THE COLLECTION
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="flex gap-4 p-3.5 bg-[#121215] border border-[#363636]/70"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover bg-[#0D0D0D] border border-[#363636]/50"
                />
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] hover:text-[#BFC3C9] line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size, item.color)}
                        aria-label="Remove item"
                        className="text-[#BFC3C9]/60 hover:text-[#F5F5F5] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] font-code text-[#BFC3C9]/75 mt-1">
                      SIZE {item.size} / {item.color}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[#363636]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="p-1.5 text-[#BFC3C9] hover:text-[#F5F5F5] hover:bg-white/5 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-code text-[#F5F5F5]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="p-1.5 text-[#BFC3C9] hover:text-[#F5F5F5] hover:bg-white/5 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-xs font-code font-semibold text-[#F5F5F5]">
                      LKR {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#363636] bg-[#121215] space-y-4">
            <div className="flex justify-between items-center font-code">
              <span className="text-xs text-[#BFC3C9] uppercase tracking-[0.18em]">Subtotal</span>
              <span className="text-base font-semibold text-[#F5F5F5]">
                LKR {subtotal.toLocaleString()}.00
              </span>
            </div>
            <p className="text-[11px] text-[#BFC3C9]/70">
              Delivery fee and discount codes are calculated at checkout.
            </p>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-4 bg-[#F5F5F5] hover:bg-[#BFC3C9] text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
