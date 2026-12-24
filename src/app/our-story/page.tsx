import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Flame, ShieldCheck } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Our Story — BE YOUR OWN STANDARD.",
  description:
    "NOVERTH was born from the belief that you do not need to live by someone else's standards. Discover our mission, vision, and core values.",
};

const CORE_VALUES = [
  { name: "Ambition", desc: "Pursuing meaningful growth with relentless clarity." },
  { name: "Discipline", desc: "Showing up through consistent effort, seen or unseen." },
  { name: "Individuality", desc: "Defining your own path instead of imitating others." },
  { name: "Resilience", desc: "Turning adversity and pressure into lasting strength." },
  { name: "Evolution", desc: "Never settling; continuously becoming more." },
  { name: "Authenticity", desc: "Honest craftsmanship and true self-expression." },
  { name: "Quality", desc: "Uncompromising attention to fabric, fit, and detail." },
];

export default function OurStoryPage() {
  return (
    <div className="bg-[#07090F] text-[#F5F5F5]">
      {/* Hero */}
      <PageHeroBanner
        image="/images/editorial/hero-story.jpg"
        imageAlt="NOVERTH Our Story Editorial"
        eyebrow="OUR STORY // THE MANIFESTO"
        title="BE YOUR OWN STANDARD."
        subtitle="Seven Chapters. One Journey. Your Legacy."
        align="center"
      />

      {/* Official Brand Story — Modern Editorial Manifesto & Asymmetric Photo Collage */}
      <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-[#07090F]">
        {/* Subtle ambient corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[150px] opacity-20"
          style={{ background: "radial-gradient(circle, #0095FF 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full blur-[150px] opacity-15"
          style={{ background: "radial-gradient(circle, #C9B382 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-[1380px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Modern Editorial Narrative */}
          <div className="lg:col-span-6 space-y-10">
            {/* Lead Pull-Quote */}
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 font-code text-[11px] uppercase tracking-[0.28em] text-[#0095FF]">
                <span className="w-6 h-[1px] bg-[#0095FF]" />
                <span>THE NOVERTH PHILOSOPHY</span>
              </span>
              <blockquote className="pl-5 border-l-2 border-[#0095FF] font-display text-2xl sm:text-4xl font-bold uppercase tracking-[0.01em] leading-[1.18] text-[#F5F5F5]">
                NOVERTH was born from the belief that you do not need to live by someone else&apos;s
                standards.
              </blockquote>
              <p className="text-base text-[#BFC3C9] leading-relaxed pt-1">
                True individuality comes from defining your own path, embracing your challenges, and
                continuously evolving into who you choose to become.
              </p>
            </div>

            {/* 3 Structured Story Pillars */}
            <div className="space-y-5">
              <div className="group p-6 bg-[#0B101C] border border-white/[0.08] hover:border-[#0095FF]/50 transition-colors space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 flex items-center justify-center bg-[#0095FF]/15 border border-[#0095FF]/40 text-[#0095FF]">
                    <Compass className="w-4 h-4" />
                  </div>
                  <span className="font-code text-[10px] uppercase tracking-[0.26em] text-[#0095FF]">
                    01 // MORE THAN CLOTHING
                  </span>
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  We believe clothing can represent more than appearance. It can reflect ambition,
                  individuality, resilience, and the determination to become something greater.
                  NOVERTH is a lifestyle and streetwear brand inspired by the journey of personal
                  evolution.
                </p>
              </div>

              <div className="group p-6 bg-[#0B101C] border border-white/[0.08] hover:border-[#C9B382]/50 transition-colors space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 flex items-center justify-center bg-[#C9B382]/15 border border-[#C9B382]/40 text-[#C9B382]">
                    <Flame className="w-4 h-4" />
                  </div>
                  <span className="font-code text-[10px] uppercase tracking-[0.26em] text-[#C9B382]">
                    02 // SEVEN MEANINGFUL CHAPTERS
                  </span>
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Through seven meaningful chapters, we transform the experiences of beginning,
                  dreaming, working, struggling, rising, evolving, and creating a legacy into
                  distinctive clothing. Every chapter carries its own identity, symbolism, and
                  creative direction while remaining connected to one philosophy: continuous growth.
                </p>
              </div>

              <div className="group p-6 bg-[#0B101C] border border-white/[0.08] hover:border-rose-500/50 transition-colors space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 flex items-center justify-center bg-rose-500/15 border border-rose-500/40 text-rose-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="font-code text-[10px] uppercase tracking-[0.26em] text-rose-400">
                    03 // STRICTLY LIMITED LEGACY
                  </span>
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  We create for the dreamers, the builders, the believers, and those who choose
                  their own path. Every NOVERTH release is produced in strictly limited stock with
                  zero restocks — once a piece is claimed, it becomes part of the permanent archive.
                </p>
              </div>
            </div>

            {/* Closing Signature Statement */}
            <div className="relative overflow-hidden p-7 bg-gradient-to-r from-[#0A1326] to-[#0D1322] border border-[#0095FF]/30 space-y-4">
              <span className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0095FF] via-[#C9B382] to-transparent" />
              <p className="text-sm text-[#BFC3C9]">
                Your journey is yours alone. Wear it with confidence.
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.02em] text-[#F5F5F5]">
                Don&apos;t follow the standard.{" "}
                <span className="text-[#0095FF]">Be your own.</span>
              </p>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]">
                    NOVERTH — BE YOUR OWN STANDARD.
                  </p>
                  <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#C9B382]">
                    Seven Chapters. One Journey. Your Legacy.
                  </p>
                </div>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0095FF] hover:bg-[#0080E6] text-white font-code text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>SHOP DROP 001</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Modern Asymmetric Editorial Photo Collage */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 items-start">
              {/* Left Collage Column */}
              <div className="space-y-4">
                <div className="group relative aspect-[3/4] overflow-hidden bg-[#0C101A] border border-white/10 hover:border-[#0095FF]/60 transition-all duration-500">
                  <img
                    src="/images/products/become-oversized-tee-black-back.jpg"
                    alt="NOVERTH Heavyweight Streetwear Silhouette"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-[#05070D]/80 backdrop-blur-md border border-[#0095FF]/40 font-code text-[9px] uppercase tracking-[0.2em] text-[#0095FF]">
                      DROP 001
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <p className="font-code text-[9px] uppercase tracking-[0.22em] text-[#BFC3C9]">
                      ARCHIVE STUDY 01
                    </p>
                    <p className="font-display text-sm font-bold uppercase tracking-wider text-[#F5F5F5]">
                      THE ORIGIN SILHOUETTE
                    </p>
                  </div>
                </div>

                {/* Editorial Quote Tile inside Collage */}
                <div className="p-4 sm:p-6 bg-gradient-to-br from-[#0A1326] to-[#07090F] border border-[#C9B382]/35 space-y-2.5 sm:space-y-3">
                  <p className="font-display text-sm sm:text-xl font-semibold leading-snug text-[#F5F5F5]">
                    &ldquo;Crafted for those who choose their own path.&rdquo;
                  </p>
                  <div className="w-10 sm:w-12 h-[2px] bg-[#C9B382]" />
                  <p className="font-code text-[8px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#C9B382]">
                    NOVERTH ATELIER // SRI LANKA
                  </p>
                </div>

                <div className="group relative aspect-[4/3] overflow-hidden bg-[#0C101A] border border-white/10 hover:border-white/30 transition-all duration-500">
                  <img
                    src="/images/editorial/hero-contact.jpg"
                    alt="NOVERTH Atelier Craftsmanship"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 font-code text-[9px] uppercase tracking-[0.22em] text-[#BFC3C9]">
                    PRECISION DETAILING
                  </span>
                </div>
              </div>

              {/* Right Collage Column (Staggered Offset) */}
              <div className="space-y-4 sm:pt-10">
                <div className="group relative aspect-[4/3] overflow-hidden bg-[#0C101A] border border-white/10 hover:border-[#C9B382]/60 transition-all duration-500">
                  <img
                    src="/images/editorial/hero-lookbook.jpg"
                    alt="NOVERTH Campaign Lookbook"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 font-code text-[9px] uppercase tracking-[0.22em] text-[#C9B382]">
                    CAMPAIGN ARCHIVE
                  </span>
                </div>

                <div className="group relative aspect-[3/4] overflow-hidden bg-[#0C101A] border border-white/10 hover:border-[#0095FF]/60 transition-all duration-500">
                  <img
                    src="/images/products/evolve-hoodie-black-back.jpg"
                    alt="NOVERTH Structured Heavyweight Fleece"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <p className="font-code text-[9px] uppercase tracking-[0.22em] text-[#0095FF]">
                      LIMITED PRESSING
                    </p>
                    <p className="font-display text-sm font-bold uppercase tracking-wider text-[#F5F5F5]">
                      STRUCTURED FLEECE
                    </p>
                  </div>
                </div>

                <div className="group relative aspect-[4/3] overflow-hidden bg-[#0C101A] border border-white/10 hover:border-white/30 transition-all duration-500">
                  <img
                    src="/images/products/begin-regular-tee-black-back.jpg"
                    alt="NOVERTH Origin Monochrome Edition"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 font-code text-[9px] uppercase tracking-[0.22em] text-[#BFC3C9]">
                    ORIGIN MONOCHROME EDITION
                  </span>
                </div>
              </div>
            </div>

            {/* Wide Bottom Feature Strip */}
            <div className="group relative aspect-[21/9] overflow-hidden bg-[#0C101A] border border-white/10">
              <img
                src="/images/editorial/hero-chapters.jpg"
                alt="The Seven Chapters Monolith Gallery"
                loading="lazy"
                className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05070D]/90 via-[#05070D]/45 to-transparent" />
              <div className="absolute inset-y-0 left-5 sm:left-7 flex flex-col justify-center space-y-1">
                <span className="font-code text-[9px] uppercase tracking-[0.26em] text-[#0095FF]">
                  SEVEN CHAPTERS • STRICTLY LIMITED
                </span>
                <p className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-[#F5F5F5]">
                  ONE JOURNEY. YOUR LEGACY.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-gradient-to-b from-[#0A1326] to-[#080B12]">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-8">
          <div className="relative overflow-hidden p-8 sm:p-10 bg-[#0B101C] border border-[#0095FF]/30 space-y-4">
            <span className="absolute top-0 inset-x-0 h-[2px] bg-[#0095FF]" />
            <span className="font-code text-xs uppercase tracking-[0.26em] text-[#0095FF]">
              01 // MISSION
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-[#F5F5F5]">
              OUR MISSION
            </h2>
            <p className="text-sm sm:text-base text-[#BFC3C9] leading-relaxed">
              To create meaningful, distinctive clothing that inspires confidence, celebrates
              individuality, and represents the journey of becoming more.
            </p>
          </div>

          <div className="relative overflow-hidden p-8 sm:p-10 bg-[#0B101C] border border-[#C9B382]/30 space-y-4">
            <span className="absolute top-0 inset-x-0 h-[2px] bg-[#C9B382]" />
            <span className="font-code text-xs uppercase tracking-[0.26em] text-[#C9B382]">
              02 // VISION
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-[#F5F5F5]">
              OUR VISION
            </h2>
            <p className="text-sm sm:text-base text-[#BFC3C9] leading-relaxed">
              To become a globally recognized lifestyle and streetwear brand connecting fashion with
              personal growth, ambition, and authentic self-expression.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0E1118]">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="font-code text-xs uppercase tracking-[0.26em] text-[#0095FF]">
              WHAT WE STAND FOR
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5]">
              CORE VALUES
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.name}
                className="p-6 bg-[#080B12] border border-white/[0.08] hover:border-[#0095FF]/50 transition-colors space-y-3"
              >
                <span className="font-code text-xs font-semibold text-[#0095FF]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-bold uppercase tracking-[0.06em] text-[#F5F5F5]">
                  {val.name}
                </h3>
                <p className="text-xs text-[#BFC3C9]/85 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 text-center">
            <Link
              href="/chapters"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#0095FF] text-white hover:bg-[#0080E6] font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-all shadow-[0_0_28px_rgba(0,149,255,0.3)]"
            >
              <span>EXPLORE THE SEVEN CHAPTERS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
