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
    ? "h-11 sm:h-14 md:h-16"
    : scrolled
      ? "h-8 sm:h-10 md:h-11"
      : "h-9 sm:h-11 md:h-13";

  return (
    <Link
      href="/"
      aria-label="NOVERTH Home"
      className="group relative inline-flex items-center shrink-0 focus:outline-none"
    >
      <img
        src="/images/brand/logo-noverth.png"
        alt="NOVERTH — Be Your Own Standard"
        className={`w-auto object-contain mix-blend-screen select-none transition-all duration-300 ease-out group-hover:scale-[1.04] group-hover:brightness-110 ${sizeClass}`}
      />
    </Link>
  );
}
