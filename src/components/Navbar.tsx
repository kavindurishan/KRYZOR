"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShoppingBag,
  Menu,
  X,
  Search,
  User,
  Heart,
  ChevronDown,
} from "lucide-react";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { BrandLogo } from "./BrandLogo";

const SHOP_DROPDOWN_LINKS = [
  { href: "/shop", label: "All Products" },
  { href: "/shop?type=REGULAR_TSHIRT", label: "Regular T-Shirts" },
  { href: "/shop?type=OVERSIZED_TSHIRT", label: "Oversized T-Shirts" },
  { href: "/shop?type=HOODIE", label: "Hoodies" },
  { href: "/shop?filter=new", label: "New Arrivals" },
  { href: "/shop?filter=limited", label: "Limited Editions" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems: cartCount, setIsOpen: setCartOpen } = useCart();
  const { totalItems: wishlistCount } = useWishlist();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setSearchQuery("");
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? "bg-[#05070D]/95 backdrop-blur-xl border-b border-[#0095FF]/20 shadow-[0_10px_40px_rgba(0,0,0,0.65)]"
            : "bg-[#070910]/85 backdrop-blur-md border-b border-white/[0.08]"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
          {/* Original NOVERTH Logo */}
          <BrandLogo variant="nav" scrolled={scrolled} />

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              prefetch={true}
              className={`relative font-subheading text-[11px] tracking-[0.22em] uppercase transition-colors py-2 ${
                isActive("/")
                  ? "text-[#F5F5F5] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#0095FF]"
                  : "text-[#BFC3C9] hover:text-[#F5F5F5]"
              }`}
            >
              HOME
            </Link>

            {/* SHOP with Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShopDropdownOpen(true)}
              onMouseLeave={() => setShopDropdownOpen(false)}
            >
              <Link
                href="/shop"
                prefetch={true}
                className={`relative inline-flex items-center gap-1.5 font-subheading text-[11px] tracking-[0.22em] uppercase transition-colors py-2 ${
                  isActive("/shop") || isActive("/products")
                    ? "text-[#F5F5F5] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#0095FF]"
                    : "text-[#BFC3C9] hover:text-[#F5F5F5]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0095FF] shadow-[0_0_8px_#0095FF]" />
                <span>SHOP</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    shopDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {shopDropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-[#0B0F19] border border-[#0095FF]/30 py-2 shadow-2xl shadow-black/80">
                    {SHOP_DROPDOWN_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={true}
                        onClick={() => setShopDropdownOpen(false)}
                        className="block px-5 py-2.5 text-xs font-subheading tracking-[0.12em] uppercase text-[#BFC3C9] hover:text-[#F5F5F5] hover:bg-[#0095FF]/15 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/chapters"
              prefetch={true}
              className={`relative font-subheading text-[11px] tracking-[0.22em] uppercase transition-colors py-2 ${
                isActive("/chapters")
                  ? "text-[#F5F5F5] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#0095FF]"
                  : "text-[#BFC3C9] hover:text-[#F5F5F5]"
              }`}
            >
              THE CHAPTERS
            </Link>

            <Link
              href="/our-story"
              prefetch={true}
              className={`relative font-subheading text-[11px] tracking-[0.22em] uppercase transition-colors py-2 ${
                isActive("/our-story")
                  ? "text-[#F5F5F5] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#0095FF]"
                  : "text-[#BFC3C9] hover:text-[#F5F5F5]"
              }`}
            >
              OUR STORY
            </Link>

            <Link
              href="/lookbook"
              prefetch={true}
              className={`relative font-subheading text-[11px] tracking-[0.22em] uppercase transition-colors py-2 ${
                isActive("/lookbook")
                  ? "text-[#F5F5F5] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#0095FF]"
                  : "text-[#BFC3C9] hover:text-[#F5F5F5]"
              }`}
            >
              LOOKBOOK
            </Link>

            <Link
              href="/contact"
              prefetch={true}
              className={`relative font-subheading text-[11px] tracking-[0.22em] uppercase transition-colors py-2 ${
                isActive("/contact")
                  ? "text-[#F5F5F5] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#0095FF]"
                  : "text-[#BFC3C9] hover:text-[#F5F5F5]"
              }`}
            >
              CONTACT
            </Link>
          </nav>

          {/* Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <Link
              href="/track-order"
              className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 hover:bg-emerald-500/20 font-code text-[10px] uppercase tracking-[0.18em] transition-colors mr-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>TRACK ORDER</span>
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Products"
              className="p-2 sm:p-2.5 text-[#BFC3C9] hover:text-[#0095FF] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              href="/account"
              aria-label="Customer Account"
              className="hidden sm:inline-flex p-2.5 text-[#BFC3C9] hover:text-[#F5F5F5] transition-colors"
            >
              <User className="w-[18px] h-[18px]" />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="hidden sm:inline-flex relative p-2.5 text-[#BFC3C9] hover:text-rose-400 transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-4 h-4 px-1 bg-rose-600 text-white font-code text-[9px] font-bold flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Bag"
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 border transition-all cursor-pointer ${
                cartCount > 0
                  ? "bg-[#0095FF]/15 border-[#0095FF]/60 text-[#F5F5F5] hover:bg-[#0095FF]/25"
                  : "border-[#363636] hover:border-[#0095FF] text-[#F5F5F5]"
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#0095FF]" />
              <span className="font-code text-[11px] font-semibold tracking-wider">{cartCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-2 text-[#F5F5F5] border border-[#363636] hover:border-[#F5F5F5] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0D0D0D] border-t border-[#363636] px-6 py-6 space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 font-subheading text-xs tracking-[0.22em] uppercase text-[#F5F5F5] border-b border-white/[0.06]"
            >
              HOME
            </Link>

            <div className="border-b border-white/[0.06]">
              <button
                type="button"
                onClick={() => setMobileShopOpen((p) => !p)}
                className="w-full py-3 flex items-center justify-between font-subheading text-xs tracking-[0.22em] uppercase text-[#F5F5F5] cursor-pointer"
              >
                <span>SHOP</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileShopOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileShopOpen && (
                <div className="pb-3 pl-4 space-y-2">
                  {SHOP_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 text-xs text-[#BFC3C9] hover:text-[#F5F5F5]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/chapters"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 font-subheading text-xs tracking-[0.22em] uppercase text-[#F5F5F5] border-b border-white/[0.06]"
            >
              THE CHAPTERS
            </Link>
            <Link
              href="/our-story"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 font-subheading text-xs tracking-[0.22em] uppercase text-[#F5F5F5] border-b border-white/[0.06]"
            >
              OUR STORY
            </Link>
            <Link
              href="/lookbook"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 font-subheading text-xs tracking-[0.22em] uppercase text-[#F5F5F5] border-b border-white/[0.06]"
            >
              LOOKBOOK
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 font-subheading text-xs tracking-[0.22em] uppercase text-[#F5F5F5] border-b border-white/[0.06]"
            >
              CONTACT
            </Link>
            <div className="pt-4 flex items-center gap-6 text-xs font-code uppercase tracking-wider text-[#BFC3C9]">
              <Link href="/account" onClick={() => setMobileMenuOpen(false)}>
                Account
              </Link>
              <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)}>
                Wishlist ({wishlistCount})
              </Link>
              <Link href="/track-order" onClick={() => setMobileMenuOpen(false)}>
                Track Order
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0D0D0D]/95 backdrop-blur-xl flex items-start justify-center pt-28 px-4">
          <div className="w-full max-w-2xl">
            <div className="flex items-center justify-between mb-6">
              <span className="font-code text-xs uppercase tracking-[0.25em] text-[#BFC3C9]">
                SEARCH NOVERTH CATALOG
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close Search"
                className="p-2 text-[#BFC3C9] hover:text-[#F5F5F5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="flex gap-3">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by piece name, chapter, or code (e.g. OR-01, Oversized)..."
                className="flex-1 bg-[#121215] border border-[#363636] px-5 py-4 text-sm text-[#F5F5F5] placeholder:text-[#BFC3C9]/50 focus:outline-none focus:border-[#F5F5F5]"
              />
              <button
                type="submit"
                className="px-7 py-4 bg-[#F5F5F5] text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#BFC3C9] transition-colors cursor-pointer"
              >
                SEARCH
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
