"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, ShieldCheck, PackageSearch } from "lucide-react";
import { useCart } from "./CartContext";

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = pathname?.startsWith("/admin");
  if (isAdmin) return null;

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/shop", label: "SHOP", highlight: true },
    { href: "/#manifesto", label: "ABOUT" },
    { href: "/track-order", label: "TRACK" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <div className="bg-black border-b border-white/10 text-zinc-300 text-[10px] font-mono tracking-[0.22em] uppercase py-1.5 px-4 text-center flex items-center justify-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
        <span>DROP 01 LIVE // ISLANDWIDE DELIVERY ACROSS SRI LANKA — FREE SHIPPING OVER LKR 15,000</span>
      </div>

      {/* Main Nav */}
      <nav className="bg-[#050507]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/images/brand/icon-k-white.jpg"
              alt="KRYZOR"
              className="w-8 h-8 object-contain rounded-sm border border-white/20 group-hover:border-red-600 transition-colors"
            />
            <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-[0.2em] text-white">
              KRYZOR
            </span>
          </Link>

          {/* Center Pill Nav */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded-full px-2 py-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-[11px] font-mono tracking-[0.18em] transition-all ${
                    active
                      ? "bg-red-600 text-white font-bold"
                      : link.highlight
                        ? "text-white hover:bg-red-600/20 hover:text-red-400"
                        : "text-zinc-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/track-order"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono tracking-wider uppercase border border-white/15 text-zinc-300 hover:border-white/40 hover:text-white transition-colors"
            >
              <PackageSearch className="w-3.5 h-3.5 text-red-500" />
              <span>Orders</span>
            </Link>

            <Link
              href="/admin"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono tracking-wider uppercase border border-white/15 text-zinc-300 hover:border-[#0095ff] hover:text-white transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#0095ff]" />
              <span>Admin</span>
            </Link>

            <button
              onClick={() => setIsOpen(true)}
              className="relative flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-[11px] font-mono font-bold tracking-wider uppercase hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">BAG</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 text-[10px] bg-black text-white rounded-full">
                {totalItems}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a0a0e] border-t border-white/10 px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-xs font-mono tracking-[0.2em] text-zinc-200 hover:text-red-500"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-xs font-mono tracking-[0.2em] text-[#0095ff]"
            >
              ADMIN PANEL
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
