"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "kryzor_intro_seen_v3";

export function IntroSplash() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (!sessionStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
    }, 1750);

    return () => clearTimeout(timer);
  }, [visible]);

  const handleDismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  if (isAdmin) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kryzor-intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={handleDismiss}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden cursor-pointer select-none px-6"
          aria-label="KRYZOR Intro"
        >
          {/* Seamless Logo Only — Pure Black Canvas, Zero Box/Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative inline-flex items-center justify-center overflow-hidden"
          >
            {/* Official KRYZOR Logo */}
            <img
              src="/images/brand/logo-kryzor.png"
              alt="KRYZOR — Be Your Own Standard"
              className="w-[290px] sm:w-[440px] md:w-[540px] h-auto object-contain block"
            />

            {/* Running Electric Blue Energy Sweep illuminating the logo's blue lines */}
            <motion.div
              aria-hidden="true"
              initial={{ x: "-120%" }}
              animate={{ x: "130%" }}
              transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 mix-blend-color-dodge"
              style={{
                background:
                  "linear-gradient(108deg, transparent 22%, rgba(0,149,255,0.55) 42%, rgba(56,189,248,1) 50%, rgba(0,149,255,0.55) 58%, transparent 78%)",
              }}
            />

            {/* Second crisp electric-blue highlight pulse tracing left-to-right */}
            <motion.div
              aria-hidden="true"
              initial={{ x: "-120%", opacity: 0.85 }}
              animate={{ x: "130%", opacity: 0.9 }}
              transition={{ duration: 0.85, delay: 0.65, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 mix-blend-multiply"
              style={{
                background:
                  "linear-gradient(108deg, rgba(255,255,255,1) 30%, rgba(0,149,255,1) 50%, rgba(255,255,255,1) 70%)",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
