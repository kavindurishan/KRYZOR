"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  Package,
  Truck,
  Box,
  ExternalLink,
} from "lucide-react";
import type { Order } from "@/types";
import { PageHeroBanner } from "@/components/PageHeroBanner";

const STATUS_STEPS = [
  { key: "PENDING", label: "PENDING", icon: Clock },
  { key: "CONFIRMED", label: "CONFIRMED", icon: CheckCircle2 },
  { key: "PROCESSING", label: "PROCESSING", icon: Package },
  { key: "PACKED", label: "PACKED", icon: Box },
  { key: "DISPATCHED", label: "DISPATCHED", icon: Truck },
  { key: "DELIVERED", label: "DELIVERED", icon: CheckCircle2 },
] as const;

function getStepRank(status: string): number {
  const map: Record<string, number> = {
    PENDING: 0,
    PAYMENT_PENDING: 0,
    CONFIRMED: 1,
    PROCESSING: 2,
    PACKED: 3,
    DISPATCHED: 4,
    SHIPPED: 4,
    DELIVERED: 5,
  };
  return map[status] ?? 0;
}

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
      if (!res.ok) throw new Error(data.error || "Order not found");
      setOrder(data.order);
    } catch (err) {
      setOrder(null);
      setError(err instanceof Error ? err.message : "Order not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) fetchOrder(initialId);
  }, [initialId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrder(orderIdInput);
  };

  const currentRank = order ? getStepRank(order.orderStatus) : -1;
  const isTerminated = order?.orderStatus === "CANCELLED" || order?.orderStatus === "RETURNED";

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5] min-h-[75vh]">
      <PageHeroBanner
        image="/images/products/begin-regular-tee-black-back.jpg"
        imageAlt="NOVERTH Order Tracking"
        eyebrow="ORDER TRACKING"
        title="TRACK YOUR ORDER"
        description="Enter your NOVERTH Order ID (e.g. NVT-2026-1042) to check payment verification, packing, and courier dispatch details."
        compact
      />

      <div className="max-w-4xl mx-auto py-14 px-4 sm:px-6 lg:px-8 space-y-10">

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#BFC3C9]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              placeholder="ENTER ORDER ID (E.G. NVT-2026-XXXX)"
              className="w-full bg-[#121215] border border-[#363636] pl-10 pr-4 py-3.5 font-code text-xs uppercase tracking-wider text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 bg-[#F5F5F5] text-[#0D0D0D] hover:bg-[#BFC3C9] font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
          >
            {loading ? "CHECKING..." : "TRACK"}
          </button>
        </form>

        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/40 font-code text-xs text-rose-300">
            {error}
          </div>
        )}

        {order && (
          <div className="bg-[#121215] border border-[#363636] p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#363636]/70 pb-6">
              <div>
                <span className="font-code text-[11px] text-[#BFC3C9]/70">ORDER ID</span>
                <h2 className="font-display text-3xl font-bold tracking-wider">{order.id}</h2>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 font-code text-xs font-semibold uppercase border ${
                  isTerminated
                    ? "bg-rose-500/10 border-rose-500/40 text-rose-400"
                    : "bg-[#14243D]/60 border-[#BFC3C9]/40 text-[#F5F5F5]"
                }`}
              >
                {isTerminated ? <XCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                <span>
                  {order.orderStatus} • {order.paymentStatus.replace("_", " ")}
                </span>
              </span>
            </div>

            {!isTerminated && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 font-code">
                {STATUS_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const active = i <= currentRank;
                  return (
                    <div
                      key={step.key}
                      className={`p-3 border ${
                        active
                          ? "border-[#F5F5F5] bg-[#14243D]/40 text-[#F5F5F5]"
                          : "border-[#363636]/70 bg-[#0D0D0D] text-[#BFC3C9]/50"
                      }`}
                    >
                      <Icon className="w-4 h-4 mb-2" />
                      <span className="text-[10px] tracking-wider block">{step.label}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Courier / Tracking Information */}
            {(order.courierName || order.waybillNumber || order.trackingLink) && (
              <div className="p-4 bg-[#0D0D0D] border border-[#363636] font-code text-xs space-y-2">
                <p className="text-[#BFC3C9]/70 uppercase tracking-widest">COURIER &amp; WAYBILL</p>
                {order.courierName && (
                  <p>
                    COURIER: <span className="text-[#F5F5F5]">{order.courierName}</span>
                  </p>
                )}
                {order.waybillNumber && (
                  <p>
                    WAYBILL NO: <span className="text-[#F5F5F5]">{order.waybillNumber}</span>
                  </p>
                )}
                {order.trackingLink && (
                  <a
                    href={order.trackingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0095ff] hover:underline pt-1"
                  >
                    <span>OPEN COURIER TRACKING</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}

            {order.adminNote && (
              <div className="p-4 bg-[#0D0D0D] border border-[#363636] font-code text-xs">
                <span className="text-[#BFC3C9]/70 block mb-1">UPDATE NOTE</span>
                <span className="text-[#F5F5F5]">{order.adminNote}</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-[#363636]/70 font-code text-xs">
              <div className="space-y-1.5">
                <p className="text-[#BFC3C9]/70 uppercase">DELIVERY DETAILS</p>
                <p className="text-[#F5F5F5] font-semibold">{order.customerName}</p>
                <p className="text-[#BFC3C9]">{order.customerPhone}</p>
                <p className="text-[#BFC3C9]">
                  {order.deliveryAddress}, {order.city}
                  {order.district ? `, ${order.district}` : ""}
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[#BFC3C9]/70 uppercase">PAYMENT SUMMARY</p>
                <p className="text-[#F5F5F5] font-semibold text-base">
                  LKR {order.totalAmount.toLocaleString()}.00
                </p>
                {order.discountAmount ? (
                  <p className="text-emerald-400">
                    Discount ({order.discountCode}): -LKR {order.discountAmount.toLocaleString()}
                  </p>
                ) : null}
                <p className="text-[#BFC3C9]">
                  Method: {order.paymentMethod.replace("_", " ")}
                </p>
              </div>
            </div>

            <div className="border-t border-[#363636]/70 pt-5 space-y-3">
              <p className="font-code text-xs text-[#BFC3C9]/70 uppercase">ORDERED PIECES</p>
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-xs bg-[#0D0D0D] p-3.5 border border-[#363636]/70"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-10 h-12 object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[#F5F5F5]">{item.productName}</p>
                      <p className="font-code text-[#BFC3C9]">
                        SIZE {item.size} • {item.color} • QTY {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-code font-semibold">
                    LKR {(item.unitPrice * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-16 font-code text-xs text-[#BFC3C9]">
          Loading order tracker...
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
