"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ZoomIn } from "lucide-react";
import type { Chapter, LookbookItem } from "@/types";
import { PageHeroBanner } from "./PageHeroBanner";

interface LookbookClientProps {
  items: LookbookItem[];
  chapters: Chapter[];
}

export function LookbookClient({ items, chapters }: LookbookClientProps) {
  const [selectedChapter, setSelectedChapter] = useState("ALL");
  const [activePhoto, setActivePhoto] = useState<LookbookItem | null>(null);

  const filtered =
    selectedChapter === "ALL"
      ? items
      : items.filter((i) => i.chapterSlug === selectedChapter);

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5]">
      <PageHeroBanner
        image="/images/editorial/hero-lookbook.jpg"
        imageAlt="NOVERTH Editorial Lookbook Campaign"
        eyebrow="EDITORIAL PHOTOGRAPHY"
        title="LOOKBOOK"
        description="Visual studies from the NOVERTH archive. Wear your journey."
      >
        {/* Filter by Chapter */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={() => setSelectedChapter("ALL")}
            className={`px-4 py-2 font-code text-[11px] uppercase tracking-[0.18em] border backdrop-blur-md transition-colors cursor-pointer ${
              selectedChapter === "ALL"
                ? "bg-[#F5F5F5] text-[#0D0D0D] border-[#F5F5F5] font-semibold"
                : "bg-[#121215]/70 border-[#363636] text-[#BFC3C9] hover:border-[#F5F5F5]"
            }`}
          >
            ALL CHAPTERS
          </button>
          {chapters.map((ch) => (
            <button
              key={ch.slug}
              type="button"
              onClick={() => setSelectedChapter(ch.slug)}
              className={`px-4 py-2 font-code text-[11px] uppercase tracking-[0.18em] border backdrop-blur-md transition-colors cursor-pointer ${
                selectedChapter === ch.slug
                  ? "bg-[#F5F5F5] text-[#0D0D0D] border-[#F5F5F5] font-semibold"
                  : "bg-[#121215]/70 border-[#363636] text-[#BFC3C9] hover:border-[#F5F5F5]"
              }`}
            >
              {ch.number} — {ch.name}
            </button>
          ))}
        </div>
      </PageHeroBanner>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1380px] mx-auto">
          {filtered.length === 0 ? (
            <div className="p-16 bg-[#121215] border border-[#363636] text-center space-y-4">
              <p className="font-code text-xs uppercase tracking-[0.22em] text-[#F5F5F5]">
                EDITORIAL PHOTOGRAPHY COMING SOON
              </p>
              <p className="text-sm text-[#BFC3C9] max-w-md mx-auto">
                Campaign photography for this chapter has not been published yet. Upload lookbook
                visuals in the Admin Dashboard when ready.
              </p>
              <Link
                href="/chapters"
                className="inline-block mt-2 px-6 py-3 border border-[#363636] hover:border-[#F5F5F5] font-code text-xs uppercase tracking-[0.2em]"
              >
                EXPLORE THE CHAPTERS
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <figure
                  key={item.id}
                  onClick={() => setActivePhoto(item)}
                  className="bg-[#121215] border border-[#363636]/70 hover:border-[#BFC3C9]/60 overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[4/5] overflow-hidden relative bg-[#0D0D0D]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-[#0D0D0D]/0 group-hover:bg-[#0D0D0D]/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-11 h-11 rounded-full bg-[#0D0D0D]/80 backdrop-blur-md border border-[#F5F5F5]/40 flex items-center justify-center text-[#F5F5F5]">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>
                    {item.isPlaceholder && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0D0D0D]/85 border border-[#363636] font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]">
                        TEMPORARY PLACEHOLDER
                      </span>
                    )}
                  </div>
                  <figcaption className="p-5 space-y-1.5">
                    <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]/70">
                      {item.chapterSlug.replace("-", " ")}
                    </p>
                    <h2 className="font-display text-base font-semibold uppercase tracking-[0.06em] text-[#F5F5F5]">
                      {item.title}
                    </h2>
                    {item.caption && (
                      <p className="text-xs text-[#BFC3C9]/80 leading-relaxed">{item.caption}</p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0D0D]/90 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#121215] border border-[#363636] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#0D0D0D]/85 border border-[#363636] hover:border-[#F5F5F5] flex items-center justify-center text-[#F5F5F5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="max-h-[75vh] overflow-hidden bg-[#0D0D0D] flex items-center justify-center">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="p-6 border-t border-[#363636]/70 space-y-1">
              <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#0095ff]">
                {activePhoto.chapterSlug.replace("-", " ")}
              </p>
              <h3 className="font-display text-lg font-bold uppercase tracking-[0.05em]">
                {activePhoto.title}
              </h3>
              {activePhoto.caption && (
                <p className="text-xs text-[#BFC3C9] leading-relaxed">{activePhoto.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
