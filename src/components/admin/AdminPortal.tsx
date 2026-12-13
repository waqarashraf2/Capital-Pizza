"use client";

import React from "react";
import {
  LayoutDashboard,
  Store,
  Flame,
  Boxes,
  ClipboardList,
  MessageSquare,
  Code,
  LogOut,
  ArrowLeft,
  TrendingUp,
  ShoppingBag,
  Clock,
  CheckCircle2,
  DollarSign,
  MapPin,
  ShieldCheck,
  Bike
} from "lucide-react";
import { useStore, AdminTab } from "@/store/useStore";
import { AdminPosView } from "@/components/pos/AdminPosView";
import { KitchenDisplayView } from "@/components/kds/KitchenDisplayView";
import { InventoryManagerView } from "@/components/inventory/InventoryManagerView";
import { AdminOrdersView } from "@/components/admin/AdminOrdersView";
import { ApiDocsView } from "@/components/api-docs/ApiDocsView";
import { RESTAURANT_INFO } from "@/data/menu";

export const AdminPortal: React.FC = () => {
  const {
    adminUser,
    activeAdminTab,
    setActiveAdminTab,
    adminLogout,
    setViewMode,
    orders,
    products,
    ingredients,
    whatsAppMessages,
  } = useStore();

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const activeCooking = orders.filter((o) => o.status === "cooking").length;
  const outForDelivery = orders.filter((o) => o.status === "dispatched").length;
  const completedOrders = orders.filter((o) => o.status === "delivered").length;

  const sidebarLinks: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { id: "orders", label: "All Customer Orders", icon: ClipboardList },
    { id: "pos", label: "POS Cashier Terminal", icon: Store },
    { id: "kds", label: "Kitchen Display (KDS)", icon: Flame },
    { id: "inventory", label: "Live Stock Manager", icon: Boxes },
    { id: "notifications", label: "WhatsApp Broadcast Log", icon: MessageSquare },
    { id: "api_docs", label: "Laravel 11 REST API", icon: Code },
  ];

  return (
    <div className="min-h-screen bg-[#0C0D11] text-cream flex flex-col">
      {/* Top Admin Navigation Bar */}
      <header className="h-16 bg-[#13141B] border-b border-surface-border px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setViewMode("storefront")}
            className="px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-light border border-surface-border text-cream text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">View Customer Website</span>
          </button>

          <div className="h-5 w-px bg-surface-border" />

          <div className="flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt="Capital Piza"
              className="w-8 h-8 rounded-xl object-cover border border-primary/40"
            />
            <span className="text-sm font-bold font-display text-cream">
              Capital Pizza Portal
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-bold hidden sm:inline">
              Naya Lahore Admin
            </span>
          </div>
        </div>

        {/* Manager Status & Logout */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-bold text-cream">
              {adminUser?.name || "Admin Manager"}
            </div>
            <div className="text-[10px] text-crust">
              Adda Naya Lahore Outlet (Active)
            </div>
          </div>

          <button
            onClick={adminLogout}
            className="p-2 rounded-xl bg-surface hover:bg-primary/20 hover:text-primary text-cream-dark border border-surface-border transition flex items-center gap-1.5 text-xs font-bold"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Grid */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-[#111218] border-b md:border-b-0 md:border-r border-surface-border p-4 space-y-2 flex-shrink-0">
          <div className="text-[10px] uppercase font-bold text-cream-dark px-3 py-1 tracking-wider">
            Management Modules
          </div>

          <nav className="space-y-1">
            {sidebarLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activeAdminTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveAdminTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                    isActive
                      ? "bg-primary text-white shadow-glow"
                      : "text-cream-dark hover:text-white hover:bg-surface-light"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>

                  {item.id === "kds" && activeCooking > 0 && (
                    <span className="w-5 h-5 rounded-full bg-white text-primary text-[10px] font-black flex items-center justify-center">
                      {activeCooking}
                    </span>
                  )}
                  {item.id === "orders" && (
                    <span className="text-[10px] opacity-75">{orders.length}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-6 mt-6 border-t border-surface-border text-xs text-cream-dark space-y-1 px-2">
            <div className="text-[11px] font-bold text-cream">Outlet Information</div>
            <div className="text-[10px]">Adda Naya Lahore, Jhang Road</div>
            <div className="text-[10px] text-accent-green">📞 {RESTAURANT_INFO.phoneFormatted}</div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {/* Tab 1: Overview & Analytics */}
          {activeAdminTab === "overview" && (
            <div className="space-y-8 max-w-7xl mx-auto">
              {/* Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-3xl bg-surface border border-surface-border shadow-luxury space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-cream-dark font-medium">Today&apos;s Revenue</span>
                    <div className="p-2 rounded-xl bg-crust/10 text-crust">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black font-display text-cream">
                    Rs. {totalSales}
                  </div>
                  <div className="text-[10px] text-accent-green font-bold">
                    +18.4% from yesterday
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-surface border border-surface-border shadow-luxury space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-cream-dark font-medium">Baking in Oven (KDS)</span>
                    <div className="p-2 rounded-xl bg-primary/10 text-primary">
                      <Flame className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black font-display text-primary">
                    {activeCooking} Orders
                  </div>
                  <div className="text-[10px] text-cream-dark">
                    800°F Stone Oven Queue
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-surface border border-surface-border shadow-luxury space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-cream-dark font-medium">Out on Delivery</span>
                    <div className="p-2 rounded-xl bg-accent-teal/10 text-accent-teal">
                      <Bike className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black font-display text-accent-teal">
                    {outForDelivery} Orders
                  </div>
                  <div className="text-[10px] text-cream-dark">
                    Riders on Honda CD70
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-surface border border-surface-border shadow-luxury space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-cream-dark font-medium">Total Orders Today</span>
                    <div className="p-2 rounded-xl bg-accent-green/10 text-accent-green">
                      <ShoppingBag className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black font-display text-cream">
                    {orders.length}
                  </div>
                  <div className="text-[10px] text-accent-green font-bold">
                    {completedOrders} Delivered successfully
                  </div>
                </div>
              </div>

              {/* Recent Orders Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold font-display text-cream">
                    Recent Orders (Adda Naya Lahore Outlet)
                  </h2>
                  <button
                    onClick={() => setActiveAdminTab("orders")}
                    className="text-xs text-primary hover:underline font-bold"
                  >
                    View All Orders →
                  </button>
                </div>

                <AdminOrdersView />
              </div>
            </div>
          )}

          {/* Tab 2: Orders Master */}
          {activeAdminTab === "orders" && (
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold font-display text-cream">
                    All Customer Orders ({orders.length})
                  </h1>
                  <p className="text-xs text-cream-dark">
                    Manage status, view customer phone, and trigger Google Maps rider routes
                  </p>
                </div>
              </div>
              <AdminOrdersView />
            </div>
          )}

          {/* Tab 3: POS Terminal */}
          {activeAdminTab === "pos" && <AdminPosView />}

          {/* Tab 4: Kitchen KDS */}
          {activeAdminTab === "kds" && <KitchenDisplayView />}

          {/* Tab 5: Inventory */}
          {activeAdminTab === "inventory" && <InventoryManagerView />}

          {/* Tab 6: Notifications Log */}
          {activeAdminTab === "notifications" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div>
                <h1 className="text-xl font-bold font-display text-cream">
                  Automated WhatsApp Notification Log
                </h1>
                <p className="text-xs text-cream-dark">
                  Live webhook SMS/WhatsApp dispatches sent to customers & riders in Naya Lahore
                </p>
              </div>

              <div className="space-y-3">
                {whatsAppMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-4 rounded-2xl bg-surface border border-surface-border flex items-start gap-3 shadow"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center font-bold text-xs flex-shrink-0">
                      WA
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-cream text-xs uppercase">
                          {msg.sender === "bot" ? "Capital Pizza Bot" : msg.sender === "rider" ? "Rider Rizwan" : "Customer Reply"}
                        </span>
                        <span className="text-[10px] text-cream-dark font-mono">{msg.timestamp}</span>
                      </div>
                      <div className="text-xs text-cream-muted whitespace-pre-line leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 7: Laravel API */}
          {activeAdminTab === "api_docs" && <ApiDocsView />}
        </main>
      </div>
    </div>
  );
};
