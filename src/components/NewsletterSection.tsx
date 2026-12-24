"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Lock } from "lucide-react";

interface NewsletterSectionProps {
  heading?: string;
  subheading?: string;
  chapterInterest?: string;
  compact?: boolean;
}

export function NewsletterSection({
  heading = "GET FIRST ACCESS BEFORE IT SELLS OUT.",
  subheading = "Every NOVERTH drop is strictly limited with zero restocks. Join the Inner Circle for early chapter access before public release.",
  chapterInterest = "ALL",
  compact = false,
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!consent) {
      setError("Please confirm your consent to receive updates from NOVERTH.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, chapterInterest }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Subscription failed");
      }
      setSuccess(true);
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={
        compact
          ? "p-6 sm:p-8 bg-[#0B111E] border border-[#0095FF]/30"
          : "relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 border-t border-[#0095FF]/20 bg-gradient-to-b from-[#0A1324] via-[#080D18] to-[#05070D]"
      }
    >
      {!compact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-56 rounded-full blur-[130px] opacity-25"
          style={{ background: "radial-gradient(circle, #0095FF 0%, #14243D 55%, transparent 75%)" }}
        />
      )}
      <div className={compact ? "space-y-4" : "relative z-10 max-w-2xl mx-auto text-center space-y-6"}>
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0095FF]/10 border border-[#0095FF]/35 font-code text-[10px] uppercase tracking-[0.26em] text-[#0095FF]">
          <Lock className="w-3 h-3" />
          <span>{chapterInterest !== "ALL" ? "RELEASE NOTIFICATION" : "NOVERTH INNER CIRCLE"}</span>
        </span>
        <h2
          className={`font-display font-bold uppercase tracking-[0.06em] text-[#F5F5F5] ${
            compact ? "text-2xl" : "text-3xl sm:text-5xl"
          }`}
        >
          {heading}
        </h2>
        <p className="text-sm text-[#BFC3C9] leading-relaxed">{subheading}</p>

        {success ? (
          <div className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-emerald-500/10 border border-emerald-500/40 text-xs font-code uppercase tracking-wider text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>You are subscribed to NOVERTH updates.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 bg-[#05070D] border border-white/15 px-4 py-3.5 text-sm text-[#F5F5F5] placeholder:text-[#BFC3C9]/50 focus:outline-none focus:border-[#0095FF] transition-colors"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0095FF] hover:bg-[#0080E6] disabled:opacity-50 text-white font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-all shadow-[0_0_24px_rgba(0,149,255,0.3)] cursor-pointer"
              >
                <span>{submitting ? "SUBMITTING..." : "JOIN THE JOURNEY"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <label
              className={`flex items-start gap-2.5 text-xs text-[#BFC3C9]/80 cursor-pointer ${
                compact ? "text-left" : "justify-center text-left max-w-lg mx-auto"
              }`}
            >
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#0095FF] cursor-pointer"
              />
              <span>
                I consent to receive collection announcements, drop notifications, and brand updates
                from NOVERTH. You can unsubscribe at any time.
              </span>
            </label>

            {!compact && (
              <p className="font-code text-[10px] uppercase tracking-[0.22em] text-[#BFC3C9]/55 pt-2">
                NO SPAM • PRIORITY DROP ACCESS • ZERO RESTOCKS
              </p>
            )}

            {error && (
              <p className="text-xs font-code text-rose-400">{error}</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
