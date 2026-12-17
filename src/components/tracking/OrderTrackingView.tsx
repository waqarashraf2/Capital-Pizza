"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Bike,
  Home,
  Phone,
  Receipt,
  MapPin,
  Flame,
  ExternalLink,
  Navigation,
  Search,
  User,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { OrderStatus } from "@/types";

const STAGES: {
  id: OrderStatus;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "received", label: "Order Received", sub: "Verified by Capital Piza", icon: CheckCircle2 },
  { id: "cooking", label: "In Stone Oven", sub: "Baking fresh at 450°C", icon: Flame },
  { id: "dispatched", label: "Out For Delivery", sub: "Rider on the way", icon: Bike },
  { id: "delivered", label: "Delivered!", sub: "Enjoy your meal", icon: Home },
];

export const OrderTrackingView: React.FC = () => {
  const {
    orders,
    myOrderNumbers,
    activeTrackingOrderId,
    setActiveTrackingOrderId,
    openReceiptModal,
    syncMyOrders,
    lookupOrderByNumberAndPhone,
  } = useStore();

  const [orderInput, setOrderInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookingUp, setLookingUp] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Auto-refresh ONLY this customer's own verified orders every 15s
  useEffect(() => {
    syncMyOrders();
    const timer = setInterval(() => syncMyOrders(), 15000);
    return () => clearInterval(timer);
  }, [syncMyOrders]);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    await syncMyOrders();
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleVerifyLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookingUp(true);
    const res = await lookupOrderByNumberAndPhone(orderInput, phoneInput);
    setLookingUp(false);
    if (!res.ok) {
      setLookupError(res.error || "Order verify nahi ho saka.");
    } else {
      setOrderInput("");
      setPhoneInput("");
    }
  };

  // STRICT PRIVACY: Show ONLY orders placed from THIS device or verified by Order # + Mobile Number
  const myOrders = orders.filter((o) => myOrderNumbers.includes(o.orderNumber));
  const activeOrder =
    myOrders.find((o) => o.id === activeTrackingOrderId) || myOrders[0];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-6">
      {/* Search & Live Refresh Bar */}
      <div className="p-5 sm:p-6 rounded-3xl bg-surface border border-surface-border shadow-card3d space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black font-display text-cream">
              Track Your Order
            </h1>
            <p className="text-xs text-cream-dark mt-0.5">
              Sirf aapke apne orders is device par private show hote hain ({myOrders.length} order{myOrders.length === 1 ? "" : "s"}). Doosri device se track karne ke liye Order # aur Mobile Number verify karein.
            </p>
          </div>
          {myOrders.length > 0 && (
            <button
              onClick={handleManualRefresh}
              className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-surface-light hover:bg-primary hover:text-white border border-surface-border text-cream text-xs font-bold flex items-center gap-1.5 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
              <span>Refresh Live Status</span>
            </button>
          )}
        </div>

        {/* Verified Private Order Lookup Form (Order # + Phone) */}
        <form onSubmit={handleVerifyLookup} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              placeholder="Order Number (e.g. #CC-9822)"
              value={orderInput}
              onChange={(e) => setOrderInput(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
            />
          </div>
          <div className="sm:col-span-5 relative">
            <Phone className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              required
              placeholder="Your Mobile Number (e.g. 0300-8645123)"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={lookingUp}
            className="sm:col-span-2 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-glow transition active:scale-95 disabled:opacity-50"
          >
            {lookingUp ? "Verifying..." : "Verify & Track"}
          </button>
        </form>

        {lookupError && (
          <div className="px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
            ⚠️ {lookupError}
          </div>
        )}

        {/* This Device's Own Orders Switcher */}
        {myOrders.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {myOrders.map((ord) => {
              const isSelected = activeOrder?.id === ord.id;
              return (
                <button
                  key={ord.id}
                  onClick={() => setActiveTrackingOrderId(ord.id)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-xl border text-left transition ${
                    isSelected
                      ? "bg-primary text-white border-primary shadow-glow"
                      : "bg-surface-light/70 border-surface-border text-cream hover:border-primary/40"
                  }`}
                >
                  <div className="text-xs font-black font-display flex items-center gap-2">
                    <span>{ord.orderNumber}</span>
                    <span className="text-[10px] uppercase opacity-85">• {ord.status}</span>
                  </div>
                  <div className={`text-[10px] truncate max-w-[180px] ${isSelected ? "text-white/90" : "text-cream-dark"}`}>
                    {ord.deliveryDetails.customerName} • {ord.deliveryDetails.area || "Delivery"}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Empty State */}
      {!activeOrder ? (
        <div className="p-10 rounded-3xl bg-surface border border-surface-border shadow-card3d text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black font-display text-cream">
            Is Device Par Koi Order Nahi Mila
          </h2>
          <p className="text-xs sm:text-sm text-cream-dark max-w-md mx-auto">
            Aapki privacy ke liye sirf aapke apne orders hi yahan dikhte hain. Naya order place karein, ya upar apna <b>Order Number + Mobile Number</b> verify karke track karein.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-glow transition"
          >
            Browse Full Menu
          </Link>
        </div>
      ) : (
        <>
          {/* Live Order Summary & Progress */}
          <div className="p-6 rounded-3xl bg-surface border border-surface-border shadow-card3d space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-surface-border">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                    Live Order • {activeOrder.status}
                  </span>
                  <span className="text-[11px] text-cream-dark">
                    {new Date(activeOrder.createdAt).toLocaleString()}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-display text-cream">
                  Order {activeOrder.orderNumber}
                </h2>
              </div>

              <button
                onClick={() => openReceiptModal(activeOrder)}
                className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-[#1E1714] hover:bg-primary text-white text-xs font-bold flex items-center gap-2 transition"
              >
                <Receipt className="w-4 h-4" />
                <span>View / Print Receipt</span>
              </button>
            </div>

            {/* 4-Stage Live Status Stepper */}
            {(() => {
              const stageIdx =
                activeOrder.status === "received"
                  ? 0
                  : activeOrder.status === "cooking"
                  ? 1
                  : activeOrder.status === "ready"
                  ? 1
                  : activeOrder.status === "dispatched"
                  ? 2
                  : 3;
              return (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {STAGES.map((stage, i) => {
                    const Icon = stage.icon;
                    const done = i <= stageIdx;
                    return (
                      <motion.div
                        key={stage.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-2xl border transition ${
                          done
                            ? "bg-primary/10 border-primary/30"
                            : "bg-surface-light/50 border-surface-border opacity-60"
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${
                            done ? "bg-primary text-white shadow-glow" : "bg-surface text-cream-dark"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="text-xs font-black text-cream">{stage.label}</div>
                        <div className="text-[10px] text-cream-dark mt-0.5">{stage.sub}</div>
                      </motion.div>
                    );
                  })}
                </div>
              );
            })()}
          </div>

          {/* Real Customer Info + Itemized Manifest */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Customer & Delivery Details */}
            <div className="md:col-span-5 p-6 rounded-3xl bg-surface border border-surface-border shadow-card3d space-y-5">
              <h3 className="text-sm font-black font-display text-cream uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                <span>Customer & Delivery Info</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-surface-light/60 border border-surface-border space-y-1">
                  <div className="text-[10px] uppercase font-bold text-cream-dark">Customer Name</div>
                  <div className="text-sm font-black text-cream">
                    {activeOrder.deliveryDetails.customerName}
                  </div>
                  {activeOrder.deliveryDetails.phone && (
                    <div className="text-xs text-cream-dark flex items-center gap-1.5 pt-0.5 font-mono">
                      <Phone className="w-3 h-3 text-primary" />
                      <span>{activeOrder.deliveryDetails.phone}</span>
                    </div>
                  )}
                </div>

                <div className="p-3.5 rounded-2xl bg-surface-light/60 border border-surface-border space-y-1">
                  <div className="text-[10px] uppercase font-bold text-cream-dark flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span>Delivery Location</span>
                  </div>
                  <div className="text-sm font-bold text-primary">
                    {activeOrder.deliveryDetails.area || "Area not specified"}
                  </div>
                  <div className="text-xs text-cream leading-relaxed">
                    {activeOrder.deliveryDetails.address || "Address not specified"}
                  </div>
                </div>

                {activeOrder.deliveryDetails.latitude && activeOrder.deliveryDetails.longitude && (
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${activeOrder.deliveryDetails.latitude},${activeOrder.deliveryDetails.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-accent-green/15 hover:bg-accent-green hover:text-white border border-accent-green/30 text-accent-green font-bold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>View Delivery Pin on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Real Ordered Items & Bill */}
            <div className="md:col-span-7 p-6 rounded-3xl bg-surface border border-surface-border shadow-card3d flex flex-col justify-between space-y-5">
              <div>
                <h3 className="text-sm font-black font-display text-cream uppercase tracking-wider mb-4">
                  Ordered Items ({activeOrder.items.length})
                </h3>
                <div className="space-y-3">
                  {activeOrder.items.map((item, idx) => (
                    <div
                      key={item.cartItemId || idx}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-surface-light/60 border border-surface-border"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.product?.image || "/pizza-hero.png"}
                          alt={item.product?.name || "Item"}
                          className="w-12 h-12 rounded-xl object-cover border border-surface-border flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-cream truncate">
                            {item.quantity}x {item.product?.name || "Capital Piza Item"}
                          </div>
                          <div className="text-[10px] text-cream-dark">
                            Rs. {item.unitPrice} each
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-black text-cream whitespace-nowrap">
                        Rs. {item.totalPrice}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-surface-border space-y-1.5 text-xs">
                <div className="flex justify-between text-cream-dark">
                  <span>Subtotal</span>
                  <span>Rs. {activeOrder.subtotal}</span>
                </div>
                <div className="flex justify-between text-cream-dark">
                  <span>Delivery Fee</span>
                  <span>Rs. {activeOrder.deliveryFee}</span>
                </div>
                {activeOrder.discount > 0 && (
                  <div className="flex justify-between text-accent-green font-semibold">
                    <span>Discount</span>
                    <span>-Rs. {activeOrder.discount}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2 border-t border-surface-border">
                  <span className="font-bold text-cream">
                    Total ({activeOrder.paymentMethod.toUpperCase()})
                  </span>
                  <span className="text-2xl font-black font-display text-primary">
                    Rs. {activeOrder.totalAmount}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
