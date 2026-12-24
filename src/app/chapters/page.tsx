import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { getAllChapters } from "@/lib/db";
import { ChapterSymbol } from "@/components/ChapterSymbol";
import { PageHeroBanner } from "@/components/PageHeroBanner";

const CHAPTER_VISUALS: Record<string, string> = {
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

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Chapters — Seven Chapters. One Journey. Your Legacy.",
  description:
    "Explore the Seven Chapters of NOVERTH: The Origin, The Vision, Silent Ambition, The Struggle, The Rise, Limitless, and The Legacy.",
};

export default async function ChaptersPage() {
  const chapters = await getAllChapters();

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5]">
      {/* Header */}
      <PageHeroBanner
        image="/images/editorial/hero-chapters.jpg"
        imageAlt="The Seven Chapters of NOVERTH"
        eyebrow="SEVEN CHAPTERS. ONE JOURNEY. YOUR LEGACY."
        title="THE CHAPTERS"
        description="The Seven Chapters of NOVERTH represent the stages of personal evolution. Each collection tells a different story through distinctive designs, meaningful symbolism, and a unique creative identity."
        align="center"
      />

      {/* Editorial Chapter Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto space-y-8">
          {chapters.map((chapter) => {
            const released = chapter.status === "AVAILABLE";
            const visual = chapter.coverImage || CHAPTER_VISUALS[chapter.slug] || "/images/editorial/hero-chapters.jpg";
            const accent = CHAPTER_ACCENTS[chapter.slug] || "#0095FF";
            return (
              <div
                key={chapter.slug}
                className="group relative overflow-hidden bg-[#0C101A] border border-white/[0.09] hover:border-white/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span
                  className="absolute top-0 inset-x-0 h-[3px] z-20"
                  style={{ backgroundColor: accent }}
                />
                <div className="grid lg:grid-cols-12 items-stretch">
                  {/* Editorial Visual Thumbnail */}
                  <div className="lg:col-span-3 relative min-h-[220px] overflow-hidden bg-[#0D0D0D] border-b lg:border-b-0 lg:border-r border-[#363636]/70">
                    <img
                      src={visual}
                      alt={`Chapter ${chapter.number} — ${chapter.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/30 to-transparent" />
                    <div className="absolute top-4 left-4 w-12 h-12 flex items-center justify-center border border-[#363636]/90 bg-[#0D0D0D]/80 backdrop-blur-md text-[#F5F5F5]">
                      <ChapterSymbol symbolKey={chapter.symbolKey} className="w-7 h-7" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="font-code text-xs uppercase tracking-[0.26em] text-[#F5F5F5]">
                        CHAPTER {chapter.number}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 font-code text-[10px] uppercase tracking-[0.18em] border ${
                          released
                            ? "bg-[#F5F5F5] text-[#0D0D0D] border-[#F5F5F5] font-semibold"
                            : "bg-[#0D0D0D]/85 text-[#BFC3C9]/90 border-[#363636]"
                        }`}
                      >
                        {released ? "AVAILABLE" : "COMING SOON"}
                      </span>
                    </div>
                  </div>

                  {/* Narrative */}
                  <div className="lg:col-span-6 p-7 sm:p-9 space-y-3 flex flex-col justify-center">
                    <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-[0.04em] text-[#F5F5F5]">
                      {chapter.name}
                    </h2>
                    <p className="font-subheading text-xs uppercase tracking-[0.22em] text-[#BFC3C9]">
                      {chapter.slogan} — {chapter.meaning}
                    </p>
                    <p className="text-sm text-[#BFC3C9]/85 leading-relaxed pt-1">
                      {chapter.story}
                    </p>

                    {/* Color Palette */}
                    <div className="pt-3 flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2">
                        {chapter.colorPalette.map((swatch) => (
                          <span
                            key={swatch.name}
                            title={swatch.name}
                            className="w-4 h-4 rounded-full border border-[#BFC3C9]/40"
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                        <span className="font-code text-[11px] text-[#BFC3C9]/70 ml-1">
                          {chapter.colorDirection}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="lg:col-span-3 p-7 sm:p-9 pt-0 lg:pt-9 flex lg:items-center lg:justify-end">
                    <Link
                      href={`/chapters/${chapter.slug}`}
                      className={`inline-flex items-center gap-2.5 px-6 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                        released
                          ? "bg-[#F5F5F5] text-[#0D0D0D] hover:bg-[#BFC3C9]"
                          : "border border-[#363636] text-[#F5F5F5] hover:border-[#F5F5F5]"
                      }`}
                    >
                      <span>{released ? "EXPLORE CHAPTER" : "VIEW CHAPTER"}</span>
                      {released ? <ArrowRight className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
