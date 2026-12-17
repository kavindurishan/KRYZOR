"use client";

import React from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="relative z-10 w-full max-w-md bg-[#09090d] border-l border-white/10 h-full flex flex-col">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0095ff]" />
            <h2 className="font-[family-name:var(--font-bebas)] text-2xl tracking-[0.15em]">
              YOUR BAG
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">
                Your bag is currently empty
              </p>
              <Link
                href="/shop"
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#0095ff] hover:text-white transition-colors"
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="flex gap-4 p-3 bg-[#111117] border border-white/10"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover bg-black border border-white/10"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-white leading-snug">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.productId, item.size, item.color)}
                        className="text-zinc-500 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] font-mono text-zinc-400 mt-1">
                      SIZE: {item.size} • {item.color}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-white/15">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                        }
                        className="p-1.5 text-zinc-300 hover:bg-white/10 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-mono">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                        }
                        className="p-1.5 text-zinc-300 hover:bg-white/10 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-xs font-mono font-bold text-white">
                      LKR {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-white/10 bg-[#07070a] space-y-4">
            <div className="flex justify-between items-center text-sm font-mono">
              <span className="text-zinc-400 uppercase tracking-wider">Subtotal</span>
              <span className="text-lg font-bold text-white">
                LKR {subtotal.toLocaleString()}.00
              </span>
            </div>
            <p className="text-[11px] font-mono text-zinc-500">
              Bank Transfer checkout with instant slip upload & manual verification.
            </p>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0095ff] hover:bg-white hover:text-black text-white font-mono text-xs font-bold uppercase tracking-[0.2em] transition-colors"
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
