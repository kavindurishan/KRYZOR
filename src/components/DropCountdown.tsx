"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DropCountdownProps {
  targetDate: string;
  title: string;
}

export function DropCountdown({ targetDate, title }: DropCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hrs: 0, min: 0, sec: 0 });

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
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HRS", value: timeLeft.hrs },
    { label: "MIN", value: timeLeft.min },
    { label: "SEC", value: timeLeft.sec },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#07070a] via-[#1c090e] to-[#07070a] border-y border-white/10 py-14 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="space-y-3 text-center lg:text-left">
          <span className="inline-block px-3 py-1 bg-red-600 text-white text-[10px] font-mono font-bold uppercase tracking-[0.25em]">
            LIMITED EDITION DROP
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl tracking-wide text-white leading-[0.92]">
            {title}
          </h2>
          <p className="text-xs font-mono text-zinc-400 max-w-lg">
            Crafted in small numbered runs in Colombo. Once a drop closes, pieces are archived permanently.
          </p>
        </div>

        <div className="flex flex-col items-center lg:items-end gap-4">
          <div className="flex items-center gap-3">
            {units.map((u) => (
              <div
                key={u.label}
                className="w-18 sm:w-22 py-3.5 bg-[#050507] border border-white/15 text-center shadow-lg"
              >
                <div className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl text-white leading-none">
                  {String(u.value).padStart(2, "0")}
                </div>
                <div className="text-[10px] font-mono tracking-[0.2em] text-red-500 mt-1">
                  {u.label}
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-white hover:text-red-500 transition-colors"
          >
            <span>SHOP THE DROP NOW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
