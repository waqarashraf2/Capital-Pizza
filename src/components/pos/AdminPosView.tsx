"use client";

import React, { useState } from "react";
import {
  Store,
  Plus,
  Minus,
  Trash2,
  Receipt,
  CreditCard,
  Banknote,
  Search,
  CheckCircle2,
  Flame,
  Printer,
  Sparkles,
  ShoppingBag,
  MapPin
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { PRODUCTS, CATEGORIES, RESTAURANT_INFO } from "@/data/menu";
import { Product, CartItem, Order } from "@/types";

export const AdminPosView: React.FC = () => {
  const {
    products,
    orders,
    openReceiptModal,
  } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [ticketItems, setTicketItems] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState("Counter Walk-In");
  const [tableNumber, setTableNumber] = useState("Table #1");

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "all" || p.categoryId === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddItemToTicket = (product: Product) => {
    const existing = ticketItems.find((i) => i.productId === product.id && !i.customization);
    if (existing) {
      setTicketItems(
        ticketItems.map((i) =>
          i.cartItemId === existing.cartItemId
            ? { ...i, quantity: i.quantity + 1, totalPrice: (i.quantity + 1) * i.unitPrice }
            : i
        )
      );
    } else {
      const newItem: CartItem = {
        cartItemId: `pos-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        productId: product.id,
        product,
        quantity: 1,
        unitPrice: product.basePrice,
        totalPrice: product.basePrice,
      };
      setTicketItems([...ticketItems, newItem]);
    }
  };

  const handleUpdateTicketQty = (cartItemId: string, delta: number) => {
    setTicketItems(
      ticketItems
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0
              ? { ...item, quantity: newQty, totalPrice: newQty * item.unitPrice }
              : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const ticketSubtotal = ticketItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const ticketTotal = ticketSubtotal;

  const handleCheckoutTicket = (paymentMethod: "cod" | "card") => {
    if (ticketItems.length === 0) return;

    const newOrder: Order = {
      id: `ord-pos-${Date.now()}`,
      orderNumber: `#CP-${Math.floor(1000 + Math.random() * 9000)}`,
      orderType: "takeaway",
      status: "cooking",
      items: [...ticketItems],
      subtotal: ticketSubtotal,
      tax: 0,
      deliveryFee: 0,
      discount: 0,
      totalAmount: ticketTotal,
      paymentMethod,
      isPaid: true,
      deliveryDetails: {
        customerName,
        phone: "0300-WALK-IN",
        email: "counter@capitalpizza.pk",
        address: `Dine-In / Counter [${tableNumber}]`,
        area: "Main Adda Naya Lahore Outlet",
        latitude: RESTAURANT_INFO.coords.lat,
        longitude: RESTAURANT_INFO.coords.lng,
      },
      createdAt: new Date().toISOString(),
      estimatedDeliveryTime: "10-15 mins",
    };

    useStore.setState((state) => ({
      orders: [newOrder, ...state.orders],
      selectedReceiptOrder: newOrder,
      isReceiptModalOpen: true,
    }));

    setTicketItems([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-surface border border-surface-border shadow-luxury">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-crust/10 border border-crust/20 text-crust">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-display text-cream">
                Capital Pizza POS Terminal
              </h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-green/20 text-accent-green font-bold border border-accent-green/30">
                Naya Lahore Counter Active
              </span>
            </div>
            <p className="text-xs text-cream-dark">
              Fast counter ticketing, dine-in billing, and 80mm thermal receipt printing
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-xl bg-surface-light border border-surface-border text-cream">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          Main Adda Outlet • Cashier: <b className="text-crust">Master Counter</b>
        </div>
      </div>

      {/* POS Grid: Catalog on Left, Live Ticket on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Product Matrix */}
        <div className="lg:col-span-8 space-y-4">
          {/* Categories & Search */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-cream-dark absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search menu item..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
              />
            </div>

            {/* Category Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition ${
                  selectedCategory === "all"
                    ? "bg-primary text-white shadow-glow"
                    : "bg-surface text-cream-dark hover:bg-surface-light"
                }`}
              >
                All Items
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition ${
                    selectedCategory === cat.id
                      ? "bg-primary text-white shadow-glow"
                      : "bg-surface text-cream-dark hover:bg-surface-light"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Quick Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[620px] overflow-y-auto pr-1">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => handleAddItemToTicket(product)}
                className="p-3 rounded-2xl bg-surface border border-surface-border hover:border-crust cursor-pointer transition flex flex-col justify-between group shadow"
              >
                <div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-24 rounded-xl object-cover mb-2 group-hover:scale-105 transition-transform"
                  />
                  <div className="font-bold text-cream text-xs line-clamp-1">{product.name}</div>
                  <div className="text-[10px] text-cream-dark line-clamp-1 mt-0.5">
                    {product.description}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-surface-border/60">
                  <span className="font-bold font-display text-sm text-crust">
                    Rs. {product.basePrice}
                  </span>
                  <div className="p-1 rounded-lg bg-surface-light group-hover:bg-primary group-hover:text-white text-cream-dark transition">
                    <Plus className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Live Cashier Ticket */}
        <div className="lg:col-span-4 p-5 rounded-3xl bg-surface border border-surface-border shadow-luxury flex flex-col justify-between h-[680px]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-surface-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h3 className="font-bold font-display text-cream text-base">Counter Ticket</h3>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-surface-light border border-surface-border text-cream-dark">
                {ticketItems.length} items
              </span>
            </div>

            {/* Guest Details */}
            <div className="grid grid-cols-2 gap-2 my-3">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Guest Name"
                className="px-2.5 py-1.5 text-xs bg-surface-light border border-surface-border rounded-lg text-cream"
              />
              <input
                type="text"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="Table / Station"
                className="px-2.5 py-1.5 text-xs bg-surface-light border border-surface-border rounded-lg text-cream"
              />
            </div>

            {/* Ticket Items List */}
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {ticketItems.length === 0 ? (
                <div className="h-44 flex flex-col items-center justify-center text-cream-dark/50 text-xs text-center">
                  Tap items on the left to add to cashier ticket
                </div>
              ) : (
                ticketItems.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="p-2.5 rounded-xl bg-surface-light border border-surface-border flex items-center justify-between text-xs"
                  >
                    <div className="flex-1 min-w-0 pr-2">
                      <div className="font-bold text-cream truncate">{item.product.name}</div>
                      <div className="text-[10px] text-cream-dark">Rs. {item.unitPrice} ea</div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleUpdateTicketQty(item.cartItemId, -1)}
                        className="p-1 rounded bg-surface border border-surface-border text-cream-dark hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-cream px-1">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateTicketQty(item.cartItemId, 1)}
                        className="p-1 rounded bg-surface border border-surface-border text-cream-dark hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="font-bold text-cream font-display min-w-[60px] text-right pl-2">
                      Rs. {item.totalPrice}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Ticket Footer & Payment */}
          <div className="space-y-3 pt-3 border-t border-surface-border">
            <div className="space-y-1 text-xs text-cream-dark">
              <div className="flex justify-between items-center text-sm font-bold text-cream pt-1">
                <span>Total Amount Due</span>
                <span className="text-2xl font-display text-crust font-black">
                  Rs. {ticketTotal}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                disabled={ticketItems.length === 0}
                onClick={() => handleCheckoutTicket("cod")}
                className="py-3 px-3 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-40 text-white font-bold text-xs shadow-glow flex items-center justify-center gap-1.5 transition"
              >
                <Banknote className="w-4 h-4" />
                Cash Paid
              </button>

              <button
                disabled={ticketItems.length === 0}
                onClick={() => handleCheckoutTicket("card")}
                className="py-3 px-3 rounded-xl bg-surface-light hover:bg-surface-border disabled:opacity-40 text-cream border border-surface-border font-bold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <CreditCard className="w-4 h-4 text-crust" />
                Card / Digital
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
