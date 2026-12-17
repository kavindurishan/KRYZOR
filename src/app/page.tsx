import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, CreditCard, Sparkles, Star } from "lucide-react";
import { getAllProducts, getStoreSettings } from "@/lib/db";
import { ProductCard } from "@/components/ProductCard";
import { DropCountdown } from "@/components/DropCountdown";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getAllProducts();
  const settings = await getStoreSettings();
  const newArrivals = products.slice(0, 6);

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
      image: "/images/products/oversized-tee-black-front.jpg",
      href: "/shop?shade=BLACK",
    },
    {
      num: "02",
      title: "WHITE TEES",
      subtitle: "Crisp glacier cuts & cyber accents",
      image: "/images/products/hoodie-white-front.jpg",
      href: "/shop?shade=WHITE",
    },
    {
      num: "03",
      title: "NAVY & TECH",
      subtitle: "Engineered athletic performance knit",
      image: "/images/products/perf-tee-navy-front.jpg",
      href: "/shop?shade=NAVY",
    },
  ];

  const ritualSteps = [
    {
      num: "01",
      title: "PICK YOUR PIECE",
      desc: "Select your tee or hoodie, choose your exact size and color, and add to bag.",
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
      desc: "Attach your transfer receipt screenshot. Your order enters Verification Pending.",
      icon: ShieldCheck,
    },
    {
      num: "04",
      title: "CONFIRM & DISPATCH",
      desc: "Once our admin verifies the slip in our bank app, your order is confirmed & shipped.",
      icon: Truck,
    },
  ];

  const reviews = [
    {
      name: "KAVINDU P.",
      location: "Colombo 07",
      title: "HEAVYWEIGHT QUALITY IS UNREAL",
      text: "The 240 GSM oversized tee fits like an international luxury drop. The back print is razor sharp.",
    },
    {
      name: "SHENAL R.",
      location: "Kandy",
      title: "SUPER EASY BANK SLIP CHECKOUT",
      text: "Uploaded my Commercial Bank slip right on the site and got confirmed within 20 minutes. Cleanest local brand.",
    },
    {
      name: "DILSHAN M.",
      location: "Galle",
      title: "APEX HOODIE IS A STATEMENT",
      text: "420 GSM fleece feels structured and warm without losing shape. Worth every rupee.",
    },
    {
      name: "THARUSHI S.",
      location: "Negombo",
      title: "PERFORMANCE TEE FITS PERFECT",
      text: "Bought the Navy Spine Performance Tee for gym and daily wear. Breathable and looks insane.",
    },
  ];

  return (
    <div className="bg-[#050507] text-white">
      {/* 1. HERO SECTION (VELMORA-STYLE GIANT WHITE WORDMARK BEHIND MODELS) */}
      <section className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden border-b border-white/10 pt-8 pb-12">
        {/* Giant Crisp White KRYZOR Typography Behind Models */}
        <div className="absolute inset-x-0 top-10 sm:top-6 flex justify-center pointer-events-none select-none overflow-hidden z-0">
          <span className="font-[family-name:var(--font-bebas)] text-[26vw] sm:text-[22vw] leading-[0.82] tracking-[0.02em] text-white whitespace-nowrap">
            KRYZOR
          </span>
        </div>

        {/* Subtle Dark Vignette & Cyber Blue/Red Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#0095ff]/20 rounded-full blur-[150px] pointer-events-none z-0" />

        {/* Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 grid lg:grid-cols-12 gap-8 items-end pt-20 sm:pt-28">
          {/* Bottom-Left Editorial Copy & CTA */}
          <div className="lg:col-span-5 space-y-5 order-2 lg:order-1 pb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/80 border border-white/20 text-[10px] font-mono tracking-[0.25em] uppercase text-white">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              DROP 01 // COLOMBO STUDIO
            </div>

            <h1 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl leading-[0.9] tracking-wide">
              YOUR EVERYDAY. <span className="text-red-600">REWRITTEN.</span>
            </h1>

            <p className="text-sm text-zinc-300 max-w-md leading-relaxed">
              Heavyweight oversized tees, 420 GSM structured hoodies, and performance cuts.
              Be your own standard.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 px-7 py-4 bg-red-600 hover:bg-white text-white hover:text-black font-mono text-xs font-bold uppercase tracking-[0.2em] transition-colors"
              >
                <span>EXPLORE THE COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-2 px-6 py-4 bg-black/70 border border-white/25 text-white font-mono text-xs uppercase tracking-[0.2em] hover:border-[#0095ff] transition-colors"
              >
                TRACK ORDER
              </Link>
            </div>
          </div>

          {/* Center/Right Overlapping Streetwear Models in front of Giant KRYZOR */}
          <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-2 gap-3 sm:gap-5 items-end">
            <div className="relative aspect-[3/4] overflow-hidden border border-white/20 bg-black shadow-2xl">
              <img
                src="/images/products/oversized-tee-black-back.jpg"
                alt="KRYZOR Oversized Tee"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/85 border border-white/15 text-[10px] font-mono tracking-widest">
                01 // OVERSIZED
              </div>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden border border-red-600/60 bg-black shadow-2xl lg:-translate-y-6">
              <img
                src="/images/products/hoodie-black-front.jpg"
                alt="KRYZOR Apex Hoodie"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-red-600 text-white text-[10px] font-mono font-bold tracking-widest">
                02 // APEX FLEECE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ICONIC CRIMSON MARQUEE TICKER (MATCHING VIDEO) */}
      <div className="bg-red-600 text-white py-3 overflow-hidden border-b border-black">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-[0.18em] text-white">
                {item}
              </span>
              <span className="w-2 h-2 bg-black rotate-45" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. DROP COUNTDOWN */}
      <DropCountdown targetDate={settings.dropEndDate} title={settings.dropTitle} />

      {/* 4. BRAND MANIFESTO */}
      <section id="manifesto" className="py-20 sm:py-28 border-b border-white/10 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-[11px] font-mono tracking-[0.3em] text-red-500 uppercase">
            // 002 // MANIFESTO
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl lg:text-8xl leading-[0.94] tracking-wide mt-4">
            WE DON&apos;T MAKE CLOTHES FOR THE CROWD.{" "}
            <span className="text-zinc-500">WE MAKE MARKS FOR THOSE WHO</span>{" "}
            <span className="text-red-600">WALK WHERE THE LIGHT GIVES UP.</span>
          </h2>
        </div>
      </section>

      {/* 5. NEW ARRIVALS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-mono tracking-[0.25em] text-red-500 uppercase">
              // 003 // THE ARCHIVE
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
              NEW ARRIVALS
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-white text-white hover:text-black text-xs font-mono font-bold uppercase tracking-[0.2em] transition-colors"
          >
            <span>VIEW THE COLLECTION</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* 6. FIND YOUR SHADE */}
      <section className="py-20 border-t border-white/10 bg-[#08080c] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono tracking-[0.25em] text-red-500 uppercase">
                // 004 // COLLECTIONS
              </span>
              <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
                FIND YOUR SHADE.
              </h2>
            </div>
            <Link
              href="/shop"
              className="px-5 py-2 bg-red-600 text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
            >
              SHOP
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shades.map((s) => (
              <Link
                key={s.num}
                href={s.href}
                className="group relative aspect-[4/5] overflow-hidden border border-white/15 hover:border-red-600 transition-colors bg-black"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute top-4 left-4 font-[family-name:var(--font-bebas)] text-4xl text-white/80">
                  {s.num}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-16 h-16 rounded-full bg-red-600 text-white font-mono text-[10px] font-bold tracking-[0.2em] flex items-center justify-center">
                    VIEW
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-[family-name:var(--font-bebas)] text-4xl tracking-wider text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-300 mt-1">{s.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BRAND STORY SPLIT ("A LITTLE DARKNESS. A LOT OF CHARACTER.") */}
      <section className="py-20 border-t border-white/10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 aspect-[4/5] overflow-hidden border border-white/15 bg-black">
            <img
              src="/images/products/perf-tee-black-back.jpg"
              alt="KRYZOR Spine Detail"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] font-mono tracking-[0.25em] text-red-500 uppercase">
              // 005 // ABOUT THE BRAND
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl leading-[0.92] tracking-wide">
              A LITTLE DARKNESS.{" "}
              <span className="text-zinc-400">A LOT OF CHARACTER.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              Every KRYZOR garment is built for longevity — heavyweight 240 GSM combed cotton tees,
              420 GSM structured hoodies, and moisture-wicking athletic cuts designed in Sri Lanka.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="font-[family-name:var(--font-bebas)] text-4xl text-white">420 GSM</div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  HEAVY FLEECE
                </div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-bebas)] text-4xl text-red-500">01</div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  LIMITED DROP
                </div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-bebas)] text-4xl text-white">S–2XL</div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  FULL SIZING
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. THE RITUAL (HOW MANUAL PAYMENT & DISPATCH WORKS) */}
      <section className="py-20 border-t border-white/10 bg-[#08080c] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] font-mono tracking-[0.25em] text-red-500 uppercase">
              // 006 // STORE STANDARDS
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
              THE RITUAL.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ritualSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="p-6 bg-[#0d0d13] border border-white/10 hover:border-red-600/60 transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-bebas)] text-5xl text-zinc-600">
                      {step.num}
                    </span>
                    <Icon className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. WHAT PEOPLE ARE SAYING */}
      <section className="py-20 border-t border-white/10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-mono tracking-[0.25em] text-red-500 uppercase">
            // 007 // VOICES
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
            WHAT PEOPLE ARE SAYING
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((rev, idx) => (
            <div key={idx} className="p-6 bg-[#0b0b10] border border-white/10 space-y-4">
              <div className="flex items-center gap-1 text-red-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                {rev.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
              <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-zinc-500">
                {rev.name} — {rev.location}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. WORN YOUR WAY (ASYMMETRIC BENTO LOOKBOOK LIKE VIDEO) */}
      <section className="py-20 border-t border-white/10 bg-[#08080c] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono tracking-[0.25em] text-red-500 uppercase">
                // 008 // LOOKBOOK
              </span>
              <h2 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl tracking-wide mt-1">
                WORN YOUR WAY.
              </h2>
            </div>
            <Link
              href="/shop"
              className="px-6 py-3 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-red-600 hover:text-white transition-colors"
            >
              SHOP THE LOOK
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 aspect-[4/5] overflow-hidden border border-white/15 bg-black">
              <img
                src="/images/products/oversized-tee-black-front.jpg"
                alt="KRYZOR Oversized Front"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="md:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] overflow-hidden border border-white/15 bg-black">
                <img
                  src="/images/products/hoodie-black-back.jpg"
                  alt="KRYZOR Hoodie Back"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden border border-white/15 bg-black">
                <img
                  src="/images/products/hoodie-white-back.jpg"
                  alt="KRYZOR White Hoodie Back"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden border border-white/15 bg-black">
                <img
                  src="/images/products/perf-tee-navy-back.jpg"
                  alt="KRYZOR Navy Performance Tee"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden border border-white/15 bg-black">
                <img
                  src="/images/products/perf-tee-white-front.jpg"
                  alt="KRYZOR White Performance Tee"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
