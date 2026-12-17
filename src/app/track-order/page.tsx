"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Clock, CheckCircle2, XCircle, Package, Truck } from "lucide-react";
import type { Order } from "@/types";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";

  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchOrder = async (id: string) => {
    if (!id.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(id.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Order not found");
      }
      setOrder(data.order);
    } catch (err) {
      setOrder(null);
      setError(err instanceof Error ? err.message : "Order not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) {
      fetchOrder(initialId);
    }
  }, [initialId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrder(orderIdInput);
  };

  const renderStatusBadge = (o: Order) => {
    if (o.paymentStatus === "REJECTED") {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs font-mono font-bold">
          <XCircle className="w-4 h-4" /> PAYMENT REJECTED
        </span>
      );
    }
    if (o.paymentStatus === "PENDING_VERIFICATION") {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-mono font-bold">
          <Clock className="w-4 h-4" /> PAYMENT VERIFICATION PENDING
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold">
        <CheckCircle2 className="w-4 h-4" /> PAYMENT VERIFIED • {o.orderStatus}
      </span>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10">
        <span className="text-[11px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
          // LIVE ORDER STATUS
        </span>
        <h1 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl tracking-wide mt-1">
          TRACK YOUR ORDER
        </h1>
        <p className="text-sm text-zinc-400 mt-2">
          Enter your KRYZOR Order ID (e.g. <span className="font-mono text-white">KRZ-2026-1042</span>) to check slip verification and delivery status.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-10">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="ENTER ORDER ID (E.G. KRZ-2026-XXXX)"
            className="w-full bg-[#0b0b10] border border-white/15 pl-10 pr-4 py-3.5 text-xs font-mono uppercase tracking-wider text-white focus:outline-none focus:border-[#0095ff]"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-7 py-3.5 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#0095ff] hover:text-white transition-colors cursor-pointer"
        >
          {loading ? "CHECKING..." : "TRACK"}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-rose-500/15 border border-rose-500/40 text-xs font-mono text-rose-300">
          {error}
        </div>
      )}

      {order && (
        <div className="bg-[#0b0b10] border border-white/10 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="text-[11px] font-mono text-zinc-500">ORDER ID</span>
              <h2 className="font-[family-name:var(--font-bebas)] text-4xl tracking-wider text-white">
                {order.id}
              </h2>
            </div>
            {renderStatusBadge(order)}
          </div>

          {/* Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            {[
              { label: "SLIP UPLOADED", active: true, icon: Clock },
              {
                label: "PAYMENT VERIFIED",
                active: order.paymentStatus === "VERIFIED",
                icon: CheckCircle2,
              },
              {
                label: "PROCESSING",
                active: ["PROCESSING", "SHIPPED", "DELIVERED"].includes(order.orderStatus),
                icon: Package,
              },
              {
                label: "SHIPPED / DELIVERED",
                active: ["SHIPPED", "DELIVERED"].includes(order.orderStatus),
                icon: Truck,
              },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={i}
                  className={`p-3 border ${
                    step.active
                      ? "border-[#0095ff]/60 bg-[#0095ff]/10 text-white"
                      : "border-white/10 bg-[#050507] text-zinc-500"
                  }`}
                >
                  <Icon className="w-4 h-4 mb-2" />
                  <span className="text-[10px] tracking-wider block">{step.label}</span>
                </div>
              );
            })}
          </div>

          {order.adminNote && (
            <div className="p-4 bg-[#050507] border border-white/10 text-xs font-mono">
              <span className="text-zinc-500 block mb-1">ADMIN NOTE:</span>
              <span className="text-zinc-200">{order.adminNote}</span>
            </div>
          )}

          {/* Items & Delivery */}
          <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-white/10 text-xs font-mono">
            <div className="space-y-2">
              <p className="text-zinc-500 uppercase">DELIVERY DETAILS</p>
              <p className="text-white font-bold">{order.customerName}</p>
              <p className="text-zinc-300">{order.customerPhone}</p>
              <p className="text-zinc-400">
                {order.deliveryAddress}, {order.city}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-zinc-500 uppercase">PAYMENT SUMMARY</p>
              <p className="text-white font-bold text-base">
                LKR {order.totalAmount.toLocaleString()}.00
              </p>
              <p className="text-zinc-400">Method: Bank Transfer (Slip Uploaded)</p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-3">
            <p className="text-xs font-mono text-zinc-500 uppercase">ORDERED ITEMS</p>
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between text-xs bg-[#050507] p-3 border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-10 h-12 object-cover"
                  />
                  <div>
                    <p className="font-bold text-white">{item.productName}</p>
                    <p className="font-mono text-zinc-400">
                      SIZE: {item.size} • QTY: {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-mono font-bold">
                  LKR {(item.unitPrice * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-14 text-xs font-mono text-zinc-400">
          Loading order tracker...
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
