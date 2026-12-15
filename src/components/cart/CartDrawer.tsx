"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Clock,
  Bike,
  Store,
  Tag,
  Check
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { TOPPING_OPTIONS, CRUST_OPTIONS, SIZE_OPTIONS } from "@/data/menu";

export const CartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    orderType,
    setOrderType,
    getCartSubtotal,
    getCartTax,
    getDeliveryFee,
    getCartTotal,
    appliedCoupon,
    couponDiscount,
    applyCoupon,
    removeCoupon,
    setIsCheckoutModalOpen,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const res = applyCoupon(couponInput.trim());
    setCouponMessage({ text: res.message, isError: !res.success });
    if (res.success) {
      setCouponInput("");
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    setIsCheckoutModalOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartDrawerOpen(false)}
            className="absolute inset-0 bg-[#1E1714]/45 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-surface border-l border-surface-border flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-surface-border bg-surface flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold font-display text-cream text-lg">Your Feast Bag</h3>
                    <p className="text-xs text-cream-dark">{cart.length} unique items</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {cart.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-xs text-primary hover:underline px-2 py-1"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="p-2 rounded-xl text-cream-dark hover:text-white hover:bg-surface-light transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Delivery vs Takeaway Switcher */}
              <div className="p-4 bg-surface-light/40 border-b border-surface-border">
                <div className="grid grid-cols-2 gap-2 bg-surface p-1 rounded-xl border border-surface-border">
                  <button
                    onClick={() => setOrderType("delivery")}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition ${
                      orderType === "delivery"
                        ? "bg-primary text-white shadow-glow"
                        : "text-cream-dark hover:text-white"
                    }`}
                  >
                    <Bike className="w-4 h-4" />
                    Delivery (25-35m)
                  </button>
                  <button
                    onClick={() => setOrderType("takeaway")}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition ${
                      orderType === "takeaway"
                        ? "bg-primary text-white shadow-glow"
                        : "text-cream-dark hover:text-white"
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    Takeaway (15-20m)
                  </button>
                </div>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-cream-dark">
                    <div className="w-16 h-16 rounded-full bg-surface-light border border-surface-border flex items-center justify-center mb-4 text-cream-dark/60">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h4 className="text-cream font-bold text-base mb-1">Your cart is empty</h4>
                    <p className="text-xs max-w-xs text-cream-dark mb-4">
                      Explore our artisan pizzas, double smash burgers, and loaded cheesy sides!
                    </p>
                    <button
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-glow"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  cart.map((item) => {
                    const customSize = item.customization
                      ? SIZE_OPTIONS.find((s) => s.id === item.customization?.size)?.name
                      : null;
                    const customCrust = item.customization
                      ? CRUST_OPTIONS.find((c) => c.id === item.customization?.crust)?.name
                      : null;

                    return (
                      <div
                        key={item.cartItemId}
                        className="p-3.5 rounded-xl bg-surface border border-surface-border flex flex-col gap-2.5"
                      >
                        <div className="flex gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <h5 className="font-bold text-cream text-xs truncate">
                                {item.product.name}
                              </h5>
                              <button
                                onClick={() => removeFromCart(item.cartItemId)}
                                className="text-cream-dark hover:text-primary transition p-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-primary font-bold text-xs mt-0.5">
                              Rs. {item.unitPrice} each
                            </div>

                            {/* Pizza Customization Details */}
                            {item.customization && (
                              <div className="mt-1 text-[11px] text-cream-dark space-y-0.5">
                                <div>
                                  <span className="text-crust font-medium">{customSize}</span> •{" "}
                                  <span>{customCrust}</span>
                                </div>
                                {item.customization.toppings.length > 0 && (
                                  <div className="line-clamp-1 text-[10px] text-cream-muted">
                                    + {item.customization.toppings
                                      .map((t) => {
                                        const opt = TOPPING_OPTIONS.find((o) => o.id === t.toppingId);
                                        return `${opt?.name} (${t.portion})`;
                                      })
                                      .join(", ")}
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Combo details */}
                            {item.comboSelections && (
                              <div className="mt-1 text-[10px] text-crust">
                                Includes: {item.comboSelections.length} Selected Bundle Items
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Quantity and Line Total */}
                        <div className="flex items-center justify-between pt-2 border-t border-surface-border/60">
                          <div className="flex items-center gap-2 bg-surface-light rounded-lg p-1 border border-surface-border">
                            <button
                              onClick={() => updateCartQuantity(item.cartItemId, item.quantity - 1)}
                              className="p-1 rounded text-cream-dark hover:text-white transition"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold text-cream px-1.5 min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.cartItemId, item.quantity + 1)}
                              className="p-1 rounded text-cream-dark hover:text-white transition"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="font-bold text-sm font-display text-cream">
                            Rs. {item.totalPrice}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Drawer Footer / Totals & Checkout */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-surface-border bg-surface space-y-4">
                  {/* Promo Code Input */}
                  <div>
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-accent-green/10 border border-accent-green/30 text-xs">
                        <div className="flex items-center gap-2 text-accent-green font-semibold">
                          <Tag className="w-4 h-4" />
                          <span>Code Applied: <b>{appliedCoupon}</b> (-Rs. {couponDiscount})</span>
                        </div>
                        <button
                          onClick={removeCoupon}
                          className="text-xs text-cream-dark hover:text-white underline"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Promo code (e.g. CAPITAL200)"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          className="flex-1 px-3 py-2 text-xs bg-surface-light border border-surface-border rounded-xl text-cream uppercase placeholder:normal-case placeholder:text-cream-dark/50 focus:outline-none focus:border-primary"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-surface-light hover:bg-surface-border border border-surface-border text-cream text-xs font-bold rounded-xl transition"
                        >
                          Apply
                        </button>
                      </form>
                    )}
                    {couponMessage && (
                      <p
                        className={`text-[11px] mt-1 ${
                          couponMessage.isError ? "text-primary" : "text-accent-green"
                        }`}
                      >
                        {couponMessage.text}
                      </p>
                    )}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 text-xs text-cream-dark">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-cream font-medium">Rs. {getCartSubtotal()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span className="text-cream font-medium">
                        {getDeliveryFee() === 0 ? (
                          <span className="text-accent-green font-bold">FREE</span>
                        ) : (
                          `Rs. ${getDeliveryFee()}`
                        )}
                      </span>
                    </div>
                    {couponDiscount > 0 && (
                      <div className="flex justify-between text-accent-green font-semibold">
                        <span>Discount</span>
                        <span>-Rs. {couponDiscount}</span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-surface-border flex justify-between items-center text-sm font-bold text-cream">
                      <span>Total Amount</span>
                      <span className="text-xl font-display text-crust font-black">
                        Rs. {getCartTotal()}
                      </span>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-[#D62839] hover:from-primary-hover hover:to-primary text-white font-bold font-display text-sm shadow-glow flex items-center justify-center gap-2 transition active:scale-[0.98]"
                  >
                    Proceed to Smart Checkout
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
