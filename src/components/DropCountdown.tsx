"use client";

import React, { useEffect, useState } from "react";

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
    <div className="bg-gradient-to-r from-[#0a0a10] via-[#0b1322] to-[#0a0a10] border-y border-white/10 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        <div>
          <span className="inline-block px-2.5 py-1 bg-[#0095ff]/15 border border-[#0095ff]/40 text-[#0095ff] text-[10px] font-mono font-bold uppercase tracking-[0.25em] mb-3">
            LIMITED ARCHIVE RELEASE
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl tracking-wider text-white">
            {title}
          </h2>
          <p className="text-xs font-mono text-zinc-400 mt-1">
            RESERVE YOUR PIECE BEFORE THE DROP WINDOW CLOSES.
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {units.map((u) => (
            <div
              key={u.label}
              className="w-18 sm:w-22 py-3 bg-[#050507] border border-white/15 text-center"
            >
              <div className="font-[family-name:var(--font-bebas)] text-3xl sm:text-4xl text-white leading-none">
                {String(u.value).padStart(2, "0")}
              </div>
              <div className="text-[10px] font-mono tracking-[0.2em] text-zinc-500 mt-1">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
