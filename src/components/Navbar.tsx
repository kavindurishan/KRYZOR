"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, ShieldCheck } from "lucide-react";
import { useCart } from "./CartContext";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isAdmin = pathname?.startsWith("/admin");
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/shop?category=OVERSIZED", label: "Oversized" },
    { href: "/shop?category=HOODIES", label: "Hoodies" },
    { href: "/#manifesto", label: "Manifesto" },
    { href: "/track-order", label: "Track Order" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? "h-[78px] bg-[#070910]/88 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30"
            : "h-22 sm:h-[98px] bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto w-[min(1360px,92vw)] h-full flex items-center justify-between gap-4">
          {/* Left: KRYZOR Logo */}
          <BrandLogo variant="nav" scrolled={scrolled} />

          {/* Center: Clean Borderless Desktop Nav Links with Glowing Active Indicator */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : !link.href.includes("#") &&
                    !link.href.includes("?") &&
                    pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? "text-white font-semibold"
                      : "text-zinc-300 font-medium hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-red-500 via-rose-400 to-[#0095ff] shadow-[0_0_10px_rgba(239,68,68,0.75)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Compact Minimal Pill Controls */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/admin"
              title="Admin Panel"
              aria-label="Admin Panel"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border bg-white/[0.04] border-white/15 text-zinc-300 hover:border-[#0095ff]/70 hover:text-white transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-[#0095ff]" />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold transition-all bg-white/[0.05] border-white/15 text-zinc-100 hover:border-red-500/80 hover:bg-white/[0.09] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-red-500" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[10px] font-mono font-bold bg-red-600 text-white rounded-full">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border bg-white/[0.05] border-white/15 text-white hover:border-white/35 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#070910]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-5 space-y-2 shadow-2xl">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 text-sm font-medium transition-colors ${
                    active ? "text-white font-semibold" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-white/10">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 py-2 text-xs font-mono tracking-[0.18em] uppercase text-[#0095ff]"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Panel</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Top clearance spacer on non-home pages so fixed navbar never overlaps content */}
      {!isHome && <div className="h-22 sm:h-[98px]" />}
    </>
  );
}
