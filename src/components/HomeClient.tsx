"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Lock,
  Layers,
  Sparkles,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { Chapter, LookbookItem, PublicProduct, StoreSettings } from "@/types";
import { ProductCard } from "./ProductCard";
import { ChapterSymbol } from "./ChapterSymbol";
import { NewsletterSection } from "./NewsletterSection";
import { HeroAtelierCanvas } from "./HeroAtelierCanvas";

interface HomeClientProps {
  products: PublicProduct[];
  chapters: Chapter[];
  lookbook: LookbookItem[];
  settings: StoreSettings;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const MARQUEE_ITEMS = [
  "STRICTLY LIMITED STOCK",
  "NO RESTOCKS — ONCE GONE, VAULTED FOREVER",
  "DROP 001 — THE ORIGIN LIVE",
  "BLACK • WHITE — MONOCHROME EDITION",
  "BE YOUR OWN STANDARD",
  "ISLANDWIDE DELIVERY SRI LANKA",
];

const CHAPTER_CARD_BACKDROPS: Record<string, string> = {
  "the-origin": "/images/products/become-oversized-tee-black-back.jpg",
  "the-vision": "/images/products/begin-regular-tee-black-back.jpg",
  "silent-ambition": "/images/products/begin-regular-tee-white-back.jpg",
  "the-struggle": "/images/products/evolve-hoodie-black-back.jpg",
  "the-rise": "/images/products/evolve-hoodie-white-back.jpg",
  limitless: "/images/products/become-oversized-tee-white-back.jpg",
  "the-legacy": "/images/products/evolve-hoodie-black-front.jpg",
};

const CHAPTER_ACCENTS: Record<string, string> = {
  "the-origin": "#0095FF",
  "the-vision": "#38BDF8",
  "silent-ambition": "#94A3B8",
  "the-struggle": "#E11D48",
  "the-rise": "#D4AF37",
  limitless: "#0EA5E9",
  "the-legacy": "#C9B382",
};

const ORIGIN_SWATCHES = [
  { name: "White", hex: "#F5F5F5" },
  { name: "Black", hex: "#111111" },
  { name: "Navy Blue", hex: "#14243D" },
  { name: "Red", hex: "#B91C1C" },
];

const BRAND_SPECS = [
  {
    icon: Layers,
    eyebrow: "01 // FABRIC",
    title: "HEAVYWEIGHT DRAPE",
    desc: "Structured premium cotton silhouettes engineered for shape retention and all-day comfort.",
    accent: "#0095FF",
  },
  {
    icon: Sparkles,
    eyebrow: "02 // DETAIL",
    title: "PRECISION FINISH",
    desc: "Minimal front insignia paired with bold chapter typography and custom woven neck labels.",
    accent: "#C9B382",
  },
  {
    icon: ShieldCheck,
    eyebrow: "03 // SCARCITY",
    title: "STRICTLY LIMITED RUN",
    desc: "Small limited batches per chapter with zero restocks. Once a piece sells out, it is permanently vaulted.",
    accent: "#E11D48",
  },
  {
    icon: Truck,
    eyebrow: "04 // DISPATCH",
    title: "ISLANDWIDE COURIER",
    desc: "Fast tracked courier dispatch across Sri Lanka with transparent order verification.",
    accent: "#10B981",
  },
];

export function HomeClient({ products, chapters, lookbook, settings }: HomeClientProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hrs: number;
    min: number;
    sec: number;
  } | null>(null);

