"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Check,
  Copy,
  Upload,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  FileImage,
  Loader2,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import type { Order, StoreSettings } from "@/types";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [copied, setCopied] = useState(false);

  // Form state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [bankReference, setBankReference] = useState("");

  // Slip upload state
  const [slipUrl, setSlipUrl] = useState("");
  const [slipPreview, setSlipPreview] = useState("");
  const [uploadingSlip, setUploadingSlip] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => {});
  }, []);

  const shippingFee = settings
    ? subtotal >= settings.freeShippingOver
      ? 0
      : settings.shippingFee
    : 450;
  const totalAmount = subtotal + shippingFee;

  const handleCopyAccount = () => {
    if (!settings) return;
    navigator.clipboard.writeText(settings.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSlipUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploadingSlip(true);

    if (file.type.startsWith("image/")) {
      setSlipPreview(URL.createObjectURL(file));
    } else {
      setSlipPreview("");
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload-slip", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to upload slip");
      }
      setSlipUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
      setSlipUrl("");
    } finally {
      setUploadingSlip(false);
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Your bag is empty.");
      return;
    }
    if (!slipUrl) {
      setError("Please upload your bank transfer payment slip before placing the order.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          deliveryAddress,
          city,
          notes,
          slipUrl,
          bankReference,
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to place order");
      }
      setCreatedOrder(data.order);
      clearCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (createdOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-[#0b0b10] border border-amber-500/40 p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-400">
                ORDER RECEIVED // SLIP UPLOADED
              </span>
              <h1 className="font-[family-name:var(--font-bebas)] text-4xl tracking-wide text-white">
                PAYMENT VERIFICATION PENDING
              </h1>
            </div>
          </div>

          <div className="p-4 bg-[#050507] border border-white/10 font-mono text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-zinc-400">ORDER ID:</span>
              <span className="text-white font-bold">{createdOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">TOTAL AMOUNT:</span>
              <span className="text-white font-bold">
                LKR {createdOrder.totalAmount.toLocaleString()}.00
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">STATUS:</span>
              <span className="text-amber-400 font-bold">PAYMENT VERIFICATION PENDING</span>
            </div>
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed">
            Thank you, <span className="text-white font-semibold">{createdOrder.customerName}</span>
            . Your payment slip has been submitted. Our admin team will verify your bank transfer
            against our bank statement. Your order will only be confirmed once payment is verified.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/track-order?id=${createdOrder.id}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0095ff] text-white font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
            >
              <span>TRACK ORDER STATUS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/shop"
              className="px-6 py-3.5 border border-white/15 text-zinc-300 font-mono text-xs uppercase tracking-[0.2em] hover:border-white"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-[family-name:var(--font-bebas)] text-5xl tracking-wide mb-3">
          YOUR BAG IS EMPTY
        </h1>
        <p className="text-sm text-zinc-400 mb-6">
          Add KRYZOR apparel to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-block px-7 py-3.5 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#0095ff] hover:text-white transition-colors"
        >
          GO TO SHOP
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 border-b border-white/10 pb-6">
        <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
          // BANK TRANSFER + MANUAL VERIFICATION
        </span>
        <h1 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide mt-1">
          CHECKOUT
        </h1>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid lg:grid-cols-12 gap-10">
        {/* Left: Delivery & Bank Slip Upload */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Delivery Details */}
          <div className="p-6 bg-[#0b0b10] border border-white/10 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#0095ff] text-black">01</span>
              <span>DELIVERY DETAILS</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Kasun Perera"
                  className="w-full bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0095ff]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                  Phone Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="077 123 4567"
                  className="w-full bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0095ff]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="kasun@example.com"
                  className="w-full bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0095ff]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                  City / District *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Colombo 05"
                  className="w-full bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0095ff]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                Full Delivery Address *
              </label>
              <textarea
                required
                rows={2}
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="No. 42, Havelock Road, Colombo 05"
                className="w-full bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0095ff]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                Order Notes (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Delivery landmark or special instructions"
                className="w-full bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0095ff]"
              />
            </div>
          </div>

          {/* Step 2: Bank Account Details */}
          <div className="p-6 bg-[#0b0b10] border border-[#0095ff]/40 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#0095ff] text-black">02</span>
              <span>BANK TRANSFER DETAILS</span>
            </h2>
            <p className="text-xs text-zinc-400">
              Please transfer <span className="text-white font-bold">LKR {totalAmount.toLocaleString()}.00</span>{" "}
              to the bank account below and upload your receipt slip in Step 03.
            </p>

            {settings ? (
              <div className="p-4 bg-[#050507] border border-white/10 space-y-2.5 font-mono text-xs">
                <div className="flex items-center gap-2 text-[#0095ff] pb-2 border-b border-white/10">
                  <Building2 className="w-4 h-4" />
                  <span className="font-bold uppercase">{settings.bankName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">ACCOUNT NAME:</span>
                  <span className="text-white font-bold">{settings.accountName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">ACCOUNT NUMBER:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-sm">{settings.accountNumber}</span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="px-2 py-1 bg-white/10 hover:bg-[#0095ff] text-white text-[10px] flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? "COPIED" : "COPY"}</span>
                    </button>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">BRANCH:</span>
                  <span className="text-white">{settings.branchName}</span>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#050507] text-xs font-mono text-zinc-500">
                Loading bank details...
              </div>
            )}
          </div>

          {/* Step 3: Upload Payment Slip */}
          <div className="p-6 bg-[#0b0b10] border border-white/10 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#0095ff] text-black">03</span>
              <span>UPLOAD PAYMENT RECEIPT / SLIP *</span>
            </h2>

            <label className="block border-2 border-dashed border-white/20 hover:border-[#0095ff] transition-colors p-6 text-center cursor-pointer bg-[#050507]">
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleSlipUpload}
                className="hidden"
              />
              {uploadingSlip ? (
                <div className="flex flex-col items-center gap-2 text-zinc-400">
                  <Loader2 className="w-8 h-8 animate-spin text-[#0095ff]" />
                  <span className="text-xs font-mono">Uploading slip...</span>
                </div>
              ) : slipUrl ? (
                <div className="flex flex-col items-center gap-3">
                  {slipPreview ? (
                    <img
                      src={slipPreview}
                      alt="Uploaded slip preview"
                      className="max-h-56 object-contain border border-white/15"
                    />
                  ) : (
                    <FileImage className="w-10 h-10 text-[#0095ff]" />
                  )}
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Payment slip attached. Click to replace.</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-zinc-400">
                  <Upload className="w-8 h-8 text-[#0095ff]" />
                  <span className="text-xs font-mono uppercase tracking-wider text-white">
                    CLICK TO UPLOAD BANK TRANSFER SLIP
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    Supports JPG, PNG, WEBP, or PDF (Max 8MB)
                  </span>
                </div>
              )}
            </label>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                Bank Transfer Reference / Remarks (Optional)
              </label>
              <input
                type="text"
                value={bankReference}
                onChange={(e) => setBankReference(e.target.value)}
                placeholder="e.g. TXN-992831 or your bank account name"
                className="w-full bg-[#050507] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0095ff]"
              />
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 p-6 bg-[#0b0b10] border border-white/10 space-y-5">
            <h2 className="font-[family-name:var(--font-bebas)] text-3xl tracking-wide border-b border-white/10 pb-3">
              ORDER SUMMARY
            </h2>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex items-center gap-3 text-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-16 object-cover border border-white/10"
                  />
                  <div className="flex-1">
                    <p className="font-bold uppercase text-white line-clamp-1">{item.name}</p>
                    <p className="font-mono text-zinc-400">
                      {item.size} • {item.color} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-white">
                    LKR {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-zinc-400">
                <span>SUBTOTAL</span>
                <span>LKR {subtotal.toLocaleString()}.00</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>ISLANDWIDE DELIVERY</span>
                <span>{shippingFee === 0 ? "FREE" : `LKR ${shippingFee.toLocaleString()}.00`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                <span>TOTAL TO TRANSFER</span>
                <span className="text-[#0095ff]">LKR {totalAmount.toLocaleString()}.00</span>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-rose-500/15 border border-rose-500/40 text-xs font-mono text-rose-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || uploadingSlip}
              className="w-full py-4 bg-[#0095ff] hover:bg-white hover:text-black disabled:opacity-50 text-white font-mono text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              {submitting ? "SUBMITTING ORDER..." : "SUBMIT ORDER & PAYMENT SLIP"}
            </button>

            <p className="text-[11px] font-mono text-zinc-500 leading-relaxed">
              Your order starts as <span className="text-amber-400">Payment Verification Pending</span>{" "}
              and will be confirmed once our Admin verifies your bank slip.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
