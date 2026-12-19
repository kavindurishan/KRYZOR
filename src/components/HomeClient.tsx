"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  CreditCard,
  Sparkles,
  Star,
  Layers,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import type { Product, StoreSettings } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { DropCountdown } from "@/components/DropCountdown";

interface HomeClientProps {
  products: Product[];
  settings: StoreSettings;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export function HomeClient({ products, settings }: HomeClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const categories = ["ALL", "OVERSIZED", "HOODIES", "T-SHIRTS"];

  const filteredArrivals = useMemo(() => {
    const list =
      activeCategory === "ALL"
        ? products
        : products.filter((p) => p.category === activeCategory);
    return list.slice(0, 6);
  }, [products, activeCategory]);

  const marqueeItems = [
    "BE YOUR OWN STANDARD",
    "OVERSIZED FITS",
    "ORIGINAL GRAPHICS",
    "420 GSM HEAVY FLEECE",
    "LIMITED DROPS",
    "ISLANDWIDE DELIVERY",
  ];

  const shades = [
    {
      num: "01",
      title: "BLACK TEES",
      subtitle: "Deep obsidian tones & statement prints",
      tag: "240 GSM COMBED",
      image: "/images/products/oversized-tee-black-front.jpg",
      href: "/shop?shade=BLACK",
    },
    {
      num: "02",
      title: "WHITE & ICE",
      subtitle: "Crisp glacier cuts & cyber accents",
      tag: "420 GSM FLEECE",
      image: "/images/products/hoodie-white-front.jpg",
      href: "/shop?shade=WHITE",
    },
    {
      num: "03",
      title: "NAVY & TECH",
      subtitle: "Engineered athletic performance knit",
      tag: "BREATHABLE KNIT",
      image: "/images/products/perf-tee-navy-front.jpg",
      href: "/shop?shade=NAVY",
    },
  ];

  const ritualSteps = [
    {
      num: "01",
      title: "PICK YOUR PIECE",
      desc: "Select your tee or hoodie, lock in your exact size and shade, and add to bag.",
      icon: Sparkles,
    },
    {
      num: "02",
      title: "BANK TRANSFER",
      desc: "Transfer the exact order total to our verified Sri Lankan bank account at checkout.",
      icon: CreditCard,
    },
    {
      num: "03",
      title: "UPLOAD SLIP",
      desc: "Attach your transfer receipt screenshot. Your order enters rapid verification.",
      icon: ShieldCheck,
    },
    {
      num: "04",
      title: "CONFIRM & DISPATCH",
      desc: "Once verified in our bank app, your drop is packed and dispatched islandwide.",
      icon: Truck,
    },
  ];

  const reviews = [
    {
      name: "KAVINDU P.",
      location: "Colombo 07",
      item: "Oversized Tee",
      title: "HEAVYWEIGHT QUALITY IS UNREAL",
      text: "The 240 GSM oversized tee fits like an international luxury drop. The back print is razor sharp.",
    },
    {
      name: "SHENAL R.",
      location: "Kandy",
      item: "Bank Checkout",
      title: "SUPER EASY BANK SLIP CHECKOUT",
      text: "Uploaded my Commercial Bank slip right on the site and got confirmed within 20 minutes. Cleanest local brand.",
    },
    {
      name: "DILSHAN M.",
      location: "Galle",
      item: "Apex Hoodie",
      title: "APEX HOODIE IS A STATEMENT",
      text: "420 GSM fleece feels structured and warm without losing shape. Worth every rupee.",
    },
    {
      name: "THARUSHI S.",
      location: "Negombo",
      item: "Performance Tee",
      title: "PERFORMANCE TEE FITS PERFECT",
      text: "Bought the Navy Spine Performance Tee for gym and daily wear. Breathable and looks insane.",
    },
  ];

  const lookbookItems = [
    {
      src: "/images/products/oversized-tee-black-front.jpg",
      alt: "KRYZOR Oversized Front",
      label: "OBSIDIAN OVERSIZED",
      sub: "240 GSM // DROP 01",
      href: "/shop?category=OVERSIZED",
      featured: true,
    },
    {
      src: "/images/products/hoodie-black-back.jpg",
      alt: "KRYZOR Hoodie Back",
      label: "APEX BLACK HOODIE",
      sub: "420 GSM FLEECE",
      href: "/shop?category=HOODIES",
    },
    {
      src: "/images/products/hoodie-white-back.jpg",
      alt: "KRYZOR White Hoodie Back",
      label: "GLACIER HOODIE",
      sub: "420 GSM FLEECE",
      href: "/shop?category=HOODIES",
    },
    {
      src: "/images/products/perf-tee-navy-back.jpg",
      alt: "KRYZOR Navy Performance Tee",
      label: "NAVY SPINE TECH",
      sub: "ATHLETIC KNIT",
      href: "/shop?category=T-SHIRTS",
    },
    {
      src: "/images/products/perf-tee-white-front.jpg",
      alt: "KRYZOR White Performance Tee",
      label: "ICE PERFORMANCE",
      sub: "ATHLETIC KNIT",
      href: "/shop?category=T-SHIRTS",
    },
  ];

  return (
    <div className="bg-[#050507] text-white">
      {/* 1. MODERN EDITORIAL HERO */}
      <section className="relative min-h-[100vh] flex flex-col justify-between overflow-hidden border-b border-white/10 pt-24 sm:pt-28 pb-14">
        {/* Architectural Grid & Ambient Glows */}
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50 z-0" />
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-red-600/15 rounded-full blur-[160px] z-0" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 w-[520px] h-[360px] bg-[#0095ff]/15 rounded-full blur-[150px] z-0" />

        {/* Giant Gradient KRYZOR Wordmark Behind Models */}
        <div className="absolute inset-x-0 top-24 sm:top-20 flex justify-center pointer-events-none select-none overflow-hidden z-0">
          <motion.span
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-bebas)] text-[26vw] sm:text-[22vw] leading-[0.82] tracking-[0.02em] bg-gradient-to-b from-white via-white/85 to-white/10 bg-clip-text text-transparent whitespace-nowrap"
          >
            KRYZOR
          </motion.span>
        </div>

