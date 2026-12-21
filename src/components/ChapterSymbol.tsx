import React from "react";
import type { Chapter } from "@/types";

interface ChapterSymbolProps {
  symbolKey: Chapter["symbolKey"];
  className?: string;
}

export function ChapterSymbol({ symbolKey, className = "w-10 h-10" }: ChapterSymbolProps) {
  switch (symbolKey) {
    case "origin":
      // Concentric circles with a central starting point
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="1.4" opacity="0.35" />
          <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="1.5" opacity="0.65" />
          <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="2.75" fill="currentColor" />
        </svg>
      );
    case "vision":
      // Abstract eye / optical lens
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 32C13 19.5 22 14 32 14C42 14 51 19.5 58 32C51 44.5 42 50 32 50C22 50 13 44.5 6 32Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="32" cy="32" r="11" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
          <circle cx="32" cy="32" r="4" fill="currentColor" />
          <line x1="32" y1="7" x2="32" y2="14" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <line x1="32" y1="50" x2="32" y2="57" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
        </svg>
      );
    case "silent-ambition":
      // Muted soundwave
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <line x1="10" y1="32" x2="54" y2="32" stroke="currentColor" strokeWidth="1.1" opacity="0.3" />
          <line x1="16" y1="26" x2="16" y2="38" stroke="currentColor" strokeWidth="1.8" opacity="0.55" />
          <line x1="24" y1="20" x2="24" y2="44" stroke="currentColor" strokeWidth="1.8" opacity="0.8" />
          <line x1="32" y1="14" x2="32" y2="50" stroke="currentColor" strokeWidth="2" />
          <line x1="40" y1="22" x2="40" y2="42" stroke="currentColor" strokeWidth="1.8" opacity="0.8" />
          <line x1="48" y1="27" x2="48" y2="37" stroke="currentColor" strokeWidth="1.8" opacity="0.55" />
          <line x1="14" y1="50" x2="50" y2="14" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.6" />
        </svg>
      );
    case "struggle":
      // Fractured geometric shape
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <polygon
            points="32,8 54,24 46,52 18,52 10,24"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.85"
          />
          <polyline
            points="32,8 28,25 37,33 29,52"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line x1="28" y1="25" x2="10" y2="24" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <line x1="37" y1="33" x2="54" y2="24" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
        </svg>
      );
    case "rise":
      // Ascending geometric lines
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <polyline points="12,48 32,28 52,48" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
          <polyline points="12,38 32,18 52,38" stroke="currentColor" strokeWidth="1.6" opacity="0.72" />
          <polyline points="12,28 32,8 52,28" stroke="currentColor" strokeWidth="1.8" />
          <line x1="32" y1="28" x2="32" y2="54" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
        </svg>
      );
    case "limitless":
      // Infinity loop
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 42C13.5 42 9 37.5 9 32C9 26.5 13.5 22 20 22C26.5 22 30.5 28 32 32C33.5 36 37.5 42 44 42C50.5 42 55 37.5 55 32C55 26.5 50.5 22 44 22C37.5 22 33.5 28 32 32C30.5 36 26.5 42 20 42Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="32" cy="32" r="2.2" fill="currentColor" />
        </svg>
      );
    case "legacy":
      // Original geometric crest
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 7L53 16V33C53 45.5 43.8 53.6 32 57C20.2 53.6 11 45.5 11 33V16L32 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M32 15L45 20.5V32C45 40.2 39.2 46 32 48.5C24.8 46 19 40.2 19 32V20.5L32 15Z"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.55"
          />
          <polygon points="32,22 38,32 32,42 26,32" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="2" fill="currentColor" />
        </svg>
      );
  }
}
