"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Flame } from "lucide-react";

interface DropCountdownProps {
  targetDate: string;
  title: string;
}

export function DropCountdown({ targetDate, title }: DropCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hrs: number;
    min: number;
    sec: number;
  } | null>(null);

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(targetDate).getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hrs: Math.floor((diff / (1000 * 60 * 60)) % 24),
        min: Math.floor((diff / (1000 * 60)) % 60),
        sec: Math.floor((diff / 1000) % 60),
      });
    };
    const initTimer = setTimeout(update, 0);
    const timer = setInterval(update, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
    };
  }, [targetDate]);

  const units = [
    { label: "DAYS", value: timeLeft?.days ?? null },
    { label: "HRS", value: timeLeft?.hrs ?? null },
    { label: "MIN", value: timeLeft?.min ?? null },
    { label: "SEC", value: timeLeft?.sec ?? null },
  ];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#07070b] py-16 px-4 sm:px-6 lg:px-8">
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-red-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#0095ff]/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl shadow-black/50">
          {/* Left Copy */}
          <div className="space-y-4 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-red-400 text-[10px] font-mono font-bold uppercase tracking-[0.25em]">
              <Flame className="w-3 h-3 text-red-500 animate-pulse" />
              <span>LIMITED ARCHIVE DROP</span>
            </div>

            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl lg:text-7xl tracking-wide text-white leading-[0.92]">
              {title}
            </h2>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Crafted in small numbered runs in Colombo. Once this drop timer hits zero,
              remaining pieces are vaulted permanently.
            </p>
          </div>

          {/* Right Countdown & Action */}
          <div className="flex flex-col items-center lg:items-end gap-5 w-full lg:w-auto">
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 w-full sm:w-auto">
              {units.map((u, idx) => (
                <div
                  key={u.label}
                  className="relative group flex flex-col items-center justify-center sm:w-22 py-4 px-3 rounded-xl bg-[#050507]/90 border border-white/10 hover:border-red-500/40 transition-colors shadow-inner"
                >
                  <div className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl text-white leading-none tabular-nums tracking-wider">
                    {u.value !== null ? String(u.value).padStart(2, "0") : "--"}
                  </div>
                  <div className="text-[9px] font-mono tracking-[0.25em] text-zinc-400 group-hover:text-red-400 transition-colors mt-1.5">
                    {u.label}
                  </div>
                  {idx < 3 && (
                    <span className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-zinc-700 font-mono text-sm">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>

            <Link
              href="/shop"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black hover:bg-red-600 hover:text-white text-[11px] font-mono font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg shadow-white/5 hover:shadow-red-600/25"
            >
              <span>SHOP THE DROP NOW</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
