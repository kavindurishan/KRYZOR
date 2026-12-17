"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Package,
  Settings,
  ShoppingBag,
  LogOut,
  ExternalLink,
  Search,
  Plus,
  Trash2,
  Save,
  Lock,
} from "lucide-react";
import type { Order, OrderStatus, Product, ProductCategory, ProductShade, StoreSettings } from "@/types";

type Tab = "orders" | "products" | "settings";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  // Order filtering & modal
  const [orderFilter, setOrderFilter] = useState<"ALL" | "PENDING" | "VERIFIED" | "REJECTED">("ALL");
  const [orderSearch, setOrderSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [adminNote, setAdminNote] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // New product form
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProdName, setNewProdName] = useState("");
  const [newProdCat, setNewProdCat] = useState<ProductCategory>("T-SHIRTS");
  const [newProdShade, setNewProdShade] = useState<ProductShade>("BLACK");
  const [newProdPrice, setNewProdPrice] = useState("4500");
  const [newProdFabric, setNewProdFabric] = useState("240 GSM Heavyweight Combed Cotton");
  const [newProdFrontImg, setNewProdFrontImg] = useState("/images/products/oversized-tee-black-front.jpg");
  const [newProdBackImg, setNewProdBackImg] = useState("/images/products/oversized-tee-black-back.jpg");
  const [newProdDesc, setNewProdDesc] = useState("");

  const [settingsSaved, setSettingsSaved] = useState(false);

  const loadData = async () => {
    const [ordersRes, productsRes, settingsRes] = await Promise.all([
      fetch("/api/orders"),
      fetch("/api/products"),
      fetch("/api/settings"),
    ]);
    const ordersData = await ordersRes.json();
    const productsData = await productsRes.json();
    const settingsData = await settingsRes.json();

    if (ordersData.orders) setOrders(ordersData.orders);
    if (productsData.products) setProducts(productsData.products);
    if (settingsData.settings) setSettings(settingsData.settings);
  };

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((res) => res.json())
      .then((data) => {
        setAuthenticated(Boolean(data.authenticated));
        if (data.authenticated) {
          loadData();
        }
      })
      .catch(() => setAuthenticated(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || "Invalid passcode");
      return;
    }
    setAuthenticated(true);
    loadData();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setPasscode("");
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (orderFilter === "PENDING" && o.paymentStatus !== "PENDING_VERIFICATION") return false;
      if (orderFilter === "VERIFIED" && o.paymentStatus !== "VERIFIED") return false;
      if (orderFilter === "REJECTED" && o.paymentStatus !== "REJECTED") return false;
      if (orderSearch.trim()) {
        const q = orderSearch.toLowerCase();
        if (
          !o.id.toLowerCase().includes(q) &&
          !o.customerName.toLowerCase().includes(q) &&
          !o.customerPhone.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [orders, orderFilter, orderSearch]);

  const stats = useMemo(() => {
    const pending = orders.filter((o) => o.paymentStatus === "PENDING_VERIFICATION").length;
    const verifiedRevenue = orders
      .filter((o) => o.paymentStatus === "VERIFIED")
      .reduce((sum, o) => sum + o.totalAmount, 0);
    return {
      pending,
      verifiedRevenue,
      totalOrders: orders.length,
      totalProducts: products.length,
    };
  }, [orders, products]);

  const handleVerifyAction = async (
    orderId: string,
    action: "VERIFY" | "REJECT" | "UPDATE_STATUS",
    orderStatus?: OrderStatus
  ) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          orderStatus,
          adminNote: adminNote || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.order) {
        setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
        setSelectedOrder(data.order);
      }
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newProdName,
        category: newProdCat,
        shade: newProdShade,
        price: Number(newProdPrice),
        fabric: newProdFabric,
        frontImage: newProdFrontImg,
        backImage: newProdBackImg,
        description: newProdDesc || "Premium KRYZOR streetwear piece.",
        sizes: ["S", "M", "L", "XL", "2XL"],
        colors: [newProdShade === "WHITE" ? "Glacier White" : newProdShade === "NAVY" ? "Cobalt Navy" : "Obsidian Black"],
        isNew: true,
      }),
    });
    if (res.ok) {
      setShowAddProduct(false);
      setNewProdName("");
      setNewProdDesc("");
      await loadData();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 2500);
    }
  };

  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-[#050507] flex items-center justify-center font-mono text-xs text-zinc-400">
        Loading KRYZOR Admin...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#050507] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-[#0b0b10] border border-white/15 p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#0095ff]/15 border border-[#0095ff]/40 text-[#0095ff]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#0095ff] uppercase">
                KRYZOR STUDIO
              </span>
              <h1 className="font-[family-name:var(--font-bebas)] text-3xl tracking-wider text-white">
                ADMIN VERIFICATION PORTAL
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                Admin Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full bg-[#050507] border border-white/15 px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#0095ff]"
              />
              <p className="text-[11px] font-mono text-zinc-500 mt-2">
                Default demo passcode: <span className="text-zinc-300">kryzor2026</span>
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-rose-500/15 border border-rose-500/40 text-xs font-mono text-rose-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#0095ff] hover:bg-white hover:text-black text-white font-mono text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              UNLOCK DASHBOARD
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-center">
            <Link href="/" className="text-xs font-mono text-zinc-400 hover:text-white">
              ← Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#09090d] border-b lg:border-b-0 lg:border-r border-white/10 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 pb-6 border-b border-white/10">
            <img
              src="/images/brand/icon-k-white.jpg"
              alt="KRYZOR"
              className="w-8 h-8 object-contain border border-white/15"
            />
            <div>
              <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-widest block leading-none">
                KRYZOR
              </span>
              <span className="text-[10px] font-mono text-[#0095ff]">ADMIN PANEL</span>
            </div>
          </div>

          <nav className="mt-6 space-y-1.5 font-mono text-xs">
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 transition-colors cursor-pointer ${
                activeTab === "orders"
                  ? "bg-[#0095ff] text-white font-bold"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4" />
                Order Management
              </span>
              {stats.pending > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] bg-amber-400 text-black font-bold rounded-sm">
                  {stats.pending}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("products")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 transition-colors cursor-pointer ${
                activeTab === "products"
                  ? "bg-[#0095ff] text-white font-bold"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Products</span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 transition-colors cursor-pointer ${
                activeTab === "settings"
                  ? "bg-[#0095ff] text-white font-bold"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Bank & Drop Settings</span>
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-2 font-mono text-xs mt-6">
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2 text-zinc-400 hover:text-white"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Storefront</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 overflow-x-hidden">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-[#0b0b10] border border-amber-500/30">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
              Pending Slip Checks
            </span>
            <div className="font-[family-name:var(--font-bebas)] text-4xl mt-1 text-white">
              {stats.pending}
            </div>
          </div>
          <div className="p-4 bg-[#0b0b10] border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              Verified Revenue
            </span>
            <div className="font-[family-name:var(--font-bebas)] text-4xl mt-1 text-emerald-400">
              LKR {stats.verifiedRevenue.toLocaleString()}
            </div>
          </div>
          <div className="p-4 bg-[#0b0b10] border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              Total Orders
            </span>
            <div className="font-[family-name:var(--font-bebas)] text-4xl mt-1 text-white">
              {stats.totalOrders}
            </div>
          </div>
          <div className="p-4 bg-[#0b0b10] border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              Active Products
            </span>
            <div className="font-[family-name:var(--font-bebas)] text-4xl mt-1 text-white">
              {stats.totalProducts}
            </div>
          </div>
        </div>

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="font-[family-name:var(--font-bebas)] text-4xl tracking-wide">
                ORDER MANAGEMENT
              </h1>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search ID, name, phone..."
                    className="bg-[#0b0b10] border border-white/15 pl-8 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#0095ff]"
                  />
                </div>

                {(["ALL", "PENDING", "VERIFIED", "REJECTED"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setOrderFilter(f)}
                    className={`px-3 py-2 text-[11px] font-mono uppercase border cursor-pointer ${
                      orderFilter === f
                        ? "bg-white text-black border-white font-bold"
                        : "bg-[#0b0b10] text-zinc-400 border-white/15"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="bg-[#0b0b10] border border-white/10 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-zinc-500 uppercase bg-[#08080c]">
                    <th className="py-3.5 px-4">Order ID</th>
                    <th className="py-3.5 px-4">Date</th>
                    <th className="py-3.5 px-4">Customer</th>
                    <th className="py-3.5 px-4">Items</th>
                    <th className="py-3.5 px-4">Amount</th>
                    <th className="py-3.5 px-4">Paid</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-zinc-500">
                        No orders found. Place a test order from Checkout to see slip verification here.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 px-4 font-bold text-white">{order.id}</td>
                        <td className="py-3.5 px-4 text-zinc-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-white">{order.customerName}</div>
                          <div className="text-[10px] text-zinc-500">{order.customerPhone}</div>
                        </td>
                        <td className="py-3.5 px-4 text-zinc-300">
                          {order.items.reduce((s, i) => s + i.quantity, 0)}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-white">
                          LKR {order.totalAmount.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4">
                          {order.paymentStatus === "VERIFIED" ? (
                            <span className="px-2 py-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              Yes
                            </span>
                          ) : order.paymentStatus === "REJECTED" ? (
                            <span className="px-2 py-0.5 bg-rose-500/15 text-rose-400 border border-rose-500/30">
                              Rejected
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-amber-500/15 text-amber-400 border border-amber-500/30">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-zinc-300">{order.orderStatus}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => {
                              setSelectedOrder(order);
                              setAdminNote(order.adminNote || "");
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0095ff] hover:bg-white hover:text-black text-white text-[11px] font-bold uppercase cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Inspect Slip</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-[family-name:var(--font-bebas)] text-4xl tracking-wide">
                PRODUCT CATALOG
              </h1>
              <button
                onClick={() => setShowAddProduct(!showAddProduct)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0095ff] text-white font-mono text-xs font-bold uppercase cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            {showAddProduct && (
              <form
                onSubmit={handleCreateProduct}
                className="p-6 bg-[#0b0b10] border border-[#0095ff]/40 grid sm:grid-cols-2 gap-4 text-xs font-mono"
              >
                <div>
                  <label className="block text-zinc-400 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="KRYZOR STEALTH TEE"
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Price (LKR) *</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Category</label>
                  <select
                    value={newProdCat}
                    onChange={(e) => setNewProdCat(e.target.value as ProductCategory)}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="T-SHIRTS">T-SHIRTS</option>
                    <option value="OVERSIZED">OVERSIZED</option>
                    <option value="HOODIES">HOODIES</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Shade</label>
                  <select
                    value={newProdShade}
                    onChange={(e) => setNewProdShade(e.target.value as ProductShade)}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="BLACK">BLACK</option>
                    <option value="WHITE">WHITE</option>
                    <option value="NAVY">NAVY</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Front Image Path</label>
                  <input
                    type="text"
                    required
                    value={newProdFrontImg}
                    onChange={(e) => setNewProdFrontImg(e.target.value)}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Back Image Path</label>
                  <input
                    type="text"
                    value={newProdBackImg}
                    onChange={(e) => setNewProdBackImg(e.target.value)}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-zinc-400 mb-1">Fabric Spec</label>
                  <input
                    type="text"
                    value={newProdFabric}
                    onChange={(e) => setNewProdFabric(e.target.value)}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-zinc-400 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="px-4 py-2 border border-white/15 text-zinc-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-white text-black font-bold uppercase cursor-pointer"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-[#0b0b10] border border-white/10 p-4 flex gap-4">
                  <img
                    src={p.frontImage}
                    alt={p.name}
                    className="w-20 h-24 object-cover border border-white/10"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#0095ff]">
                        {p.category} • {p.shade}
                      </span>
                      <h3 className="text-xs font-bold uppercase text-white mt-0.5">{p.name}</h3>
                      <p className="text-xs font-mono text-zinc-300 mt-1">
                        LKR {p.price.toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="self-start inline-flex items-center gap-1 text-[11px] font-mono text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === "settings" && settings && (
          <div className="max-w-2xl space-y-6">
            <h1 className="font-[family-name:var(--font-bebas)] text-4xl tracking-wide">
              BANK ACCOUNT & DROP SETTINGS
            </h1>

            <form
              onSubmit={handleSaveSettings}
              className="p-6 bg-[#0b0b10] border border-white/10 space-y-4 text-xs font-mono"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={settings.bankName}
                    onChange={(e) => setSettings({ ...settings, bankName: e.target.value })}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Branch Name</label>
                  <input
                    type="text"
                    value={settings.branchName}
                    onChange={(e) => setSettings({ ...settings, branchName: e.target.value })}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2.5 text-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1">Account Holder Name</label>
                  <input
                    type="text"
                    value={settings.accountName}
                    onChange={(e) => setSettings({ ...settings, accountName: e.target.value })}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Account Number</label>
                  <input
                    type="text"
                    value={settings.accountNumber}
                    onChange={(e) => setSettings({ ...settings, accountNumber: e.target.value })}
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2.5 text-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1">Delivery Fee (LKR)</label>
                  <input
                    type="number"
                    value={settings.shippingFee}
                    onChange={(e) =>
                      setSettings({ ...settings, shippingFee: Number(e.target.value) })
                    }
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Free Shipping Over (LKR)</label>
                  <input
                    type="number"
                    value={settings.freeShippingOver}
                    onChange={(e) =>
                      setSettings({ ...settings, freeShippingOver: Number(e.target.value) })
                    }
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Drop Banner Title</label>
                <input
                  type="text"
                  value={settings.dropTitle}
                  onChange={(e) => setSettings({ ...settings, dropTitle: e.target.value })}
                  className="w-full bg-[#050507] border border-white/15 px-3 py-2.5 text-white"
                />
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0095ff] hover:bg-white hover:text-black text-white font-bold uppercase cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Settings</span>
                </button>
                {settingsSaved && (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Saved!
                  </span>
                )}
              </div>
            </form>
          </div>
        )}
      </main>

      {/* SLIP VERIFICATION MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-4xl bg-[#0b0b10] border border-white/15 max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#0b0b10] z-10">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0095ff]" />
                <div>
                  <h2 className="font-[family-name:var(--font-bebas)] text-3xl tracking-wide leading-none">
                    VERIFY PAYMENT — {selectedOrder.id}
                  </h2>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Compare uploaded bank slip against your bank app before confirming.
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-3 py-1.5 border border-white/15 text-xs font-mono text-zinc-400 hover:text-white cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            <div className="p-6 grid md:grid-cols-2 gap-6">
              {/* Left: Uploaded Slip Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400 uppercase">UPLOADED PAYMENT SLIP</span>
                  <a
                    href={selectedOrder.slipUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0095ff] hover:underline inline-flex items-center gap-1"
                  >
                    Open Full Size <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="bg-black border border-white/15 p-2 flex items-center justify-center min-h-[300px]">
                  {selectedOrder.slipUrl.endsWith(".pdf") ? (
                    <a
                      href={selectedOrder.slipUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-[#0095ff] text-white text-xs font-mono"
                    >
                      View PDF Receipt
                    </a>
                  ) : (
                    <img
                      src={selectedOrder.slipUrl}
                      alt="Customer Bank Slip"
                      className="max-h-[420px] object-contain"
                    />
                  )}
                </div>
                {selectedOrder.bankReference && (
                  <p className="text-xs font-mono text-zinc-300">
                    Customer Ref: <span className="text-white">{selectedOrder.bankReference}</span>
                  </p>
                )}
              </div>

              {/* Right: Order & Verification Controls */}
              <div className="space-y-5 text-xs font-mono">
                <div className="p-4 bg-[#050507] border border-white/10 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">AMOUNT TO MATCH:</span>
                    <span className="text-lg font-bold text-[#0095ff]">
                      LKR {selectedOrder.totalAmount.toLocaleString()}.00
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">PAYMENT STATUS:</span>
                    <span
                      className={
                        selectedOrder.paymentStatus === "VERIFIED"
                          ? "text-emerald-400 font-bold"
                          : selectedOrder.paymentStatus === "REJECTED"
                            ? "text-rose-400 font-bold"
                            : "text-amber-400 font-bold"
                      }
                    >
                      {selectedOrder.paymentStatus}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">ORDER STATUS:</span>
                    <span className="text-white font-bold">{selectedOrder.orderStatus}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-zinc-400 uppercase">CUSTOMER & DELIVERY</p>
                  <p className="text-white font-bold">{selectedOrder.customerName}</p>
                  <p className="text-zinc-300">{selectedOrder.customerPhone}</p>
                  <p className="text-zinc-400">
                    {selectedOrder.deliveryAddress}, {selectedOrder.city}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-zinc-400 uppercase">ITEMS ({selectedOrder.items.length})</p>
                  <div className="max-h-32 overflow-y-auto space-y-1.5">
                    {selectedOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between bg-[#050507] p-2 border border-white/10"
                      >
                        <span>
                          {item.productName} ({item.size}) × {item.quantity}
                        </span>
                        <span>LKR {(item.unitPrice * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">Admin Verification Note</label>
                  <input
                    type="text"
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    placeholder="e.g. Verified in Commercial Bank App"
                    className="w-full bg-[#050507] border border-white/15 px-3 py-2 text-white"
                  />
                </div>

                {/* Action Buttons */}
                {selectedOrder.paymentStatus === "PENDING_VERIFICATION" ? (
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      disabled={actionLoading}
                      onClick={() => handleVerifyAction(selectedOrder.id, "VERIFY")}
                      className="flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>CONFIRM PAYMENT</span>
                    </button>
                    <button
                      disabled={actionLoading}
                      onClick={() => handleVerifyAction(selectedOrder.id, "REJECT")}
                      className="flex items-center justify-center gap-2 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold uppercase cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>REJECT SLIP</span>
                    </button>
                  </div>
                ) : selectedOrder.paymentStatus === "VERIFIED" ? (
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <p className="text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Payment Verified! Update fulfillment stage:
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(["PROCESSING", "SHIPPED", "DELIVERED"] as OrderStatus[]).map((st) => (
                        <button
                          key={st}
                          disabled={actionLoading}
                          onClick={() =>
                            handleVerifyAction(selectedOrder.id, "UPDATE_STATUS", st)
                          }
                          className={`py-2 border text-[11px] font-bold uppercase cursor-pointer ${
                            selectedOrder.orderStatus === st
                              ? "bg-[#0095ff] border-[#0095ff] text-white"
                              : "border-white/15 text-zinc-300 hover:border-white"
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-rose-500/15 border border-rose-500/30 text-rose-300 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> This order&apos;s payment slip was rejected.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
