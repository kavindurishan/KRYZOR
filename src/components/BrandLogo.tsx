"use client";

import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "nav" | "footer";
  scrolled?: boolean;
}

export function BrandLogo({ variant = "nav", scrolled = false }: BrandLogoProps) {
  const isFooter = variant === "footer";

  const sizeClass = isFooter
    ? "h-14 sm:h-16 md:h-18"
    : scrolled
      ? "h-10 sm:h-12"
      : "h-12 sm:h-14";

  return (
    <Link
      href="/"
      aria-label="KRYZOR Home"
      className="group relative inline-flex items-center shrink-0 focus:outline-none"
    >
      <img
        src="/images/brand/logo-kryzor.png"
        alt="KRYZOR — Be Your Own Standard"
        className={`w-auto object-contain mix-blend-screen select-none transition-all duration-300 ease-out group-hover:scale-[1.04] group-hover:brightness-110 ${sizeClass}`}
      />
    </Link>
  );
}
