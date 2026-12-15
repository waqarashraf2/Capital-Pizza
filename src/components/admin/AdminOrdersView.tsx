"use client";

import React, { useState } from "react";
import {
  Search,
  Receipt,
  Navigation,
  Phone,
  Clock,
  CheckCircle2,
  Bike,
  Flame,
  Filter,
  ExternalLink
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { OrderStatus } from "@/types";

export const AdminOrdersView: React.FC = () => {
  const { orders, updateOrderStatus, openReceiptModal } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.deliveryDetails.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.deliveryDetails.phone.includes(searchQuery) ||
      order.deliveryDetails.address.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by order #, customer name, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
          />
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(["all", "received", "cooking", "ready", "dispatched", "delivered"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 text-xs font-semibold rounded-xl whitespace-nowrap uppercase tracking-wider text-[10px] transition ${
                statusFilter === status
                  ? "bg-primary text-white shadow-glow"
                  : "bg-surface text-cream-dark hover:bg-surface-light border border-surface-border"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-3xl bg-surface border border-surface-border overflow-hidden shadow-luxury">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-light/80 text-cream-dark uppercase text-[10px] tracking-wider border-b border-surface-border">
              <tr>
                <th className="p-4">Order Details</th>
                <th className="p-4">Customer & Location</th>
                <th className="p-4">Items Manifest</th>
                <th className="p-4">Payment & Amount</th>
                <th className="p-4">Current Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-cream-dark">
                    No orders found matching your search.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${order.deliveryDetails.latitude},${order.deliveryDetails.longitude}`;

                  return (
                    <tr key={order.id} className="hover:bg-surface-light/30 transition">
                      {/* Order Info */}
                      <td className="p-4 align-top">
                        <div className="font-bold text-cream font-display text-sm">
                          {order.orderNumber}
                        </div>
                        <div className="text-[11px] text-crust font-medium uppercase mt-0.5">
                          [{order.orderType}]
                        </div>
                        <div className="text-[10px] text-cream-dark mt-1">
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </td>

                      {/* Customer & Address */}
                      <td className="p-4 align-top max-w-xs">
                        <div className="font-bold text-cream">{order.deliveryDetails.customerName}</div>
                        <div className="text-[11px] text-cream-dark font-mono mt-0.5">
                          📞 {order.deliveryDetails.phone}
                        </div>
                        <div className="text-[11px] text-cream-muted mt-1 leading-snug">
                          {order.deliveryDetails.address}
                        </div>
                        <div className="text-[10px] text-crust font-semibold mt-0.5">
                          {order.deliveryDetails.area}
                        </div>
                      </td>

                      {/* Line Items */}
                      <td className="p-4 align-top max-w-xs">
                        <div className="space-y-1">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="text-xs">
                              <span className="font-bold text-cream">
                                {item.quantity}x {item.product.name}
                              </span>
                              {item.customization && (
                                <div className="text-[10px] text-cream-dark">
                                  ({item.customization.size} • {item.customization.crust})
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="p-4 align-top">
                        <div className="font-black text-sm text-cream font-display">
                          Rs. {order.totalAmount}
                        </div>
                        <div className="text-[10px] uppercase font-bold text-accent-green mt-0.5">
                          {order.paymentMethod} • {order.isPaid ? "Paid" : "Cash on Arrival"}
                        </div>
                      </td>

                      {/* Status Dropdown */}
                      <td className="p-4 align-top">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border focus:outline-none ${
                            order.status === "received"
                              ? "bg-amber-500/20 text-amber-600 border-amber-500/40"
                              : order.status === "cooking"
                              ? "bg-primary/20 text-primary border-primary/40"
                              : order.status === "ready"
                              ? "bg-accent-green/20 text-accent-green border-accent-green/40"
                              : order.status === "dispatched"
                              ? "bg-accent-teal/20 text-accent-teal border-accent-teal/40"
                              : "bg-surface-light text-cream-dark border-surface-border"
                          }`}
                        >
                          <option value="received">Received</option>
                          <option value="cooking">Cooking (Oven)</option>
                          <option value="ready">Ready / Packed</option>
                          <option value="dispatched">Dispatched</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="p-4 align-top text-right space-y-1.5">
                        <button
                          onClick={() => openReceiptModal(order)}
                          className="px-3 py-1.5 rounded-lg bg-surface-light hover:bg-surface-border text-cream text-[11px] font-semibold flex items-center gap-1 ml-auto border border-surface-border transition"
                        >
                          <Receipt className="w-3.5 h-3.5 text-crust" />
                          Receipt
                        </button>

                        <a
                          href={googleMapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-accent-teal/15 hover:bg-accent-teal/25 text-accent-teal text-[11px] font-bold flex items-center gap-1 ml-auto border border-accent-teal/30 transition"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          Rider Map
                        </a>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
