"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import type { StoreSettings } from "@/types";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export default function ContactPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send message");
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5]">
      <PageHeroBanner
        image="/images/editorial/hero-contact.jpg"
        imageAlt="NOVERTH Studio Atelier"
        eyebrow="CUSTOMER SUPPORT"
        title="CONTACT NOVERTH"
        description="Questions about sizing, orders, chapter releases, or collaborations? Reach out below and our team will respond promptly."
        compact
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#121215] border border-[#363636]/70">
              <img
                src="/images/editorial/hero-contact.jpg"
                alt="NOVERTH Sri Lanka Studio"
                loading="lazy"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-code text-[10px] uppercase tracking-[0.24em] text-[#BFC3C9]">
                  NOVERTH STUDIO // {settings?.studioLocation || "KRM Group, Nugegoda, Sri Lanka"}
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#121215] border border-[#363636]/70 space-y-5">
              <h2 className="font-subheading text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]">
                DIRECT CHANNELS
              </h2>

              <div className="space-y-4 text-sm text-[#BFC3C9]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 text-[#BFC3C9] shrink-0" />
                  <div>
                    <p className="font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]/60">
                      LOCATION
                    </p>
                    <p className="text-[#F5F5F5]">
                      {settings?.studioLocation || "KRM Group, Nugegoda, Sri Lanka"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 mt-1 text-[#BFC3C9] shrink-0" />
                  <div>
                    <p className="font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]/60">
                      EMAIL
                    </p>
                    <a
                      href={`mailto:${settings?.contactEmail || "krmgroup.sl@gmail.com"}`}
                      className="text-[#F5F5F5] hover:underline"
                    >
                      {settings?.contactEmail || "krmgroup.sl@gmail.com"}
                    </a>
                  </div>
                </div>

                {(settings?.contactPhone || settings?.whatsappNumber) && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 mt-1 text-[#BFC3C9] shrink-0" />
                    <div>
                      <p className="font-code text-[10px] uppercase tracking-widest text-[#BFC3C9]/60">
                        PHONE / WHATSAPP
                      </p>
                      <p className="text-[#F5F5F5]">
                        {settings.contactPhone || settings.whatsappNumber}
                      </p>
                    </div>
                  </div>
                )}

                {!settings?.contactEmail && !settings?.contactPhone && !settings?.whatsappNumber && (
                  <p className="text-xs font-code text-[#BFC3C9]/70">
                    Official email and phone details can be configured in the Admin Dashboard
                    Settings. You can still message us directly using the form.
                  </p>
                )}
              </div>
            </div>

            <div className="p-6 bg-[#121215] border border-[#363636]/70 space-y-3">
              <h3 className="font-subheading text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]">
                QUICK HELP
              </h3>
              <ul className="space-y-2 text-sm text-[#BFC3C9]">
                <li>
                  <Link href="/track-order" className="hover:text-[#F5F5F5] underline-offset-4 hover:underline">
                    Track an Existing Order
                  </Link>
                </li>
                <li>
                  <Link href="/policies/delivery" className="hover:text-[#F5F5F5] underline-offset-4 hover:underline">
                    Delivery Information
                  </Link>
                </li>
                <li>
                  <Link href="/policies/returns" className="hover:text-[#F5F5F5] underline-offset-4 hover:underline">
                    Returns &amp; Exchanges Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 bg-[#121215] border border-[#363636]">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#0095ff] mx-auto" />
                  <h2 className="font-display text-2xl font-bold uppercase">MESSAGE RECEIVED</h2>
                  <p className="text-sm text-[#BFC3C9] max-w-md mx-auto">
                    Thank you for reaching out to NOVERTH. We have recorded your inquiry and will
                    follow up shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-3 border border-[#363636] hover:border-[#F5F5F5] font-code text-xs uppercase tracking-widest cursor-pointer"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-subheading text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]">
                    SEND A MESSAGE
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-code text-[11px] uppercase text-[#BFC3C9] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0D0D0D] border border-[#363636] px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
                      />
                    </div>
                    <div>
                      <label className="block font-code text-[11px] uppercase text-[#BFC3C9] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#0D0D0D] border border-[#363636] px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-code text-[11px] uppercase text-[#BFC3C9] mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="07X XXX XXXX"
                        className="w-full bg-[#0D0D0D] border border-[#363636] px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
                      />
                    </div>
                    <div>
                      <label className="block font-code text-[11px] uppercase text-[#BFC3C9] mb-1.5">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Order inquiry, sizing, drop question..."
                        className="w-full bg-[#0D0D0D] border border-[#363636] px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-code text-[11px] uppercase text-[#BFC3C9] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#0D0D0D] border border-[#363636] px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
                    />
                  </div>

                  {error && <p className="text-xs font-code text-rose-400">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#F5F5F5] hover:bg-[#BFC3C9] disabled:opacity-50 text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
                  >
                    <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