        {/* Vignette for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-transparent z-10 pointer-events-none" />

        {/* Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 grid lg:grid-cols-12 gap-10 items-end pt-20 sm:pt-28">
          {/* Left Editorial Copy & CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="lg:col-span-5 space-y-6 order-2 lg:order-1 pb-2"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/15 text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
              </span>
              <span>DROP 01 // COLOMBO STUDIO</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl xl:text-8xl leading-[0.88] tracking-wide"
            >
              YOUR EVERYDAY.{" "}
              <span className="bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
                REWRITTEN.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-sm sm:text-base text-zinc-300 max-w-md leading-relaxed"
            >
              Heavyweight 240 GSM oversized tees, 420 GSM structured hoodies, and engineered
              performance cuts. Crafted in limited runs across Sri Lanka.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-red-600 hover:bg-white text-white hover:text-black font-mono text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg shadow-red-600/25 hover:shadow-white/20"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/20 text-white font-mono text-xs uppercase tracking-[0.2em] hover:border-white/50 hover:bg-white/10 transition-all duration-300"
              >
                TRACK ORDER
              </Link>
            </motion.div>

            {/* Quick Brand Specs Strip */}
            <motion.div
              variants={fadeUp}
              className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 text-[11px] font-mono text-zinc-400"
            >
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-red-500" />
                <span>420 GSM FLEECE</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#0095ff]" />
                <span>ISLANDWIDE DELIVERY</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Overlapping Editorial Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-2 gap-4 sm:gap-5 items-end"
          >
            <Link
              href="/shop?category=OVERSIZED"
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 hover:border-white/40 bg-black shadow-2xl transition-all duration-500"
            >
              <img
                src="/images/products/oversized-tee-black-back.jpg"
                alt="KRYZOR Oversized Tee"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[9px] font-mono tracking-widest text-zinc-200">
                240 GSM
              </div>
              <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between">
                <div>
                  <span className="block text-[9px] font-mono tracking-[0.22em] text-zinc-400">
                    01 // FIT
                  </span>
                  <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-wider text-white">
                    OVERSIZED
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              href="/shop?category=HOODIES"
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-red-500/40 hover:border-red-500 bg-black shadow-2xl shadow-red-600/10 lg:-translate-y-8 transition-all duration-500"
            >
              <img
                src="/images/products/hoodie-black-front.jpg"
                alt="KRYZOR Apex Hoodie"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-red-600 text-white text-[9px] font-mono font-bold tracking-widest shadow-lg shadow-red-600/30">
                420 GSM
              </div>
              <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between">
                <div>
                  <span className="block text-[9px] font-mono tracking-[0.22em] text-red-400">
                    02 // HEAVYWEIGHT
                  </span>
                  <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-wider text-white">
                    APEX FLEECE
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. SLEEK CRIMSON MARQUEE TICKER */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white py-3.5 overflow-hidden border-b border-white/10">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-[0.2em] text-white">
                {item}
              </span>
              <span className="w-1.5 h-1.5 bg-white/80 rotate-45" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. DROP COUNTDOWN */}
      <DropCountdown targetDate={settings.dropEndDate} title={settings.dropTitle} />

      {/* 4. BRAND MANIFESTO */}
      <section
        id="manifesto"
        className="relative py-24 sm:py-32 border-b border-white/10 px-4 overflow-hidden"
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-red-600/10 rounded-full blur-[140px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="relative z-10 max-w-6xl mx-auto text-center"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono tracking-[0.3em] text-zinc-400 uppercase"
          >
            <MapPin className="w-3 h-3 text-red-500" />
            <span>002 // MANIFESTO // 6.9271° N, 79.8612° E</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl lg:text-8xl leading-[0.94] tracking-wide mt-6"
          >
            WE DON&apos;T MAKE CLOTHES FOR THE CROWD.{" "}
            <span className="text-zinc-500">WE MAKE MARKS FOR THOSE WHO</span>{" "}
            <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">
              WALK WHERE THE LIGHT GIVES UP.
            </span>
          </motion.h2>
        </motion.div>
      </section>

      {/* 5. NEW ARRIVALS WITH INTERACTIVE CATEGORY TABS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] font-mono tracking-[0.28em] text-red-500 uppercase">
              {"// 003 // THE ARCHIVE"}
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
              NEW ARRIVALS
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            {/* Interactive Filter Pills */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] transition-all cursor-pointer ${
                    activeCategory === cat
                      ? "bg-white text-black font-bold shadow-sm"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-white text-white hover:text-black text-[11px] font-mono font-bold uppercase tracking-[0.2em] transition-all"
            >
              <span>VIEW ALL</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>
      </section>

      {/* 6. FIND YOUR SHADE */}
      <section className="py-24 border-t border-white/10 bg-[#08080c] px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-noise opacity-35" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[11px] font-mono tracking-[0.28em] text-red-500 uppercase">
                {"// 004 // COLLECTIONS"}
              </span>
              <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
                FIND YOUR SHADE.
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all self-start sm:self-auto"
            >
              <span>SHOP ALL SHADES</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shades.map((s) => (
              <Link
                key={s.num}
                href={s.href}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/60 transition-all duration-500 bg-black shadow-xl"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-bebas)] text-4xl text-white/85">
                    {s.num}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[9px] font-mono tracking-[0.2em] text-zinc-200">
                    {s.tag}
                  </span>
                </div>

                <div className="absolute bottom-5 inset-x-5 p-4 rounded-xl bg-black/55 backdrop-blur-md border border-white/10 group-hover:border-white/25 transition-colors flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-[family-name:var(--font-bebas)] text-3xl sm:text-4xl tracking-wider text-white leading-none">
                      {s.title}
                    </h3>
                    <p className="text-[11px] font-mono text-zinc-300 mt-1.5">{s.subtitle}</p>
                  </div>
                  <span className="shrink-0 w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BRAND STORY SPLIT ("A LITTLE DARKNESS. A LOT OF CHARACTER.") */}
      <section className="py-24 border-t border-white/10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl">
              <img
                src="/images/products/perf-tee-black-back.jpg"
                alt="KRYZOR Spine Detail"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>

            {/* Floating Spec Badge */}
            <div className="absolute -bottom-5 -right-3 sm:right-6 p-4 rounded-xl bg-[#0d0d14]/95 backdrop-blur-xl border border-white/15 shadow-2xl">
              <div className="text-[10px] font-mono tracking-[0.25em] text-red-400 uppercase">
                FABRIC ENGINE
              </div>
              <div className="font-[family-name:var(--font-bebas)] text-3xl tracking-wider text-white mt-0.5">
                240 – 420 GSM
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-7 pt-4 lg:pt-0">
            <span className="text-[11px] font-mono tracking-[0.28em] text-red-500 uppercase">
              {"// 005 // ABOUT THE BRAND"}
            </span>

            <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl leading-[0.92] tracking-wide">
              A LITTLE DARKNESS.{" "}
              <span className="text-zinc-400">A LOT OF CHARACTER.</span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              Every KRYZOR garment is engineered for longevity — heavyweight 240 GSM combed
              cotton tees, 420 GSM structured hoodies, and moisture-wicking athletic cuts
              designed in Sri Lanka for those who refuse average.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <div className="font-[family-name:var(--font-bebas)] text-4xl text-white">
                  420 GSM
                </div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mt-1">
                  HEAVY FLEECE
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <div className="font-[family-name:var(--font-bebas)] text-4xl text-red-500">
                  DROP 01
                </div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mt-1">
                  LIMITED RUN
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <div className="font-[family-name:var(--font-bebas)] text-4xl text-white">
                  S–2XL
                </div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mt-1">
                  FULL SIZING
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. THE RITUAL (HOW MANUAL PAYMENT & DISPATCH WORKS) */}
      <section className="py-24 border-t border-white/10 bg-[#08080c] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[11px] font-mono tracking-[0.28em] text-red-500 uppercase">
                {"// 006 // STORE STANDARDS"}
              </span>
              <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
                THE RITUAL.
              </h2>
            </div>
            <p className="text-xs font-mono text-zinc-400 max-w-sm">
              Transparent Sri Lankan bank transfer checkout with fast manual verification and
              real-time order tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ritualSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-red-500/50 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between gap-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-bebas)] text-5xl text-zinc-700 group-hover:text-white/80 transition-colors">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 group-hover:bg-red-600 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. WHAT PEOPLE ARE SAYING */}
      <section className="py-24 border-t border-white/10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[11px] font-mono tracking-[0.28em] text-red-500 uppercase">
              {"// 007 // VOICES"}
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
              WHAT PEOPLE ARE SAYING
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-300 self-start sm:self-auto">
            <div className="flex items-center gap-0.5 text-red-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="font-bold text-white">4.9 / 5.0</span>
            <span className="text-zinc-500">VERIFIED DROPS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-red-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {rev.item}
                  </span>
                </div>

                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  {rev.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>
                  {rev.name} — {rev.location}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. WORN YOUR WAY (INTERACTIVE ASYMMETRIC LOOKBOOK BENTO) */}
      <section className="py-24 border-t border-white/10 bg-[#08080c] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[11px] font-mono tracking-[0.28em] text-red-500 uppercase">
                {"// 008 // LOOKBOOK"}
              </span>
              <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
                WORN YOUR WAY.
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-red-600 hover:text-white transition-all self-start sm:self-auto"
            >
              <span>SHOP THE LOOK</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Large Left Feature Tile */}
            <Link
              href={lookbookItems[0].href}
              className="group md:col-span-6 relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 bg-black transition-colors"
            >
              <img
                src={lookbookItems[0].src}
                alt={lookbookItems[0].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-5 inset-x-5 flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-[0.22em] text-red-400">
                    {lookbookItems[0].sub}
                  </span>
                  <div className="font-[family-name:var(--font-bebas)] text-3xl sm:text-4xl tracking-wider text-white">
                    {lookbookItems[0].label}
                  </div>
                </div>
                <span className="px-3.5 py-2 rounded-full bg-white/95 text-black text-[10px] font-mono font-bold uppercase tracking-widest opacity-90 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  SHOP FIT
                </span>
              </div>
            </Link>

            {/* Right 2x2 Grid */}
            <div className="md:col-span-6 grid grid-cols-2 gap-4">
              {lookbookItems.slice(1).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 bg-black transition-colors"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <div className="absolute bottom-3.5 inset-x-3.5 flex items-end justify-between gap-2">
                    <div>
                      <span className="block text-[9px] font-mono tracking-[0.2em] text-zinc-400">
                        {item.sub}
                      </span>
                      <span className="font-[family-name:var(--font-bebas)] text-xl sm:text-2xl tracking-wider text-white leading-none">
                        {item.label}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-red-600 transition-colors shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
