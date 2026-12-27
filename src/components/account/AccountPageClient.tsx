"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useStore } from "@/store/useStore";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { AdminLoginModal } from "@/components/admin/AdminLoginModal";
import { ThermalReceiptModal } from "@/components/pos/ThermalReceiptModal";
import {
  User,
  Phone,
  Mail,
  Lock,
  LogOut,
  ShoppingBag,
  Receipt,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export const AccountPageClient: React.FC = () => {
  const {
    customerUser,
    orders,
    myOrderNumbers,
    registerCustomer,
    loginCustomer,
    logoutCustomer,
    syncMyOrders,
    openReceiptModal,
  } = useStore();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    syncMyOrders();
  }, [syncMyOrders]);

  if (!mounted) {
    return <div className="min-h-screen bg-background" />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res =
      mode === "login"
        ? await loginCustomer(identifier, password)
        : await registerCustomer({
            name,
            phone: phone.trim() || undefined,
            email: email.trim() || undefined,
            password,
          });
    setLoading(false);
    if (!res.ok) {
      setError(res.message || "Authentication fail ho gayi.");
    }
  };

  const myOrders = orders.filter((o) => myOrderNumbers.includes(o.orderNumber));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10">
        {!customerUser ? (
          <div className="max-w-md mx-auto bg-surface border border-surface-border rounded-3xl p-6 sm:p-8 shadow-card3d space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-2xl overflow-hidden border-2 border-primary/30 shadow-md">
                <img src="/logo.jpg" alt="Capital Piza" className="w-full h-full object-cover" />
              </div>
              <h1 className="text-2xl font-black font-display text-cream">
                {mode === "login" ? "Customer Login" : "Create Free Account"}
              </h1>
              <p className="text-xs text-cream-dark">
                Apne mobile number ya Gmail se login karein taake sirf aapke private orders har device par show hon.
              </p>
            </div>

            {/* Login / Register Toggle */}
            <div className="grid grid-cols-2 p-1 rounded-2xl bg-surface-light border border-surface-border">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                }}
                className={`py-2 rounded-xl text-xs font-bold transition ${
                  mode === "login" ? "bg-white text-primary shadow-sm" : "text-cream-dark"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError(null);
                }}
                className={`py-2 rounded-xl text-xs font-bold transition ${
                  mode === "register" ? "bg-white text-primary shadow-sm" : "text-cream-dark"
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" ? (
                <>
                  <div>
                    <label className="text-[11px] font-bold text-cream-dark block mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Waqar Ashraf"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-cream-dark block mb-1">
                      Mobile Number (Optional if using Email)
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="e.g. 0300-1234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-cream-dark block mb-1">
                      Gmail / Email (Optional if using Mobile)
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="e.g. you@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <label className="text-[11px] font-bold text-cream-dark block mb-1">
                    Mobile Number or Email
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="0300-1234567 or you@gmail.com"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold text-cream-dark block mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {error && (
                <div className="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-black text-xs shadow-glow transition active:scale-95 disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : mode === "login"
                  ? "Sign In to My Account"
                  : "Create Free Account"}
              </button>
            </form>

            {/* Google Sign-In Ready Slot */}
            <div className="pt-4 border-t border-surface-border text-center space-y-2">
              <button
                type="button"
                onClick={() =>
                  setError(
                    "Google Sign-In ke liye server par GOOGLE_CLIENT_ID set hone ke baad yeh button active ho jayega. Tab tak upar Mobile ya Email se login karein."
                  )
                }
                className="w-full py-2.5 px-4 rounded-xl bg-surface-light hover:bg-white border border-surface-border text-cream text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Continue with Google (Ready)</span>
              </button>
              <p className="text-[10px] text-cream-dark flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>100% Private — sirf aapke apne orders show honge</span>
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="p-6 rounded-3xl bg-surface border border-surface-border shadow-card3d flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary text-white font-black text-xl flex items-center justify-center shadow-glow">
                  {customerUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-black font-display text-cream">
                    {customerUser.name}
                  </h1>
                  <div className="text-xs text-cream-dark flex flex-wrap gap-3 mt-0.5">
                    {customerUser.phone && <span>📞 {customerUser.phone}</span>}
                    {customerUser.email && <span>✉️ {customerUser.email}</span>}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href="/menu"
                  className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-glow"
                >
                  Order Now
                </Link>
                <button
                  onClick={logoutCustomer}
                  className="px-4 py-2.5 rounded-xl bg-surface-light hover:bg-red-50 border border-surface-border text-cream-dark hover:text-red-600 text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>

            {/* Private Account Orders */}
            <div className="p-6 rounded-3xl bg-surface border border-surface-border shadow-card3d space-y-4">
              <h2 className="text-lg font-black font-display text-cream flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span>My Private Orders ({myOrders.length})</span>
              </h2>

              {myOrders.length === 0 ? (
                <p className="text-xs text-cream-dark py-6 text-center">
                  Abhi tak aapke account mein koi order nahi hai.{" "}
                  <Link href="/menu" className="text-primary font-bold underline">
                    Menu dekhein
                  </Link>
                </p>
              ) : (
                <div className="space-y-3">
                  {myOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-4 rounded-2xl bg-surface-light/60 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-sm text-cream">{ord.orderNumber}</span>
                          <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-bold uppercase">
                            {ord.status}
                          </span>
                        </div>
                        <div className="text-xs text-cream-dark mt-0.5">
                          {ord.deliveryDetails.area} • {ord.items.length} item(s) •{" "}
                          <b className="text-cream">Rs. {ord.totalAmount}</b>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href="/track"
                          className="px-3.5 py-2 rounded-xl bg-white border border-surface-border text-cream text-xs font-bold hover:border-primary transition"
                        >
                          Track Live
                        </Link>
                        <button
                          onClick={() => openReceiptModal(ord)}
                          className="px-3.5 py-2 rounded-xl bg-[#1E1714] text-white text-xs font-bold flex items-center gap-1.5"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          <span>Receipt</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
      <CartDrawer />
      <CheckoutModal />
      <AdminLoginModal />
      <ThermalReceiptModal />
    </div>
  );
};
