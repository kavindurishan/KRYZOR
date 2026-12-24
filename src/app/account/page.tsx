"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, Package, User, CheckCircle2, ArrowRight } from "lucide-react";
import { SRI_LANKA_DISTRICTS } from "@/lib/chapters";
import type { Order, PublicCustomer } from "@/types";

export default function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [customer, setCustomer] = useState<PublicCustomer | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mode, setMode] = useState<"login" | "register">("login");

  // Auth form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  // Profile form
  const [profName, setProfName] = useState("");
  const [profPhone, setProfPhone] = useState("");
  const [profDistrict, setProfDistrict] = useState("");
  const [profCity, setProfCity] = useState("");
  const [profAddress, setProfAddress] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);

  const loadAccount = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (data.customer) {
        setCustomer(data.customer);
        setOrders(data.orders || []);
        setProfName(data.customer.name || "");
        setProfPhone(data.customer.phone || "");
        setProfDistrict(data.customer.district || "");
        setProfCity(data.customer.city || "");
        setProfAddress(data.customer.address || "");
      } else {
        setCustomer(null);
        setOrders([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccount();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthBusy(true);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login" ? { email, password } : { name, email, phone, password };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");
      await loadAccount();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setCustomer(null);
    setOrders([]);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: profName,
        phone: profPhone,
        district: profDistrict,
        city: profCity,
        address: profAddress,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setCustomer(data.customer);
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[65vh] bg-[#0D0D0D] flex items-center justify-center font-code text-xs uppercase tracking-widest text-[#BFC3C9]">
        Loading account...
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="bg-[#0D0D0D] text-[#F5F5F5] py-20 px-4">
        <div className="max-w-md mx-auto bg-[#121215] border border-[#363636] p-8 space-y-6">
          <div className="space-y-2">
            <span className="font-code text-[11px] uppercase tracking-[0.26em] text-[#BFC3C9]">
              NOVERTH MEMBER ACCESS
            </span>
            <h1 className="font-display text-3xl font-bold uppercase">
              {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
            </h1>
          </div>

          <div className="grid grid-cols-2 border border-[#363636]">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setAuthError("");
              }}
              className={`py-2.5 font-code text-xs uppercase tracking-wider cursor-pointer ${
                mode === "login"
                  ? "bg-[#F5F5F5] text-[#0D0D0D] font-semibold"
                  : "text-[#BFC3C9]"
              }`}
            >
              SIGN IN
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setAuthError("");
              }}
              className={`py-2.5 font-code text-xs uppercase tracking-wider cursor-pointer ${
                mode === "register"
                  ? "bg-[#F5F5F5] text-[#0D0D0D] font-semibold"
                  : "text-[#BFC3C9]"
              }`}
            >
              REGISTER
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {mode === "register" && (
              <>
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
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07X XXX XXXX"
                    className="w-full bg-[#0D0D0D] border border-[#363636] px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
                  />
                </div>
              </>
            )}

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

            <div>
              <label className="block font-code text-[11px] uppercase text-[#BFC3C9] mb-1.5">
                Password *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0D0D0D] border border-[#363636] px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#F5F5F5]"
              />
            </div>

            {authError && <p className="text-xs font-code text-rose-400">{authError}</p>}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-3.5 bg-[#F5F5F5] hover:bg-[#BFC3C9] text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
            >
              {authBusy ? "PLEASE WAIT..." : mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
            </button>
          </form>

          <p className="text-xs text-[#BFC3C9]/75 text-center pt-2 border-t border-[#363636]/60">
            Guest checkout is always available. You can also{" "}
            <Link href="/track-order" className="text-[#F5F5F5] underline">
              track an order by ID
            </Link>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5] min-h-[75vh] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#363636]/70 pb-6">
          <div>
            <span className="font-code text-xs uppercase tracking-[0.26em] text-[#BFC3C9]">
              CUSTOMER ACCOUNT
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase mt-1">
              WELCOME, {customer.name}
            </h1>
            <p className="font-code text-xs text-[#BFC3C9]/80 mt-1">{customer.email}</p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#363636] hover:border-[#F5F5F5] font-code text-xs uppercase tracking-wider cursor-pointer self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4" />
            <span>SIGN OUT</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Profile */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSaveProfile}
              className="p-6 bg-[#121215] border border-[#363636] space-y-4"
            >
              <div className="flex items-center gap-2 pb-3 border-b border-[#363636]/60">
                <User className="w-4 h-4 text-[#BFC3C9]" />
                <h2 className="font-subheading text-xs font-semibold uppercase tracking-[0.22em]">
                  SAVED DELIVERY PROFILE
                </h2>
              </div>

              <div>
                <label className="block font-code text-[10px] uppercase text-[#BFC3C9] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full bg-[#0D0D0D] border border-[#363636] px-3.5 py-2.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div>
                <label className="block font-code text-[10px] uppercase text-[#BFC3C9] mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={profPhone}
                  onChange={(e) => setProfPhone(e.target.value)}
                  className="w-full bg-[#0D0D0D] border border-[#363636] px-3.5 py-2.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-code text-[10px] uppercase text-[#BFC3C9] mb-1">
                    District
                  </label>
                  <select
                    value={profDistrict}
                    onChange={(e) => setProfDistrict(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#363636] px-3 py-2.5 text-sm text-[#F5F5F5]"
                  >
                    <option value="">Select District</option>
                    {SRI_LANKA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-code text-[10px] uppercase text-[#BFC3C9] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={profCity}
                    onChange={(e) => setProfCity(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#363636] px-3.5 py-2.5 text-sm text-[#F5F5F5]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-code text-[10px] uppercase text-[#BFC3C9] mb-1">
                  Street Address
                </label>
                <textarea
                  rows={2}
                  value={profAddress}
                  onChange={(e) => setProfAddress(e.target.value)}
                  className="w-full bg-[#0D0D0D] border border-[#363636] px-3.5 py-2.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#F5F5F5] hover:bg-[#BFC3C9] text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
              >
                SAVE PROFILE
              </button>

              {profileSaved && (
                <p className="inline-flex items-center gap-1.5 font-code text-xs text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" /> Profile updated
                </p>
              )}
            </form>
          </div>

          {/* Order History */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-[#BFC3C9]" />
              <h2 className="font-subheading text-xs font-semibold uppercase tracking-[0.22em]">
                ORDER HISTORY ({orders.length})
              </h2>
            </div>

            {orders.length === 0 ? (
              <div className="p-10 bg-[#121215] border border-[#363636] text-center space-y-4">
                <p className="font-code text-xs uppercase tracking-widest text-[#BFC3C9]">
                  No orders placed yet.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5F5F5] text-[#0D0D0D] font-subheading text-xs font-semibold uppercase tracking-[0.2em]"
                >
                  <span>START SHOPPING</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 bg-[#121215] border border-[#363636] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="font-code text-sm font-semibold text-[#F5F5F5]">{order.id}</p>
                      <p className="font-code text-xs text-[#BFC3C9]/75">
                        {new Date(order.createdAt).toLocaleDateString()} • {order.items.length}{" "}
                        {order.items.length === 1 ? "item" : "items"} • LKR{" "}
                        {order.totalAmount.toLocaleString()}.00
                      </p>
                      <p className="font-code text-[11px] uppercase tracking-wider text-[#BFC3C9]">
                        STATUS: <span className="text-[#F5F5F5]">{order.orderStatus}</span>
                      </p>
                    </div>
                    <Link
                      href={`/track-order?id=${order.id}`}
                      className="px-4 py-2.5 border border-[#363636] hover:border-[#F5F5F5] font-code text-xs uppercase tracking-wider self-start sm:self-auto"
                    >
                      TRACK ORDER →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