  useEffect(() => {
    if (!settings.dropEndDate) return;
    const update = () => {
      const diff = Math.max(0, new Date(settings.dropEndDate).getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hrs: Math.floor((diff / (1000 * 60 * 60)) % 24),
        min: Math.floor((diff / (1000 * 60)) % 60),
        sec: Math.floor((diff / 1000) % 60),
      });
    };
    const initTimer = setTimeout(update, 0);
    const interval = setInterval(update, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, [settings.dropEndDate]);

  const availableProducts = products.filter((p) => p.status === "AVAILABLE");
  const originProducts = availableProducts
    .filter((p) => !p.chapterSlug || p.chapterSlug === "the-origin")
    .slice(0, 3);
  const featuredProducts = availableProducts.slice(0, 6);

  const regularCount = availableProducts.filter(
    (p) => p.productType === "REGULAR_TSHIRT" || p.category === "T-SHIRTS"
  ).length;
  const oversizedCount = availableProducts.filter(
    (p) => p.productType === "OVERSIZED_TSHIRT" || p.category === "OVERSIZED"
  ).length;
  const hoodieCount = availableProducts.filter(
    (p) => p.productType === "HOODIE" || p.category === "HOODIES"
  ).length;

  const categories = [
    {
      title: "Regular T-Shirts",
      subtitle: "BEGIN — Tailored everyday silhouette",
      href: "/shop?type=REGULAR_TSHIRT",
      image: "/images/products/begin-regular-tee-black-front.jpg",
      count: regularCount,
      accent: "#0095FF",
      tag: "BEGIN // REGULAR",
    },
    {
      title: "Oversized T-Shirts",
      subtitle: "BECOME — Drop-shoulder heavyweight drape",
      href: "/shop?type=OVERSIZED_TSHIRT",
      image: "/images/products/become-oversized-tee-black-front.jpg",
      count: oversizedCount,
      accent: "#C9B382",
      tag: "BECOME // OVERSIZED",
    },
    {
      title: "Hoodies",
      subtitle: "EVOLVE — Structured heavyweight fleece",
      href: "/shop?type=HOODIE",
      image: "/images/products/evolve-hoodie-black-back.jpg",
      count: hoodieCount,
      accent: "#E11D48",
      tag: "EVOLVE // HOODIES",
    },
  ];

  const countdownUnits = [
    { label: "DAYS", value: timeLeft?.days ?? null, highlight: false },
    { label: "HOURS", value: timeLeft?.hrs ?? null, highlight: false },
    { label: "MINS", value: timeLeft?.min ?? null, highlight: false },
    { label: "SECS", value: timeLeft?.sec ?? null, highlight: true },
  ];

  return (
    <div className="bg-[#07090F] text-[#F5F5F5]">
      {/* SECTION 1: VIBRANT ANNOUNCEMENT BAR */}
      {settings.announcementEnabled && settings.announcementText && (
        <div className="bg-gradient-to-r from-[#0066B3] via-[#0095FF] to-[#0066B3] border-b border-white/15">
          <div className="max-w-[1380px] mx-auto px-3 sm:px-4 py-2 sm:py-2.5 text-center">
            {settings.announcementLink ? (
              <Link
                href={settings.announcementLink}
                className="font-code text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.24em] text-white hover:opacity-90 transition-opacity leading-snug block"
              >
                {settings.announcementText}
              </Link>
            ) : (
              <p className="font-code text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.24em] text-white leading-snug">
                {settings.announcementText}
              </p>
            )}
          </div>
        </div>
      )}

      {/* SECTION 2: HERO BANNER WITH MULTI-TONAL ATMOSPHERIC GLOWS & DROP TELEMETRY */}
      <section className="relative lg:min-h-[88vh] flex flex-col justify-between overflow-hidden border-b border-[#0095FF]/20 bg-[#05070D]">
        {/* Full-bleed Campaign Photography + Dual-Tone Ambient Blooms */}
        <div className="absolute inset-0">
          <img
            src={settings.heroImage || "/images/products/evolve-hoodie-black-back.jpg"}
            alt="NOVERTH Streetwear Campaign"
            className="w-full h-full object-cover object-[50%_38%] opacity-40 animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070D] via-[#070B14]/80 to-[#05070D]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-[#05070D]/55" />
          {/* Electric Blue top-left ambient bloom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full blur-[150px] opacity-30"
            style={{ background: "radial-gradient(circle, #0095FF 0%, #14243D 55%, transparent 75%)" }}
          />
          {/* Warm Champagne Gold bottom-right atmospheric bloom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 w-[480px] h-[480px] rounded-full blur-[150px] opacity-20"
            style={{ background: "radial-gradient(circle, #C9B382 0%, #14243D 50%, transparent 75%)" }}
          />
        </div>

        {/* Subtle Rising Atelier Motifs & Woven Thread Canvas */}
        <HeroAtelierCanvas />

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-20 sm:pb-14 lg:pt-28 lg:pb-16 flex-1 flex flex-col justify-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl space-y-6 sm:space-y-7"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[#0095FF]">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="font-subheading text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.32em]">
                  CHAPTER-DRIVEN STREETWEAR // LIMITED EDITION
                </span>
              </div>

              <h1 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.9]">
                <span className="block text-[42px] sm:text-7xl lg:text-[90px] text-[#F5F5F5] drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
                  BE YOUR OWN
                </span>
                <span className="relative inline-block mt-1 text-[44px] sm:text-7xl lg:text-[94px] bg-gradient-to-r from-[#FFFFFF] via-[#7DD3FC] to-[#0095FF] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(0,149,255,0.28)]">
                  STANDARD.
                  <span
                    aria-hidden="true"
                    className="block mt-2 h-[3px] w-28 sm:w-44 bg-gradient-to-r from-[#0095FF] via-[#C9B382] to-transparent"
                  />
                </span>
              </h1>
            </div>

            <div className="pl-4 sm:pl-5 border-l-2 border-[#0095FF]/80 space-y-2.5 sm:space-y-3 max-w-3xl">
              <p className="text-sm sm:text-base lg:text-[17px] text-[#E2E8F0]/90 font-light tracking-[0.01em] leading-relaxed md:whitespace-nowrap">
                <span className="text-[#F5F5F5] font-medium">Define yourself.</span> Create your own
                path. <span className="text-[#F5F5F5] font-medium">Become who you choose to be.</span>
              </p>

              <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 font-code text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.28em]">
                <span className="text-[#C9B382]">SEVEN CHAPTERS</span>
                <span className="text-[#0095FF]/70">//</span>
                <span className="text-[#BFC3C9]">ONE JOURNEY</span>
                <span className="text-[#0095FF]/70">//</span>
                <span className="text-[#F5F5F5]">YOUR LEGACY</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-3">
              <Link
                href="/shop"
                className="group relative overflow-hidden inline-flex items-center justify-between sm:justify-center gap-4 pl-6 sm:pl-7 pr-3 py-3 bg-gradient-to-r from-[#0095FF] to-[#0077CC] hover:from-[#1AA3FF] hover:to-[#0088EE] text-white font-subheading text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em] transition-all duration-300 shadow-[0_10px_35px_rgba(0,149,255,0.35)] border border-[#7DD3FC]/40"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <span className="relative z-10">EXPLORE THE COLLECTION</span>
                <span className="relative z-10 w-8 h-8 bg-black/25 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-[#05070D] transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>

