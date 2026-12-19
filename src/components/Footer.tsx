"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ShieldCheck,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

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
    <footer className="relative bg-[#050508] border-t border-white/10 pt-16 pb-8 overflow-hidden text-zinc-300">
      {/* Subtle Ambient Glow matching modern dark luxury footer */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[320px] rounded-full bg-red-600/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[280px] rounded-full bg-[#0095ff]/[0.07] blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-3 space-y-5">
            <BrandLogo variant="footer" />

            <div className="flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-red-500">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span>STREETWEAR &amp; PERFORMANCE</span>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed">
              Engineered heavyweight streetwear and athletic essentials crafted in Sri Lanka.
              Delivering 240 GSM combed cotton tees, 420 GSM structured hoodies, and limited
              numbered drops.
            </p>

            {/* Standard Badge Box */}
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-red-600/[0.08] border border-red-500/25">
              <ShieldCheck className="w-5 h-5 text-red-500 shrink-0" />
              <div className="leading-tight">
                <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-red-400">
                  HEAVYWEIGHT STANDARD
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-300 mt-0.5">
                  420 GSM FLEECE • DROP 01
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-zinc-500 space-y-1">
              <div>Colombo Studio • Islandwide Delivery</div>
              <div>Be Your Own Standard • Est. 2026</div>
            </div>
          </div>

          {/* Column 2: Collections */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-red-500 mb-5">
              COLLECTIONS
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  All Apparel
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=OVERSIZED"
                  className="hover:text-white transition-colors"
                >
                  Oversized Tees (240 GSM)
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=HOODIES"
                  className="hover:text-white transition-colors"
                >
                  Apex Hoodies (420 GSM)
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=T-SHIRTS"
                  className="hover:text-white transition-colors"
                >
                  Performance Knitwear
                </Link>
              </li>
              <li>
                <Link href="/shop?shade=BLACK" className="hover:text-white transition-colors">
                  Obsidian Black Shade
                </Link>
              </li>
              <li>
                <Link href="/shop?shade=WHITE" className="hover:text-white transition-colors">
                  Glacier White Shade
                </Link>
              </li>
              <li>
                <Link href="/shop?shade=NAVY" className="hover:text-white transition-colors">
                  Navy &amp; Tech Edit
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-red-500 mb-5">
              QUICK NAVIGATION
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link href="/#manifesto" className="hover:text-white transition-colors">
                  Brand Manifesto
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  Bank Transfer Checkout
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-[#0095ff] transition-colors inline-flex items-center gap-1"
                >
                  <span>Admin Verification</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-red-500">
              CONNECT WITH US
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Follow KRYZOR on official channels for early drop alerts, studio lookbooks &amp;
              restock notices.
            </p>

            {/* Social Icon Buttons */}
            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KRYZOR Instagram"
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 hover:border-red-500/50 hover:bg-red-600/15 text-zinc-300 hover:text-white flex items-center justify-center transition-all"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KRYZOR Facebook"
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#0095ff]/50 hover:bg-[#0095ff]/15 text-zinc-300 hover:text-white flex items-center justify-center transition-all"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KRYZOR WhatsApp"
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/15 text-zinc-300 hover:text-emerald-400 flex items-center justify-center transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>

            {/* Compact Drop Alert Input */}
            <div className="pt-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">
                DROP 02 ALERTS
              </div>
              {subscribed ? (
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>You&apos;re on the list!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full min-w-0 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500/60"
                  />
                  <button
                    type="submit"
                    aria-label="Join Drop Alerts"
                    className="shrink-0 w-9 h-9 rounded-xl bg-red-600 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 5: Studio & Order Desk (Stacked Info Cards) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-red-500">
              STUDIO &amp; ORDER DESK
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Assisting sizing inquiries, bank transfer slip verification &amp; islandwide
              courier dispatch.
            </p>

            <div className="space-y-2.5 pt-1">
              {/* Hotline Card */}
              <a
                href="tel:+94771234567"
                className="flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all group"
              >
                <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:text-red-400 shrink-0 transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                    ORDER HOTLINE
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-red-400 tracking-wider">
                    +94 77 123 4567
                  </div>
                </div>
              </a>

              {/* WhatsApp Dispatch Card */}
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-emerald-500/35 transition-all group"
              >
                <span className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                    WHATSAPP DISPATCH DESK
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-emerald-400 tracking-wider">
                    +94 77 123 4567
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:support@kryzor.lk"
                className="flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all group"
              >
                <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:text-[#0095ff] shrink-0 transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                    SUPPORT &amp; STUDIO EMAIL
                  </div>
                  <div className="text-xs sm:text-sm font-mono text-zinc-200 truncate">
                    support@kryzor.lk
                  </div>
                </div>
              </a>

              {/* Studio Location Card */}
              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-200 shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                    STUDIO &amp; DISPATCH
                  </div>
                  <div className="text-xs text-zinc-300 leading-snug">
                    Colombo, Sri Lanka • Mon–Sat 9AM–7PM
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + KRM Engineering Credit Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            © {new Date().getFullYear()} KRYZOR Apparel. All Rights Reserved.
          </div>

          <a
            href="https://kavindurishan.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
          >
            <img
              src="/images/brand/krm-logo.png"
              alt="KRM Technologies"
              className="h-4.5 w-auto object-contain brightness-[2] saturate-125 drop-shadow-[0_0_6px_rgba(0,149,255,0.35)] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-[11px] sm:text-xs">
              Engineered by{" "}
              <span className="text-[#38bdf8] font-semibold group-hover:underline">
                KRM Technologies
              </span>
              <span className="mx-1.5 text-zinc-600">·</span>
              <span>A </span>
              <span className="text-white font-semibold">KRM Group</span>
              <span> Company</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
