"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function NavigationProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  // Route finished changing -> hide bar smoothly
  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  // Safety auto-clear in case only a query param changed on the same pathname
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, [loading]);

  // Listen for internal link clicks to trigger instant feedback
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      try {
        const nextUrl = new URL(href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        if (nextUrl.pathname === window.location.pathname) {
          return;
        }
        setLoading(true);
      } catch {
        // ignore invalid URLs
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  if (!loading) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[120] h-[2.5px] bg-transparent pointer-events-none overflow-hidden"
    >
      <div className="h-full w-full bg-gradient-to-r from-[#0095FF] via-[#7DD3FC] to-[#C9B382] shadow-[0_0_12px_#0095FF] animate-pulse" />
    </div>
  );
}
