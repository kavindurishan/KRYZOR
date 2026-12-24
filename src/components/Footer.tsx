"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import type { StoreSettings } from "@/types";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75a12.75 12.75 0 0 0 6.23 1.62h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.002 3.2zm0 23.41h-.01a10.58 10.58 0 0 1-5.4-1.48l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.57 10.57 0 0 1-1.62-5.67c0-5.84 4.75-10.59 10.6-10.59 2.83 0 5.49 1.1 7.49 3.1a10.52 10.52 0 0 1 3.1 7.49c0 5.85-4.76 10.6-10.62 10.6zm5.81-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.047.87.14V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    if (settings) return;
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => {});
  }, [pathname, settings]);

  if (pathname?.startsWith("/admin")) return null;

  const rawWhatsapp = settings?.whatsappNumber || settings?.contactPhone || "";
  const whatsappDigits = rawWhatsapp.replace(/[^\d]/g, "");
  const whatsappHref = whatsappDigits ? `https://wa.me/${whatsappDigits}` : "/contact";
  const phoneDisplay = settings?.contactPhone || settings?.whatsappNumber || "Contact via Studio";
  const whatsappDisplay = settings?.whatsappNumber || settings?.contactPhone || "Chat on WhatsApp";
  const emailDisplay = settings?.contactEmail || "krmgroup.sl@gmail.com";

  return (
    <footer className="relative overflow-hidden bg-[#05070D] border-t border-[#0095FF]/20 text-[#94A3B8]">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[640px] h-52 rounded-full blur-[130px] opacity-20"
        style={{ background: "radial-gradient(circle, #0095FF 0%, #14243D 55%, transparent 80%)" }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-14 border-b border-white/[0.08]">
          {/* Col 1: Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <BrandLogo variant="footer" />
              <div className="h-[1px] w-full max-w-[220px] bg-gradient-to-r from-[#0095FF] via-[#C9B382] to-transparent" />
              <p className="inline-flex items-center gap-2 font-code text-[10px] uppercase tracking-[0.22em] text-[#C9B382]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9B382]" />
                <span>DARK LUXURY STREETWEAR</span>
              </p>
            </div>

            <p className="text-[13px] text-[#94A3B8] leading-relaxed">
              Sri Lankan lifestyle &amp; streetwear house built around ambition, individuality, and
              personal evolution. Seven permanent chapters crafted in strictly limited editions.
            </p>

            {/* Authenticity / Limited Edition Badge Box */}
            <div className="p-3.5 rounded-xl bg-[#C9B382]/[0.06] border border-[#C9B382]/30 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C9B382] shrink-0" />
              <div className="leading-tight">
                <p className="font-code text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9B382]">
                  STRICTLY LIMITED RUNS
                </p>
                <p className="font-code text-[9px] uppercase tracking-[0.14em] text-[#E2E8F0]/80 mt-0.5">
                  ZERO RESTOCKS • ARCHIVED DROPS
                </p>
              </div>
            </div>

            <p className="font-code text-[10px] tracking-wider text-[#64748B]">
              Drop 001: The Origin · Sri Lanka
            </p>
          </div>

          {/* Col 2: The Chapters */}
          <div className="lg:col-span-2">
            <h3 className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9B382] mb-5">
              THE CHAPTERS
            </h3>
            <ul className="space-y-3 text-[13px]">
              <li>
                <Link href="/chapters/the-origin" className="hover:text-[#F5F5F5] transition-colors">
                  01 — The Origin
                </Link>
              </li>
              <li>
                <Link href="/chapters/the-vision" className="hover:text-[#F5F5F5] transition-colors">
                  02 — The Vision
                </Link>
              </li>
              <li>
                <Link href="/chapters/silent-ambition" className="hover:text-[#F5F5F5] transition-colors">
                  03 — Silent Ambition
                </Link>
              </li>
              <li>
                <Link href="/chapters/the-struggle" className="hover:text-[#F5F5F5] transition-colors">
                  04 — The Struggle
                </Link>
              </li>
              <li>
                <Link href="/chapters/the-rise" className="hover:text-[#F5F5F5] transition-colors">
                  05 — The Rise
                </Link>
              </li>
              <li>
                <Link href="/chapters/limitless" className="hover:text-[#F5F5F5] transition-colors">
                  06 — Limitless
                </Link>
              </li>
              <li>
                <Link href="/chapters/the-legacy" className="hover:text-[#F5F5F5] transition-colors">
                  07 — The Legacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9B382] mb-5">
              QUICK NAVIGATION
            </h3>
            <ul className="space-y-3 text-[13px]">
              <li>
                <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#F5F5F5] transition-colors">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-[#F5F5F5] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/lookbook" className="hover:text-[#F5F5F5] transition-colors">
                  Editorial Lookbook
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#F5F5F5] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/policies/delivery" className="hover:text-[#F5F5F5] transition-colors">
                  Delivery &amp; Returns
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5F5F5] transition-colors">
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Connect With Us */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9B382]">
              CONNECT WITH US
            </h3>
            <p className="text-[13px] text-[#94A3B8] leading-relaxed">
              Follow NOVERTH on official networks for live drop alerts, chapter releases &amp;
              behind-the-scenes archive visuals.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={settings?.instagramUrl || "/contact"}
                target={settings?.instagramUrl ? "_blank" : undefined}
                rel={settings?.instagramUrl ? "noopener noreferrer" : undefined}
                aria-label="NOVERTH Instagram"
                className="w-9 h-9 rounded-xl bg-[#0F1626] border border-white/10 text-[#CBD5E1] hover:border-[#E1306C] hover:text-[#E1306C] hover:bg-[#E1306C]/15 hover:shadow-[0_0_16px_rgba(225,48,108,0.35)] active:border-[#E1306C] active:text-[#E1306C] active:bg-[#E1306C]/20 focus-visible:border-[#E1306C] focus-visible:text-[#E1306C] flex items-center justify-center transition-all shrink-0"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={settings?.facebookUrl || "/contact"}
                target={settings?.facebookUrl ? "_blank" : undefined}
                rel={settings?.facebookUrl ? "noopener noreferrer" : undefined}
                aria-label="NOVERTH Facebook"
                className="w-9 h-9 rounded-xl bg-[#0F1626] border border-white/10 text-[#CBD5E1] hover:border-[#1877F2] hover:text-[#1877F2] hover:bg-[#1877F2]/15 hover:shadow-[0_0_16px_rgba(24,119,242,0.35)] active:border-[#1877F2] active:text-[#1877F2] active:bg-[#1877F2]/20 focus-visible:border-[#1877F2] focus-visible:text-[#1877F2] flex items-center justify-center transition-all shrink-0"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={settings?.tiktokUrl || "/contact"}
                target={settings?.tiktokUrl ? "_blank" : undefined}
                rel={settings?.tiktokUrl ? "noopener noreferrer" : undefined}
                aria-label="NOVERTH TikTok"
                className="w-9 h-9 rounded-xl bg-[#0F1626] border border-white/10 text-[#CBD5E1] hover:border-[#FE2C55] hover:text-[#FE2C55] hover:bg-[#FE2C55]/15 hover:shadow-[0_0_16px_rgba(254,44,85,0.35)] active:border-[#FE2C55] active:text-[#FE2C55] active:bg-[#FE2C55]/20 focus-visible:border-[#FE2C55] focus-visible:text-[#FE2C55] flex items-center justify-center transition-all shrink-0"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target={whatsappDigits ? "_blank" : undefined}
                rel={whatsappDigits ? "noopener noreferrer" : undefined}
                aria-label="NOVERTH WhatsApp"
                className="w-9 h-9 rounded-xl bg-[#0F1626] border border-white/10 text-[#CBD5E1] hover:border-[#25D366] hover:text-[#25D366] hover:bg-[#25D366]/15 hover:shadow-[0_0_16px_rgba(37,211,102,0.35)] active:border-[#25D366] active:text-[#25D366] active:bg-[#25D366]/20 focus-visible:border-[#25D366] focus-visible:text-[#25D366] flex items-center justify-center transition-all shrink-0"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>

          {/* Col 5: 24/7 Drop Concierge */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9B382]">
              24/7 DROP CONCIERGE
            </h3>
            <p className="text-[13px] text-[#94A3B8] leading-relaxed">
              Assisting limited drop orders, sizing inquiries &amp; islandwide courier dispatch.
            </p>

            <div className="space-y-2.5">
              {/* General Hotline Card */}
              <a
                href={settings?.contactPhone ? `tel:${settings.contactPhone}` : "/contact"}
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-[#0B1120] border border-white/[0.08] hover:border-[#C9B382]/50 transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-[#05070D] border border-white/20 flex items-center justify-center text-[#F5F5F5] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <span className="font-code text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] block">
                    GENERAL HOTLINE
                  </span>
                  <span className="font-code text-xs font-semibold text-[#C9B382] truncate block">
                    {phoneDisplay}
                  </span>
                </div>
              </a>

              {/* WhatsApp Dispatch Desk Card (Official Green WhatsApp Icon) */}
              <a
                href={whatsappHref}
                target={whatsappDigits ? "_blank" : undefined}
                rel={whatsappDigits ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-[#0B1120] border border-white/[0.08] hover:border-[#25D366]/60 transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0 shadow-[0_0_14px_rgba(37,211,102,0.35)]">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="font-code text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] block">
                    WHATSAPP ORDER DESK
                  </span>
                  <span className="font-code text-xs font-semibold text-[#25D366] truncate block">
                    {whatsappDisplay}
                  </span>
                </div>
              </a>

              {/* Studio Email Card */}
              <a
                href={`mailto:${emailDisplay}`}
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-[#0B1120] border border-white/[0.08] hover:border-[#0095FF]/50 transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-[#05070D] border border-white/20 flex items-center justify-center text-[#F5F5F5] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <span className="font-code text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] block">
                    STUDIO &amp; ORDER EMAIL
                  </span>
                  <span className="font-code text-xs text-[#F5F5F5] truncate block">
                    {emailDisplay}
                  </span>
                </div>
              </a>

              {/* Studio Location Card */}
              <div className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-[#0B1120] border border-white/[0.08]">
                <span className="w-8 h-8 rounded-full bg-[#05070D] border border-white/20 flex items-center justify-center text-[#F5F5F5] shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <span className="font-code text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] block">
                    STUDIO LOCATION
                  </span>
                  <span className="text-xs text-[#E2E8F0] block">
                    {settings?.studioLocation || "KRM Group, Nugegoda, Sri Lanka"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & KRM Group Attribution Bar */}
        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 items-center gap-5 text-xs text-[#64748B]">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <p>© {new Date().getFullYear()} NOVERTH. All Rights Reserved.</p>
            <Link
              href="/admin"
              className="font-code text-[10px] uppercase tracking-widest text-[#64748B] hover:text-[#0095FF] transition-colors"
            >
              Admin
            </Link>
          </div>

          <p className="text-center font-code text-[11px] uppercase tracking-[0.2em] text-[#BFC3C9]/80">
            NOVERTH — <span className="text-[#0095FF]">BE YOUR OWN STANDARD.</span>
          </p>

          <div className="flex justify-center md:justify-end">
            <a
              href="https://krm-group.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:whitespace-nowrap text-[10px] sm:text-[11px] text-[#94A3B8] hover:text-[#CBD5E1] transition-colors text-center"
            >
              <img
                src="/images/brand/krm-logo.png"
                alt="KRM Group"
                className="h-4 w-auto shrink-0 object-contain invert hue-rotate-180 brightness-125 group-hover:brightness-150 transition-all"
              />
              <span>
                Engineered by{" "}
                <span className="font-semibold text-[#29B6F6] group-hover:text-[#38BDF8] transition-colors">
                  KRM Technologies
                </span>
                <span className="mx-1 text-[#64748B]">·</span>A{" "}
                <span className="font-semibold text-[#F5F5F5]">KRM Group</span> Company
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
