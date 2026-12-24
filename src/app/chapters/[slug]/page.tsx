import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import {
  getAllChapters,
  getAllLookbookItems,
  getChapterBySlug,
  getPublicProducts,
} from "@/lib/db";
import { ChapterSymbol } from "@/components/ChapterSymbol";
import { ProductCard } from "@/components/ProductCard";
import { NewsletterSection } from "@/components/NewsletterSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = await getChapterBySlug(slug);
  if (!chapter) return { title: "Chapter Not Found" };
  return {
    title: chapter.seoTitle || `Chapter ${chapter.number} — ${chapter.name}`,
    description: chapter.seoDescription || chapter.story,
  };
}

export default async function ChapterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [chapter, allChapters, products, allLookbook] = await Promise.all([
    getChapterBySlug(slug),
    getAllChapters(),
    getPublicProducts({ chapterSlug: slug }),
    getAllLookbookItems(),
  ]);

  if (!chapter) {
    notFound();
  }

  const isReleased = chapter.status === "AVAILABLE";
  const chapterLookbook = allLookbook.filter((item) => item.chapterSlug === slug);
  const currentIdx = allChapters.findIndex((c) => c.slug === slug);
  const prevChapter = currentIdx > 0 ? allChapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < allChapters.length - 1 ? allChapters[currentIdx + 1] : null;

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5]">
      {/* Cinematic Hero Banner */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-[#363636]/70 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={chapter.coverImage || "/images/editorial/hero-chapters.jpg"}
            alt={`Chapter ${chapter.number} — ${chapter.name}`}
            className="w-full h-full object-cover opacity-30 animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/80 via-[#0D0D0D]/80 to-[#0D0D0D]" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto space-y-8">
          <Link
            href="/chapters"
            className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.22em] text-[#BFC3C9] hover:text-[#F5F5F5]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ALL SEVEN CHAPTERS</span>
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-code text-xs uppercase tracking-[0.26em] text-[#BFC3C9]">
                  CHAPTER {chapter.number}
                </span>
                <span className="text-[#363636]">/</span>
                <span
                  className={`px-3 py-0.5 font-code text-[10px] uppercase tracking-[0.2em] border ${
                    isReleased
                      ? "bg-[#F5F5F5] text-[#0D0D0D] border-[#F5F5F5] font-semibold"
                      : "bg-[#14243D]/70 text-[#F5F5F5] border-[#BFC3C9]/30"
                  }`}
                >
                  {isReleased ? chapter.releaseLabel || "AVAILABLE NOW" : "COMING SOON"}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[0.02em] text-[#F5F5F5]">
                {chapter.name}
              </h1>

              <p className="font-subheading text-base sm:text-lg uppercase tracking-[0.2em] text-[#BFC3C9]">
                {chapter.slogan}
              </p>

              <p className="text-base text-[#F5F5F5]/85 leading-relaxed max-w-2xl pt-2">
                {chapter.story}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="p-8 bg-[#121215]/90 border border-[#363636] w-full max-w-xs space-y-5">
                <ChapterSymbol symbolKey={chapter.symbolKey} className="w-16 h-16 text-[#F5F5F5]" />
                <div className="space-y-2 border-t border-[#363636]/70 pt-4">
                  <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]/70">
                    MEANING
                  </p>
                  <p className="text-sm text-[#F5F5F5] font-medium">{chapter.meaning}</p>
                </div>
                <div className="space-y-2 border-t border-[#363636]/70 pt-4">
                  <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]/70">
                    SYMBOLISM
                  </p>
                  <p className="text-xs text-[#BFC3C9]">{chapter.symbolConcept}</p>
                </div>
                <div className="space-y-2 border-t border-[#363636]/70 pt-4">
                  <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]/70">
                    COLOR DIRECTION
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    {chapter.colorPalette.map((swatch) => (
                      <span
                        key={swatch.name}
                        title={swatch.name}
                        className="w-5 h-5 rounded-full border border-[#BFC3C9]/40"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#BFC3C9]">{chapter.colorDirection}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Designs Blueprint */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#363636]/70 bg-[#121215]/40">
        <div className="max-w-[1280px] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#BFC3C9]/75">
                CHAPTER DESIGN ARCHITECTURE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-[#F5F5F5] mt-1">
                SUB-DESIGNS ({chapter.subDesigns.length})
              </h2>
            </div>
            {chapter.releaseDate && (
              <span className="font-code text-xs uppercase tracking-[0.2em] text-[#BFC3C9]">
                TARGET RELEASE: {new Date(chapter.releaseDate).toLocaleDateString()}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapter.subDesigns.map((sd) => {
              const subAvailable = isReleased && sd.status === "AVAILABLE";
              return (
                <div
                  key={sd.code}
                  className="p-5 bg-[#0D0D0D] border border-[#363636]/80 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-code text-xs font-semibold tracking-[0.2em] text-[#F5F5F5]">
                      {sd.code}
                    </span>
                    <span
                      className={`font-code text-[9px] uppercase tracking-[0.18em] px-2 py-0.5 border ${
                        subAvailable
                          ? "border-[#F5F5F5]/40 text-[#F5F5F5]"
                          : "border-[#363636] text-[#BFC3C9]/60"
                      }`}
                    >
                      {subAvailable ? "DROP 001" : "COMING SOON"}
                    </span>
                  </div>
                  <p className="font-display text-lg font-bold uppercase tracking-[0.06em] text-[#F5F5F5]">
                    {sd.name}
                  </p>
                  {sd.productType && (
                    <p className="font-code text-[10px] uppercase tracking-[0.16em] text-[#BFC3C9]/70">
                      {sd.productType.replace("_", " ")}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid or Coming Soon Notice */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#363636]/70">
        <div className="max-w-[1280px] mx-auto space-y-12">
          {isReleased ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#BFC3C9]/80">
                    AVAILABLE COLLECTION
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5] mt-1">
                    CHAPTER {chapter.number} PIECES
                  </h2>
                </div>
                <Link
                  href="/shop"
                  className="font-code text-xs uppercase tracking-[0.2em] text-[#BFC3C9] hover:text-[#F5F5F5]"
                >
                  VIEW ALL SHOP →
                </Link>
              </div>

              {products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product, idx) => (
                    <ProductCard key={product.id} product={product} index={idx} />
                  ))}
                </div>
              ) : (
                <div className="p-12 bg-[#121215] border border-[#363636] text-center space-y-3">
                  <p className="font-code text-xs uppercase tracking-[0.22em] text-[#F5F5F5]">
                    NO PUBLISHED PRODUCTS IN THIS CHAPTER YET
                  </p>
                  <p className="text-sm text-[#BFC3C9]">
                    Products for Chapter {chapter.number} will appear here once published in the
                    NOVERTH Admin Dashboard.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#14243D]/60 border border-[#BFC3C9]/30 font-code text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>CHAPTER {chapter.number} — COMING SOON</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5]">
                  UNRELEASED COLLECTION
                </h2>
                <p className="text-sm text-[#BFC3C9] leading-relaxed">
                  Chapter {chapter.number} — {chapter.name} is part of the permanent Seven Chapters
                  of NOVERTH and has not been released yet. Purchases will open once this chapter is
                  officially activated.
                </p>
              </div>
              <div className="lg:col-span-6">
                <NewsletterSection
                  compact
                  chapterInterest={chapter.slug}
                  heading={`NOTIFY ME FOR ${chapter.name}`}
                  subheading={`Be the first to receive an official announcement when Chapter ${chapter.number} — ${chapter.name} releases.`}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Lookbook */}
      {chapterLookbook.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#363636]/70">
          <div className="max-w-[1280px] mx-auto space-y-10">
            <div>
              <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#BFC3C9]/80">
                EDITORIAL PHOTOGRAPHY
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.03em] text-[#F5F5F5] mt-1">
                CHAPTER {chapter.number} LOOKBOOK
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {chapterLookbook.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#121215] border border-[#363636]/70 overflow-hidden"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-code text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]">
                      {item.title}
                    </p>
                    {item.caption && (
                      <p className="text-xs text-[#BFC3C9]/75 mt-1">{item.caption}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Prev / Next Chapter Navigation */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {prevChapter ? (
            <Link
              href={`/chapters/${prevChapter.slug}`}
              className="inline-flex items-center gap-3 text-left group"
            >
              <ArrowLeft className="w-4 h-4 text-[#BFC3C9] group-hover:text-[#F5F5F5]" />
              <div>
                <span className="font-code text-[10px] uppercase tracking-[0.2em] text-[#BFC3C9]/70 block">
                  PREVIOUS CHAPTER
                </span>
                <span className="font-display text-base font-semibold uppercase tracking-[0.08em] text-[#F5F5F5]">
                  CHAPTER {prevChapter.number} — {prevChapter.name}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <Link
              href={`/chapters/${nextChapter.slug}`}
              className="inline-flex items-center gap-3 text-right group"
            >
              <div>
                <span className="font-code text-[10px] uppercase tracking-[0.2em] text-[#BFC3C9]/70 block">
                  NEXT CHAPTER
                </span>
                <span className="font-display text-base font-semibold uppercase tracking-[0.08em] text-[#F5F5F5]">
                  CHAPTER {nextChapter.number} — {nextChapter.name}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#BFC3C9] group-hover:text-[#F5F5F5]" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>
    </div>
  );
}
