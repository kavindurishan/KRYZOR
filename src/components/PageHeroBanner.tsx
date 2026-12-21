"use client";

import React from "react";
import { motion } from "framer-motion";

interface PageHeroBannerProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center";
  compact?: boolean;
  children?: React.ReactNode;
}

export function PageHeroBanner({
  image,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  description,
  align = "left",
  compact = false,
  children,
}: PageHeroBannerProps) {
  const isCentered = align === "center";

  return (
    <section
      className={`relative overflow-hidden border-b border-[#363636]/70 ${
        compact ? "py-12 sm:py-20" : "py-16 sm:py-28 lg:py-32"
      } px-4 sm:px-6 lg:px-8`}
    >
      {/* Full-bleed editorial background image with slow Ken Burns zoom */}
      <div className="absolute inset-0 bg-[#05070D]">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center opacity-40 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070D] via-[#080E1B]/80 to-[#05070D]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090F] via-transparent to-[#05070D]/60" />
        {/* Dual-tone ambient accent glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full blur-[140px] opacity-25"
          style={{ background: "radial-gradient(circle, #0095FF 0%, #14243D 55%, transparent 75%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full blur-[140px] opacity-15"
          style={{ background: "radial-gradient(circle, #C9B382 0%, #14243D 55%, transparent 75%)" }}
        />
      </div>

      <div
        className={`relative z-10 max-w-[1380px] mx-auto ${
          isCentered ? "text-center flex flex-col items-center" : ""
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className={`space-y-4 ${isCentered ? "max-w-3xl" : "max-w-3xl"}`}
        >
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1220]/85 backdrop-blur-md border border-[#0095FF]/40 ${
              isCentered ? "mx-auto" : ""
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0095FF] shadow-[0_0_8px_#0095FF] shrink-0" />
            <span className="font-code text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.26em] text-[#0095FF]">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[0.02em] leading-[1.04] text-[#F5F5F5]">
            {title}
          </h1>

          {subtitle && (
            <p className="font-subheading text-xs sm:text-sm uppercase tracking-[0.24em] text-[#BFC3C9]">
              {subtitle}
            </p>
          )}

          {description && (
            <p
              className={`text-sm sm:text-base text-[#BFC3C9]/90 leading-relaxed pt-1 ${
                isCentered ? "max-w-2xl mx-auto" : "max-w-xl"
              }`}
            >
              {description}
            </p>
          )}

          {children && <div className="pt-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
