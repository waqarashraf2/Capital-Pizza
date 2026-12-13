"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Bike,
  Home,
  Phone,
  MessageSquare,
  Receipt,
  MapPin,
  Flame,
  ExternalLink,
  Navigation
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { OrderStatus } from "@/types";

const STAGES: { id: OrderStatus; label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "received", label: "Order Received", sub: "Verified & sent to tandoor/oven", icon: CheckCircle2 },
  { id: "cooking", label: "In Stone Oven", sub: "Baking fresh at 800°F", icon: Flame },
  { id: "dispatched", label: "Out For Delivery", sub: "Rider on the way to your house", icon: Bike },
  { id: "delivered", label: "Delivered!", sub: "Enjoy your Capital Pizza feast", icon: Home },
];

export const OrderTrackingView: React.FC = () => {
  const {
    orders,
    activeTrackingOrderId,
    updateOrderStatus,
    openReceiptModal,
    setIsWhatsAppOpen,
    setViewMode,
  } = useStore();

  const [etaMinutes, setEtaMinutes] = useState(20);

  const activeOrder = orders.find((o) => o.id === activeTrackingOrderId) || orders[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setEtaMinutes((prev) => (prev > 3 ? prev - 1 : 15));
    }, 45000);
    return () => clearInterval(timer);
  }, []);

  if (!activeOrder) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h3 className="text-xl font-bold text-cream mb-2">No Active Order Found</h3>
        <p className="text-sm text-cream-dark mb-4">Please place an order from Capital Pizza menu first.</p>
        <button
          onClick={() => setViewMode("storefront")}
          className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-xs shadow-glow"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  const currentStageIndex =
    activeOrder.status === "received"
      ? 0
      : activeOrder.status === "cooking"
      ? 1
      : activeOrder.status === "ready"
      ? 1.5
      : activeOrder.status === "dispatched"
      ? 2
      : 3;

  const googleMapsRiderUrl = `https://www.google.com/maps/dir/?api=1&destination=${activeOrder.deliveryDetails.latitude},${activeOrder.deliveryDetails.longitude}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Tracking Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-surface border border-surface-border shadow-luxury relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs uppercase tracking-wider font-bold text-crust">
              Capital Pizza Live Telemetry (لائیو ٹریکنگ)
            </span>
            <span className="px-2 py-0.5 rounded-full bg-accent-green/20 text-accent-green text-[10px] font-bold border border-accent-green/30 animate-pulse">
              LIVE GPS ACTIVE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-display text-cream">
            Order {activeOrder.orderNumber}
          </h1>
          <p className="text-xs text-cream-dark mt-1">
            Outlet: <b className="text-cream">Main Adda Naya Lahore, Jhang Road</b> • Estimated Delivery: <b className="text-crust">{etaMinutes} mins</b>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={googleMapsRiderUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl bg-accent-teal/20 hover:bg-accent-teal/30 border border-accent-teal/40 text-accent-teal text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Navigation className="w-4 h-4 text-accent-teal" />
            Open Location in Google Maps
          </a>

          <button
            onClick={() => openReceiptModal(activeOrder)}
            className="px-4 py-2.5 rounded-xl bg-surface-light hover:bg-surface-border border border-surface-border text-cream text-xs font-semibold flex items-center gap-2 transition"
          >
            <Receipt className="w-4 h-4 text-crust" />
            Thermal POS Receipt
          </button>

          <button
            onClick={() => setIsWhatsAppOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-accent-green hover:brightness-110 text-white text-xs font-bold flex items-center gap-2 shadow-glow transition"
          >
            <MessageSquare className="w-4 h-4" />
            WhatsApp Live Chat
          </button>
        </div>
      </div>

      {/* Animated Pipeline Stage Tracker */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface border border-surface-border">
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-6 left-6 right-6 h-1 bg-surface-light hidden sm:block">
            <motion.div
              className="h-full bg-gradient-to-r from-primary via-crust to-accent-green"
              initial={{ width: "0%" }}
              animate={{
                width: `${(currentStageIndex / 3) * 100}%`,
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative z-10">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isCompleted = idx <= currentStageIndex;
              const isCurrent = Math.floor(currentStageIndex) === idx;

              return (
                <div key={stage.id} className="flex sm:flex-col items-center gap-4 sm:gap-3 text-left sm:text-center">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                      isCurrent
                        ? "bg-primary text-white shadow-glow ring-4 ring-primary/30 scale-110"
                        : isCompleted
                        ? "bg-accent-green text-white"
                        : "bg-surface-light border border-surface-border text-cream-dark/60"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${isCompleted ? "text-cream" : "text-cream-dark"}`}>
                      {stage.label}
                    </h4>
                    <p className="text-xs text-cream-dark">{stage.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Demo Simulator Controls */}
        <div className="mt-8 pt-6 border-t border-surface-border flex flex-wrap items-center justify-between gap-3 text-xs bg-surface-light/30 -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 p-4 rounded-b-3xl">
          <span className="text-cream-dark font-medium">
            🧪 Demo Status Progression (Simulate Kitchen & Rider live in Naya Lahore):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(["received", "cooking", "ready", "dispatched", "delivered"] as OrderStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => updateOrderStatus(activeOrder.id, status)}
                className={`px-3 py-1.5 rounded-lg font-semibold uppercase text-[10px] transition ${
                  activeOrder.status === status
                    ? "bg-primary text-white shadow-glow"
                    : "bg-surface hover:bg-surface-border text-cream-dark"
                }`}
              >
                Set: {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Rider / Delivery Profile */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-surface border border-surface-border space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold font-display text-cream">Capital Delivery Fleet (رائیڈر)</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-semibold">
              Express Thermal Box
            </span>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-light/60 border border-surface-border">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-crust flex items-center justify-center text-white font-bold text-lg shadow-glow">
              MR
            </div>
            <div className="flex-1">
              <div className="font-bold text-cream text-sm">{activeOrder.riderName || "Muhammad Rizwan"}</div>
              <div className="text-xs text-cream-dark">Capital Pizza Fleet Captain • 4.95 ★</div>
              <div className="text-[11px] text-accent-green font-medium mt-0.5">
                🛵 Honda CD-70 Thermal Hot Box
              </div>
            </div>
          </div>

          {/* Contact Rider & Direct Map Navigation */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${activeOrder.riderPhone || "+923027894561"}`}
                className="py-2.5 px-3 rounded-xl bg-surface-light hover:bg-surface-border text-cream text-xs font-semibold flex items-center justify-center gap-2 border border-surface-border transition"
              >
                <Phone className="w-4 h-4 text-crust" />
                Call Rider
              </a>
              <button
                onClick={() => setIsWhatsAppOpen(true)}
                className="py-2.5 px-3 rounded-xl bg-surface-light hover:bg-surface-border text-cream text-xs font-semibold flex items-center justify-center gap-2 border border-surface-border transition"
              >
                <MessageSquare className="w-4 h-4 text-accent-green" />
                WhatsApp Rider
              </button>
            </div>

            {/* Rider GPS Direct Route Button */}
            <a
              href={googleMapsRiderUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-accent-teal/20 hover:bg-accent-teal/30 border border-accent-teal/40 text-accent-teal text-xs font-bold flex items-center justify-center gap-2 transition shadow-sm"
            >
              <Navigation className="w-4 h-4" />
              Navigate Rider to House in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Destination */}
          <div className="space-y-2 pt-2 border-t border-surface-border text-xs">
            <div className="text-cream-dark font-medium flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              Customer Delivery Address
            </div>
            <div className="text-cream font-semibold">{activeOrder.deliveryDetails.address}</div>
            <div className="text-crust font-medium text-[11px]">{activeOrder.deliveryDetails.area}</div>
            <div className="text-cream-dark text-[10px] font-mono">
              GPS Coordinates: [{activeOrder.deliveryDetails.latitude}, {activeOrder.deliveryDetails.longitude}]
            </div>
          </div>
        </div>

        {/* Order Items Breakdown */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-surface border border-surface-border flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold font-display text-cream mb-4">
              Itemized Manifest ({activeOrder.items.length} Items)
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {activeOrder.items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="p-3 rounded-2xl bg-surface-light/40 border border-surface-border flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                    />
                    <div>
                      <div className="font-bold text-cream">
                        {item.quantity}x {item.product.name}
                      </div>
                      {item.customization && (
                        <div className="text-[11px] text-crust">
                          {item.customization.size?.toUpperCase()} • {item.customization.crust}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="font-bold text-cream font-display text-sm">
                    Rs. {item.totalPrice}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Receipt Financial Totals */}
          <div className="mt-6 pt-4 border-t border-surface-border space-y-1.5 text-xs text-cream-dark">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-cream">Rs. {activeOrder.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee (Naya Lahore)</span>
              <span className="text-cream">Rs. {activeOrder.deliveryFee}</span>
            </div>
            {activeOrder.discount > 0 && (
              <div className="flex justify-between text-accent-green font-semibold">
                <span>Discount ({activeOrder.couponCode})</span>
                <span>-Rs. {activeOrder.discount}</span>
              </div>
            )}
            <div className="pt-2 border-t border-surface-border flex justify-between items-center text-sm font-bold text-cream">
              <span>Total Payable ({activeOrder.paymentMethod.toUpperCase()})</span>
              <span className="text-2xl font-display text-crust font-black">
                Rs. {activeOrder.totalAmount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
