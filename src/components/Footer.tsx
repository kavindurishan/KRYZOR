"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#050507] border-t border-white/10 pt-20 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Signal / Drop Alert Signup */}
        <div className="grid lg:grid-cols-2 gap-10 pb-16 border-b border-white/10">
          <div>
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
              // DROP ALERTS
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide text-white mt-2">
              KNOW WHEN THE SIGNAL RETURNS.
            </h2>
            <p className="text-sm text-zinc-400 mt-3 max-w-md">
              Early access to limited KRYZOR drops, restocks, and private studio releases across Sri Lanka.
            </p>
          </div>

          <div className="flex items-center">
            {subscribed ? (
              <div className="flex items-center gap-3 px-5 py-4 bg-[#0d1520] border border-[#0095ff]/40 text-sm font-mono text-white w-full">
                <CheckCircle2 className="w-5 h-5 text-[#0095ff] shrink-0" />
                <span>You&apos;re on the list. Watch your inbox for Drop 02.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex w-full gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL"
                  className="flex-1 bg-[#0c0c10] border border-white/15 px-4 py-3.5 text-xs font-mono tracking-wider text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#0095ff]"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#0095ff] hover:text-white transition-colors cursor-pointer"
                >
                  JOIN
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-xs font-mono">
          <div>
            <p className="text-zinc-500 uppercase tracking-[0.2em] mb-4">KRYZOR</p>
            <p className="text-zinc-400 leading-relaxed normal-case font-sans">
              Engineered streetwear & athletic essentials. Designed in Sri Lanka. Be your own standard.
            </p>
          </div>
          <div>
            <p className="text-zinc-500 uppercase tracking-[0.2em] mb-4">SHOP</p>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <Link href="/shop" className="hover:text-[#0095ff]">
                  All Apparel
                </Link>
              </li>
              <li>
                <Link href="/shop?category=OVERSIZED" className="hover:text-[#0095ff]">
                  Oversized Tees
                </Link>
              </li>
              <li>
                <Link href="/shop?category=HOODIES" className="hover:text-[#0095ff]">
                  Heavy Hoodies
                </Link>
              </li>
              <li>
                <Link href="/shop?category=T-SHIRTS" className="hover:text-[#0095ff]">
                  Performance Tees
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-zinc-500 uppercase tracking-[0.2em] mb-4">ORDERS</p>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <Link href="/track-order" className="hover:text-[#0095ff]">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[#0095ff]">
                  Bank Transfer Checkout
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#0095ff] inline-flex items-center gap-1">
                  Admin Verification <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-zinc-500 uppercase tracking-[0.2em] mb-4">CONTACT</p>
            <ul className="space-y-2.5 text-zinc-300">
              <li>Colombo, Sri Lanka</li>
              <li>support@kryzor.lk</li>
              <li>Mon–Sat // 9AM – 7PM</li>
            </ul>
          </div>
        </div>

        {/* Giant Watermark */}
        <div className="pt-4 border-t border-white/10">
          <div className="font-[family-name:var(--font-bebas)] text-[18vw] leading-[0.82] tracking-tight text-white/[0.04] select-none text-center">
            KRYZOR
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 text-[11px] font-mono text-zinc-500">
            <span>© {new Date().getFullYear()} KRYZOR APPAREL. ALL RIGHTS RESERVED.</span>
            <span>BE YOUR OWN STANDARD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