              <Link
                href="/chapters"
                className="group relative inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 bg-[#0B1220]/70 backdrop-blur-xl border border-white/15 hover:border-[#C9B382]/80 text-[#F5F5F5] hover:text-[#C9B382] font-subheading text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em] transition-all duration-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9B382] group-hover:scale-125 transition-transform" />
                <span>EXPLORE 7 CHAPTERS</span>
                <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Drop Telemetry Bar */}
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
          <div className="bg-[#0B101C]/85 backdrop-blur-xl border border-white/10 p-4 sm:p-6 grid lg:grid-cols-12 gap-5 sm:gap-6 items-center shadow-2xl shadow-black/60">
            {/* Left: Drop Countdown */}
            <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 lg:border-r lg:border-white/10 lg:pr-6">
              <div className="space-y-0.5 sm:space-y-1 shrink-0">
                <span className="font-code text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#0095FF] block">
                  {settings.dropTitle || "DROP 001 — THE ORIGIN"}
                </span>
                <p className="text-xs text-[#BFC3C9]">Limited chapter window</p>
              </div>
              <div className="grid grid-cols-4 gap-2 w-full sm:w-auto sm:ml-auto">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="px-2 sm:px-3 py-2 bg-[#05070D] border border-white/10 text-center sm:min-w-[60px]"
                  >
                    <span
                      className={`font-display text-lg sm:text-2xl font-bold tabular-nums block leading-none ${
                        unit.highlight ? "text-[#0095FF]" : "text-[#F5F5F5]"
                      }`}
                    >
                      {unit.value !== null ? String(unit.value).padStart(2, "0") : "--"}
                    </span>
                    <span className="font-code text-[8px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#BFC3C9]/65 mt-1 block">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Limited Stock Scarcity Telemetry & Colorways */}
            <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-code text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-rose-400">
                    LIMITED ALLOCATION • NO RESTOCKS
                  </span>
                  <span className="font-code text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#F5F5F5] shrink-0">
                    LIMITED BATCH
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0095FF] via-[#C9B382] to-rose-500 shadow-[0_0_12px_rgba(0,149,255,0.65)]"
                    style={{ width: "78%" }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-0.5">
                  {ORIGIN_SWATCHES.map((sw) => (
                    <span
                      key={sw.name}
                      className="inline-flex items-center gap-1.5 font-code text-[9px] uppercase tracking-wider text-[#BFC3C9]"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/35"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span>{sw.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/chapters/the-origin"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0095FF]/15 border border-[#0095FF]/45 hover:bg-[#0095FF] text-[#0095FF] hover:text-white font-code text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors shrink-0 w-full sm:w-auto"
              >
                <span>CLAIM PIECE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED MARQUEE STRIP (DEEP MIDNIGHT NAVY) */}
      <div className="border-b border-[#0095FF]/20 bg-[#0B1324] py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <div key={`${text}-${idx}`} className="flex items-center gap-8 pr-8 shrink-0">
              <span className="font-code text-[11px] uppercase tracking-[0.28em] text-[#E2E8F0]/90">
                {text}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0095FF] shadow-[0_0_8px_#0095FF]" />
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: FEATURED COLLECTION — CHAPTER 01 THE ORIGIN (MIDNIGHT NAVY SURFACE) */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-gradient-to-b from-[#0A1326] via-[#0C1528] to-[#080B12] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[460px] h-[460px] rounded-full blur-[160px] opacity-20"
          style={{ background: "radial-gradient(circle, #0095FF 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-[1380px] mx-auto space-y-14">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-[#0095FF]/15 border border-[#0095FF]/40 text-[#0095FF]">
                  <ChapterSymbol symbolKey="origin" className="w-6 h-6" />
                </div>
                <span className="font-code text-xs uppercase tracking-[0.26em] text-[#0095FF]">
                  FEATURED COLLECTION // DROP 001
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[0.02em] text-[#F5F5F5]">
                CHAPTER 01 — THE ORIGIN
              </h2>
              <p className="font-subheading text-sm uppercase tracking-[0.22em] text-[#C9B382]">
                Everything Begins Somewhere.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm text-[#BFC3C9] leading-relaxed">
                The beginning of something greater. THE ORIGIN represents the courage to start, the
                freedom to redefine yourself, and the first step towards becoming who you are meant
                to be.
              </p>
              <Link
                href="/chapters/the-origin"
                className="inline-flex items-center gap-2.5 font-subheading text-xs font-semibold uppercase tracking-[0.22em] text-[#0095FF] border-b border-[#0095FF] pb-1.5 hover:text-[#F5F5F5] hover:border-[#F5F5F5] transition-colors"
              >
                <span>EXPLORE THE ORIGIN</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {originProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {originProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          ) : (
            <div className="p-10 bg-[#0B101C] border border-white/10 text-center">
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#BFC3C9]">
                Chapter 01 pieces are being prepared. Publish verified products in the Admin Dashboard.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: SHOP BY CATEGORY (SLATE-OBSIDIAN SURFACE) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-[#0E1118]">
        <div className="max-w-[1380px] mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#C9B382]">
                SILHOUETTES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5] mt-2">
                SHOP BY CATEGORY
              </h2>
            </div>
            <Link
              href="/shop"
              className="font-code text-xs uppercase tracking-[0.2em] text-[#0095FF] hover:text-[#F5F5F5] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>VIEW ALL PRODUCTS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group relative aspect-[4/5] overflow-hidden bg-[#07090F] border border-white/10 hover:border-white/35 transition-all duration-300 hover:-translate-y-1 block"
              >
                {/* Colored top hairline accent */}
                <span
                  className="absolute top-0 inset-x-0 h-[2px] z-20 opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: cat.accent }}
                />
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-75 group-hover:scale-[1.05] group-hover:opacity-90 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/35 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2.5 py-1 bg-[#05070D]/80 backdrop-blur-md border font-code text-[9px] uppercase tracking-[0.22em]"
                    style={{ borderColor: `${cat.accent}66`, color: cat.accent }}
                  >
                    {cat.tag}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]">
                      {cat.count > 0 ? `${cat.count} AVAILABLE` : "UPCOMING CATEGORY"}
                    </p>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#F5F5F5] mt-1">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#BFC3C9]/80 mt-1">{cat.subtitle}</p>
                  </div>
                  <span className="w-10 h-10 border border-white/30 group-hover:bg-[#0095FF] group-hover:border-[#0095FF] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: THE SEVEN CHAPTERS (INDIVIDUAL CHAPTER SIGNATURE ACCENT COLORS) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-[#07090F]">
        <div className="max-w-[1380px] mx-auto space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#0095FF]">
                THE NOVERTH ARCHIVE
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5]">
                THE SEVEN CHAPTERS
              </h2>
              <p className="text-sm text-[#BFC3C9] leading-relaxed">
                Seven Chapters. One Journey. Your Legacy. Each permanent collection carries its own
                color identity, symbolism, and stage of personal evolution.
              </p>
            </div>
            <Link
              href="/chapters"
              className="inline-flex items-center gap-2 font-subheading text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5] bg-[#0B1220] border border-[#0095FF]/40 hover:bg-[#0095FF] hover:border-[#0095FF] px-6 py-3.5 transition-colors self-start lg:self-auto"
            >
              <span>EXPLORE ALL CHAPTERS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {chapters.map((chapter) => {
              const released = chapter.status === "AVAILABLE";
              const backdrop = chapter.coverImage || CHAPTER_CARD_BACKDROPS[chapter.slug];
              const accent = CHAPTER_ACCENTS[chapter.slug] || "#0095FF";
              return (
                <Link
                  key={chapter.slug}
                  href={`/chapters/${chapter.slug}`}
                  className="group relative overflow-hidden p-6 bg-[#0C101A] border border-white/[0.09] hover:border-white/30 transition-all duration-300 flex flex-col justify-between min-h-[285px] hover:-translate-y-1"
                >
                  {/* Signature Chapter Top Accent Bar */}
                  <span
                    className="absolute top-0 inset-x-0 h-[3px] z-20"
                    style={{ backgroundColor: accent }}
                  />

                  {backdrop && (
                    <div className="absolute inset-0 pointer-events-none">
                      <img
                        src={backdrop}
                        alt={chapter.name}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-15 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07090F] via-[#0B0F1A]/85 to-[#0B0F1A]/55" />
                    </div>
                  )}

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center justify-between">
                      <span
                        className="font-code text-xs font-semibold uppercase tracking-[0.24em]"
                        style={{ color: accent }}
                      >
                        CHAPTER {chapter.number}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 font-code text-[10px] uppercase tracking-[0.18em] border ${
                          released
                            ? "bg-[#0095FF] text-white border-[#0095FF] font-semibold"
                            : "bg-[#05070D]/85 text-[#BFC3C9]/80 border-white/15"
                        }`}
                      >
                        {released ? "LIVE NOW" : "COMING SOON"}
                      </span>
                    </div>

                    <div
                      className="w-12 h-12 flex items-center justify-center border bg-[#05070D]/70 backdrop-blur-sm transition-colors"
                      style={{ borderColor: `${accent}44`, color: accent }}
                    >
                      <ChapterSymbol symbolKey={chapter.symbolKey} className="w-7 h-7" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold uppercase tracking-[0.06em] text-[#F5F5F5]">
                        {chapter.name}
                      </h3>
                      <p className="text-xs text-[#BFC3C9]/85 leading-relaxed">
                        {chapter.meaning}
                      </p>
                    </div>

                    {/* Chapter Color Swatches */}
                    <div className="flex items-center gap-1.5 pt-1">
                      {chapter.colorPalette.map((sw) => (
                        <span
                          key={sw.name}
                          title={sw.name}
                          className="w-3.5 h-3.5 rounded-full border border-white/30"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between font-code text-[10px] uppercase tracking-[0.2em] text-[#BFC3C9] group-hover:text-[#F5F5F5]">
                    <span>{released ? "SHOP CHAPTER" : "READ STORY"}</span>
                    {released ? (
                      <ArrowUpRight className="w-3.5 h-3.5" style={{ color: accent }} />
                    ) : (
                      <Lock className="w-3.5 h-3.5 opacity-60" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: TECHNICAL CRAFTSMANSHIP SPECS (MIDNIGHT-GRAPHITE SURFACE) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-[#0B101C]">
        <div className="max-w-[1380px] mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="font-code text-[11px] uppercase tracking-[0.28em] text-[#0095FF]">
              ENGINEERED STANDARD
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5]">
              BUILT BEYOND ORDINARY
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_SPECS.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.title}
                  className="p-6 bg-[#070A12] border border-white/[0.08] hover:border-white/25 transition-colors space-y-4"
                >
                  <div
                    className="w-11 h-11 flex items-center justify-center border"
                    style={{
                      backgroundColor: `${spec.accent}18`,
                      borderColor: `${spec.accent}45`,
                      color: spec.accent,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p
                      className="font-code text-[10px] uppercase tracking-[0.24em]"
                      style={{ color: spec.accent }}
                    >
                      {spec.eyebrow}
                    </p>
                    <h3 className="font-display text-lg font-bold uppercase tracking-[0.05em] text-[#F5F5F5]">
                      {spec.title}
                    </h3>
                    <p className="text-xs text-[#BFC3C9]/80 leading-relaxed">{spec.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: FEATURED PRODUCTS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-[#0E1118]">
        <div className="max-w-[1380px] mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#0095FF]">
                VERIFIED RELEASES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5] mt-2">
                FEATURED PIECES
              </h2>
            </div>
            <Link
              href="/shop"
              className="font-code text-xs uppercase tracking-[0.2em] text-[#0095FF] hover:text-[#F5F5F5] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>SHOP FULL CATALOG</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: BRAND PHILOSOPHY (EDITORIAL + CHAMPAGNE GOLD & BLUE GLOW) */}
      <section className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] overflow-hidden bg-[#06080E]">
        <div className="absolute inset-0">
          <img
            src="/images/editorial/hero-story.jpg"
            alt="NOVERTH Brand Philosophy"
            loading="lazy"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06080E] via-[#0A1324]/70 to-[#06080E]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-64 rounded-full blur-[140px] opacity-25"
            style={{ background: "radial-gradient(circle, #C9B382 0%, #0095FF 55%, transparent 80%)" }}
          />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="relative z-10 max-w-4xl mx-auto text-center space-y-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9B382]/10 backdrop-blur-md border border-[#C9B382]/40 font-code text-[10px] uppercase tracking-[0.3em] text-[#C9B382]">
            BRAND PHILOSOPHY
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[0.02em] text-[#F5F5F5]">
            MORE THAN CLOTHING.
          </h2>
          <p className="text-lg sm:text-2xl text-[#E2E8F0]/90 leading-relaxed font-light max-w-2xl mx-auto">
            Every piece carries a meaning. Every chapter tells a story. Every journey leaves a mark.
          </p>
          <div className="pt-2">
            <Link
              href="/our-story"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#C9B382] hover:bg-[#D8C59B] text-[#05070D] font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-300"
            >
              <span>OUR STORY</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* SECTION 9: LOOKBOOK */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#080B12]">
        <div className="max-w-[1380px] mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#0095FF]">
                EDITORIAL ARCHIVE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5] mt-2">
                LOOKBOOK
              </h2>
            </div>
            <Link
              href="/lookbook"
              className="font-code text-xs uppercase tracking-[0.2em] text-[#0095FF] hover:text-[#F5F5F5] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>VIEW FULL LOOKBOOK</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {lookbook.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href="/lookbook"
                className="group relative aspect-[3/4] overflow-hidden bg-[#0E1118] border border-white/10 hover:border-[#0095FF]/60 transition-all duration-300 hover:-translate-y-1 block"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-[1.05] group-hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/95 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-code text-[10px] uppercase tracking-[0.2em] text-[#0095FF]">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
