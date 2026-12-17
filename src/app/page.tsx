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
    "420 GSM HEAVY FLEECE",
    "PERFORMANCE KNIT",
    "LIMITED DROPS",
    "ISLANDWIDE DELIVERY",
    "MANUAL SLIP VERIFICATION",
  ];

  const shades = [
    {
      num: "01",
      title: "OBSIDIAN BLACK",
      subtitle: "Deep stealth tones & contrast prints",
      image: "/images/products/oversized-tee-black-front.jpg",
      href: "/shop?shade=BLACK",
    },
    {
      num: "02",
      title: "GLACIER WHITE",
      subtitle: "Crisp monochrome & cyber accents",
      image: "/images/products/hoodie-white-front.jpg",
      href: "/shop?shade=WHITE",
    },
    {
      num: "03",
      title: "COBALT NAVY",
      subtitle: "Athletic cuts engineered to move",
      image: "/images/products/perf-tee-navy-front.jpg",
      href: "/shop?shade=NAVY",
    },
  ];

  const ritualSteps = [
    {
      num: "01",
      title: "SELECT YOUR FIT",
      desc: "Pick your tee or hoodie, choose your exact size and color, and add to bag.",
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
      title: "ADMIN CONFIRM & SHIP",
      desc: "Once our team verifies the slip in our bank app, your order is confirmed & dispatched.",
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
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-end lg:items-center overflow-hidden border-b border-white/10">
        {/* Giant Background Brand Typography */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="font-[family-name:var(--font-bebas)] text-[28vw] lg:text-[23vw] leading-none tracking-tight text-white/[0.06] whitespace-nowrap">
            KRYZOR
          </span>
        </div>

        {/* Radial Blue Glow */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#0095ff]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0 grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/15 text-[10px] font-mono tracking-[0.25em] uppercase text-[#0095ff]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0095ff] animate-pulse" />
              DROP 01 // COLOMBO STUDIO
            </div>

            <h1 className="font-[family-name:var(--font-bebas)] text-6xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-wide">
              BE YOUR OWN <span className="text-[#0095ff]">STANDARD.</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
              Engineered streetwear & athletic essentials. Heavyweight combed cotton, 420 GSM
              structured hoodies, and precision performance cuts built for those who lead.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 px-7 py-4 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#0095ff] hover:text-white transition-colors"
              >
                <span>EXPLORE THE COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-2 px-6 py-4 border border-white/20 text-white font-mono text-xs uppercase tracking-[0.2em] hover:border-[#0095ff] transition-colors"
              >
                TRACK ORDER
              </Link>
            </div>
          </div>

          {/* Right Overlapping Streetwear Models */}
          <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-2 gap-3 sm:gap-4 items-center">
            <div className="relative aspect-[3/4] overflow-hidden border border-white/15 bg-black shadow-2xl translate-y-4">
              <img
                src="/images/products/oversized-tee-black-back.jpg"
                alt="KRYZOR Oversized Tee Back"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/80 border border-white/15 text-[10px] font-mono tracking-widest">
                01 // OVERSIZED
              </div>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden border border-[#0095ff]/40 bg-black shadow-2xl -translate-y-4">
              <img
                src="/images/products/hoodie-black-front.jpg"
                alt="KRYZOR Apex Hoodie"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#0095ff] text-black text-[10px] font-mono font-bold tracking-widest">
                02 // APEX FLEECE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE TICKER */}
      <div className="bg-[#0b0b10] border-b border-white/10 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="font-[family-name:var(--font-bebas)] text-xl tracking-[0.2em] text-zinc-200">
                {item}
              </span>
              <span className="w-2 h-2 bg-[#0095ff] rotate-45" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. DROP COUNTDOWN */}
      <DropCountdown targetDate={settings.dropEndDate} title={settings.dropTitle} />

      {/* 4. BRAND MANIFESTO */}
      <section id="manifesto" className="py-20 sm:py-28 border-b border-white/10 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-[11px] font-mono tracking-[0.3em] text-[#0095ff] uppercase">
            // THE MANIFESTO
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-wide mt-4">
            WE DON&apos;T MAKE CLOTHES FOR THE CROWD.{" "}
            <span className="text-zinc-500">WE MAKE ARMOR FOR THOSE WHO</span>{" "}
            <span className="text-[#0095ff]">SET THEIR OWN STANDARD.</span>
          </h2>
        </div>
      </section>

      {/* 5. NEW ARRIVALS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
              // FRESH FROM THE ARCHIVE
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide mt-1">
              NEW ARRIVALS
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-zinc-300 hover:text-[#0095ff] transition-colors"
          >
            <span>VIEW ALL PRODUCTS</span>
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
          <div className="mb-10">
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
              // CURATED PALETTES
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide mt-1">
              FIND YOUR SHADE.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shades.map((s) => (
              <Link
                key={s.num}
                href={s.href}
                className="group relative aspect-[4/5] overflow-hidden border border-white/10 hover:border-[#0095ff] transition-colors bg-black"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute top-4 left-4 font-mono text-xs text-white/70 border border-white/20 px-2 py-0.5 bg-black/60">
                  {s.num}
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

      {/* 7. THE RITUAL (HOW MANUAL PAYMENT & DISPATCH WORKS) */}
      <section className="py-20 border-t border-white/10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
            // ZERO GATEWAY FEES • 100% VERIFIED
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide mt-1">
            THE RITUAL.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ritualSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="p-6 bg-[#0b0b10] border border-white/10 hover:border-[#0095ff]/50 transition-colors flex flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-bebas)] text-4xl text-zinc-600">
                    {step.num}
                  </span>
                  <Icon className="w-5 h-5 text-[#0095ff]" />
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
      </section>

      {/* 8. WHAT PEOPLE ARE SAYING */}
      <section className="py-20 border-t border-white/10 bg-[#08080c] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
              // COMMUNITY VOICES
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide mt-1">
              WHAT PEOPLE ARE SAYING
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((rev, idx) => (
              <div key={idx} className="p-6 bg-[#0d0d13] border border-white/10 space-y-4">
                <div className="flex items-center gap-1 text-[#0095ff]">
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
        </div>
      </section>

      {/* 9. WORN YOUR WAY (LOOKBOOK) */}
      <section className="py-20 border-t border-white/10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
              // LOOKBOOK 01
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide mt-1">
              WORN YOUR WAY.
            </h2>
          </div>
          <Link
            href="/shop"
            className="px-6 py-3 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#0095ff] hover:text-white transition-colors"
          >
            SHOP THE LOOK
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="aspect-[3/4] overflow-hidden border border-white/10">
            <img
              src="/images/products/hoodie-black-back.jpg"
              alt="KRYZOR Hoodie Back"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden border border-white/10">
            <img
              src="/images/products/perf-tee-black-back.jpg"
              alt="KRYZOR Performance Tee Back"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden border border-white/10">
            <img
              src="/images/products/hoodie-white-back.jpg"
              alt="KRYZOR White Hoodie Back"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden border border-white/10">
            <img
              src="/images/products/perf-tee-white-front.jpg"
              alt="KRYZOR White Performance Tee"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
