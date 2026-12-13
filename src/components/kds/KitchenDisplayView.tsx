"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Volume2,
  VolumeX,
  Flame,
  Clock,
  CheckCircle2,
  Bike,
  Plus,
  Receipt,
  Search,
  AlertCircle,
  Sparkles,
  ChevronRight,
  RotateCcw
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { playOrderChime } from "@/utils/sound";
import { Order, OrderStatus } from "@/types";

const COLUMNS: { id: OrderStatus; title: string; color: string; bg: string }[] = [
  { id: "received", title: "New Orders", color: "text-amber-400", bg: "border-amber-500/30" },
  { id: "cooking", title: "In Oven (Cooking)", color: "text-primary", bg: "border-primary/30" },
  { id: "ready", title: "Ready / Packed", color: "text-accent-green", bg: "border-accent-green/30" },
  { id: "dispatched", title: "Dispatched", color: "text-accent-teal", bg: "border-accent-teal/30" },
];

export const KitchenDisplayView: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    soundAlertsEnabled,
    toggleSoundAlerts,
    openReceiptModal,
  } = useStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Update timer tick every 10s
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  const handleStatusChange = (orderId: string, nextStatus: OrderStatus) => {
    updateOrderStatus(orderId, nextStatus);
    if (soundAlertsEnabled) {
      playOrderChime();
    }
  };

  const filteredOrders = orders.filter((o) =>
    o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.deliveryDetails.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getElapsedTimeMins = (createdAt: string) => {
    const diff = Math.floor((currentTime - new Date(createdAt).getTime()) / 60000);
    return Math.max(0, diff);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top KDS Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-surface border border-surface-border shadow-luxury">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-display text-cream">
                Live Kitchen Display System (KDS)
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-accent-green/20 text-accent-green text-[10px] font-bold">
                ONLINE
              </span>
            </div>
            <p className="text-xs text-cream-dark">
              Real-time stone oven queue & expedite management
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-cream-dark absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search order # or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-2 text-xs bg-surface-light border border-surface-border rounded-xl text-cream placeholder:text-cream-dark/50 focus:outline-none focus:border-primary"
            />
          </div>

          {/* Sound Alert Toggle */}
          <button
            onClick={toggleSoundAlerts}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition ${
              soundAlertsEnabled
                ? "bg-accent-green/15 border-accent-green/40 text-accent-green"
                : "bg-surface-light border-surface-border text-cream-dark"
            }`}
          >
            {soundAlertsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            {soundAlertsEnabled ? "Chimes ON" : "Chimes Muted"}
          </button>
        </div>
      </div>

      {/* Kanban Board 4-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map((col) => {
          const colOrders = filteredOrders.filter((o) => o.status === col.id);

          return (
            <div
              key={col.id}
              className={`rounded-2xl bg-surface/80 border ${col.bg} flex flex-col min-h-[600px] shadow-lg`}
            >
              {/* Column Header */}
              <div className="p-4 border-b border-surface-border flex items-center justify-between bg-surface-light/30 rounded-t-2xl">
                <div className="flex items-center gap-2">
                  <span className={`font-bold font-display text-sm ${col.color}`}>
                    {col.title}
                  </span>
                  <span className="w-5 h-5 rounded-full bg-surface-light border border-surface-border text-[11px] font-bold text-cream flex items-center justify-center">
                    {colOrders.length}
                  </span>
                </div>
              </div>

              {/* Order Cards List */}
              <div className="p-3 space-y-3 flex-1 overflow-y-auto max-h-[70vh]">
                {colOrders.length === 0 ? (
                  <div className="h-40 flex flex-col items-center justify-center text-cream-dark/40 text-xs">
                    No orders in this stage
                  </div>
                ) : (
                  colOrders.map((order) => {
                    const elapsed = getElapsedTimeMins(order.createdAt);
                    const isUrgent = elapsed > 20;
                    const isWarning = elapsed > 12;

                    return (
                      <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-3.5 rounded-xl bg-surface-light border border-surface-border hover:border-cream-dark/30 transition shadow space-y-3"
                      >
                        {/* Card Header */}
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-black text-cream text-sm font-display">
                                {order.orderNumber}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface border border-surface-border text-cream-dark uppercase font-semibold">
                                {order.orderType}
                              </span>
                            </div>
                            <div className="text-xs text-cream font-medium mt-0.5">
                              {order.deliveryDetails.customerName}
                            </div>
                          </div>

                          {/* Elapsed Age Timer */}
                          <div
                            className={`flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-bold ${
                              isUrgent
                                ? "bg-primary/20 text-primary border border-primary/40 animate-pulse"
                                : isWarning
                                ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                                : "bg-accent-green/20 text-accent-green"
                            }`}
                          >
                            <Clock className="w-3 h-3" />
                            <span>{elapsed}m ago</span>
                          </div>
                        </div>

                        {/* Card Line Items */}
                        <div className="space-y-1.5 text-xs pt-1 border-t border-surface-border/60">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="bg-surface/60 p-2 rounded-lg">
                              <div className="font-bold text-cream">
                                {item.quantity}x {item.product.name}
                              </div>
                              {item.customization && (
                                <div className="text-[10px] text-crust mt-0.5 space-y-0.5">
                                  <div>
                                    {item.customization.size?.toUpperCase()} • {item.customization.crust}
                                  </div>
                                  {item.customization.toppings.length > 0 && (
                                    <div className="text-cream-dark">
                                      + {item.customization.toppings
                                        .map((t) => `${t.toppingId} (${t.portion})`)
                                        .join(", ")}
                                    </div>
                                  )}
                                  {item.customization.specialInstructions && (
                                    <div className="text-amber-300 font-semibold bg-amber-500/10 p-1 rounded mt-1">
                                      ⚠️ Note: &quot;{item.customization.specialInstructions}&quot;
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Card Actions & Transition Buttons */}
                        <div className="flex items-center justify-between pt-2 border-t border-surface-border/60">
                          <button
                            onClick={() => openReceiptModal(order)}
                            className="text-xs text-cream-dark hover:text-white flex items-center gap-1"
                          >
                            <Receipt className="w-3.5 h-3.5" />
                            Receipt
                          </button>

                          {col.id === "received" && (
                            <button
                              onClick={() => handleStatusChange(order.id, "cooking")}
                              className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-glow flex items-center gap-1 transition"
                            >
                              <Flame className="w-3.5 h-3.5" />
                              Start Baking
                            </button>
                          )}

                          {col.id === "cooking" && (
                            <button
                              onClick={() => handleStatusChange(order.id, "ready")}
                              className="px-3 py-1.5 rounded-lg bg-accent-green hover:brightness-110 text-white text-xs font-bold shadow-glow flex items-center gap-1 transition"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Mark Ready
                            </button>
                          )}

                          {col.id === "ready" && (
                            <button
                              onClick={() => handleStatusChange(order.id, "dispatched")}
                              className="px-3 py-1.5 rounded-lg bg-accent-teal hover:brightness-110 text-white text-xs font-bold shadow-glow flex items-center gap-1 transition"
                            >
                              <Bike className="w-3.5 h-3.5" />
                              Dispatch Rider
                            </button>
                          )}

                          {col.id === "dispatched" && (
                            <button
                              onClick={() => handleStatusChange(order.id, "delivered")}
                              className="px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-border text-cream text-xs font-bold border border-surface-border flex items-center gap-1 transition"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-accent-green" />
                              Complete
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
