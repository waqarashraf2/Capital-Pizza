"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  CreditCard,
  Banknote,
  ShieldCheck,
  Navigation,
  Sparkles,
  Phone,
  User,
  Mail,
  LocateFixed,
  ExternalLink,
  Wallet
} from "lucide-react";
import { triggerConfetti } from "@/utils/confetti";
import { useStore } from "@/store/useStore";
import { DELIVERY_AREAS, RESTAURANT_INFO } from "@/data/menu";

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutModalOpen,
    setIsCheckoutModalOpen,
    deliveryDetails,
    setDeliveryDetails,
    orderType,
    getCartTotal,
    getCartSubtotal,
    getCartTax,
    getDeliveryFee,
    couponDiscount,
    appliedCoupon,
    createOrder,
    cart,
  } = useStore();

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "card" | "wallet">("cod");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [gpsSuccess, setGpsSuccess] = useState(false);
  const [gpsStatusMsg, setGpsStatusMsg] = useState<string | null>(null);

  const [pinCoordinates, setPinCoordinates] = useState({
    lat: deliveryDetails.latitude || RESTAURANT_INFO.coords.lat,
    lng: deliveryDetails.longitude || RESTAURANT_INFO.coords.lng,
  });

  if (!isCheckoutModalOpen) return null;

  // HTML5 Live GPS Geolocation Auto-Detection (asks native browser permission & auto-runs)
  const handleDetectGPS = () => {
    if (!navigator.geolocation) {
      setGpsStatusMsg("Aapka browser GPS location support nahi karta.");
      return;
    }

    setGpsStatusMsg(null);
    setIsLocating(true);

    const applyCoords = async (lat: number, lng: number, fallbackArea?: string) => {
      const fixedLat = Number(lat.toFixed(6));
      const fixedLng = Number(lng.toFixed(6));
      setPinCoordinates({ lat: fixedLat, lng: fixedLng });
      let detectedAddress = deliveryDetails.address;
      let detectedArea = fallbackArea || deliveryDetails.area || "Live GPS Location";

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&addressdetails=1&lat=${fixedLat}&lon=${fixedLng}`
        );
        if (res.ok) {
          const data = await res.json();
          if (data?.display_name) {
            detectedAddress = data.display_name.split(",").slice(0, 4).join(", ");
          }
          const addr = data?.address;
          if (addr) {
            detectedArea =
              addr.hamlet ||
              addr.village ||
              addr.neighbourhood ||
              addr.suburb ||
              addr.town ||
              addr.city ||
              detectedArea;
          }
        }
      } catch {
        // Keep coordinates even if reverse-geocoding fails
      }

      setDeliveryDetails({
        latitude: fixedLat,
        longitude: fixedLng,
        area: detectedArea,
        address: detectedAddress,
      });
      setIsLocating(false);
      setGpsSuccess(true);
      setGpsStatusMsg(null);
    };

    const handleError = (err: GeolocationPositionError) => {
      setIsLocating(false);
      if (err.code === err.PERMISSION_DENIED) {
        setGpsStatusMsg(
          "Location permission blocked hai. Browser ke address bar (🔒 ya site settings) par tap karke Location 'Allow' karein — Allow karte hi location khud detect ho jayegi."
        );
        // Watch permission state so it auto-runs immediately once user allows it
        if (navigator.permissions?.query) {
          navigator.permissions
            .query({ name: "geolocation" as PermissionName })
            .then((perm) => {
              perm.onchange = () => {
                if (perm.state === "granted") {
                  handleDetectGPS();
                }
              };
            })
            .catch(() => {});
        }
      } else if (err.code === err.TIMEOUT) {
        setGpsStatusMsg(
          "GPS signal milne mein zyada waqt lag raha hai. Phone ka Location/GPS ON karein ya apna gaon likh kar '🔍 Pin Gaon' click karein."
        );
      } else {
        setGpsStatusMsg(
          "Is device par GPS location unavailable hai. Phone Location ON karein ya apna gaon likh kar '🔍 Pin Gaon' click karein."
        );
      }
    };

    // Directly invoke getCurrentPosition inside user click so browser shows native Allow prompt
    navigator.geolocation.getCurrentPosition(
      (position) => {
        applyCoords(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          handleError(error);
          return;
        }
        // Fallback to network/cell accuracy with generous 20s timeout
        navigator.geolocation.getCurrentPosition(
          (pos2) => {
            applyCoords(pos2.coords.latitude, pos2.coords.longitude);
          },
          (err2) => {
            handleError(err2);
          },
          { enableHighAccuracy: false, timeout: 20000, maximumAge: 60000 }
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Simulate offset near Naya Lahore (31.2584, 72.8837)
    const newLat = Number((31.2500 + (1 - y) * 0.0180).toFixed(6));
    const newLng = Number((72.8750 + x * 0.0180).toFixed(6));

    setPinCoordinates({ lat: newLat, lng: newLng });
    setDeliveryDetails({
      latitude: newLat,
      longitude: newLng,
    });
    setGpsSuccess(true);
  };

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${pinCoordinates.lat},${pinCoordinates.lng}`;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      createOrder(paymentMethod === "wallet" ? "card" : paymentMethod);

      triggerConfetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#E63946", "#F4A261", "#2A9D8F", "#FFB703"],
      });
    }, 900);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#1E1714]/45 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative w-full max-w-4xl bg-surface border border-surface-border rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-surface/90">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-primary/10 border border-primary/20 text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold font-display text-cream">
                    Capital Pizza Checkout
                  </h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-crust/20 text-crust font-bold border border-crust/30">
                    Naya Lahore Delivery
                  </span>
                </div>
                <p className="text-xs text-cream-dark">
                  Fast delivery across Adda Naya Lahore, Jhang Road & Gojra Road
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCheckoutModalOpen(false)}
              className="p-2 rounded-xl text-cream-dark hover:text-white hover:bg-surface-light transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Form */}
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
            {/* Left: Contact & Live GPS Location */}
            <div className="lg:col-span-7 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-surface-border">
              {/* Contact Information */}
              <div>
                <div className="text-xs uppercase tracking-wider font-bold text-crust mb-3 flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  1. Customer Details (کسٹمر کی معلومات)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-cream-dark block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chaudhry Bilal Ahmad"
                      value={deliveryDetails.customerName}
                      onChange={(e) => setDeliveryDetails({ customerName: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-cream-dark block mb-1">Mobile / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0300-8645123"
                      value={deliveryDetails.phone}
                      onChange={(e) => setDeliveryDetails({ phone: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address & GPS Telemetry */}
              <div>
                <div className="text-xs uppercase tracking-wider font-bold text-crust mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-primary" />
                    2. Location & House Address (گھر کا پتہ)
                  </span>

                  {/* 1-Click Live GPS Auto-Detect Button */}
                  <button
                    type="button"
                    onClick={handleDetectGPS}
                    disabled={isLocating}
                    className="px-3 py-1.5 rounded-xl bg-accent-green/20 hover:bg-accent-green/30 border border-accent-green/40 text-accent-green text-xs font-bold flex items-center gap-1.5 transition active:scale-95 shadow-sm"
                  >
                    <LocateFixed className={`w-3.5 h-3.5 ${isLocating ? "animate-spin" : ""}`} />
                    {isLocating ? "Detecting GPS..." : "📍 Auto-Detect My GPS"}
                  </button>
                </div>

                {gpsStatusMsg && (
                  <div className="mb-3 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-medium leading-relaxed">
                    ⚠️ {gpsStatusMsg}
                  </div>
                )}

                <div className="space-y-3">
                  {/* Area / Village / Chak / Town (Auto-filled by GPS or Search exact Gaon/Chak) */}
                  <div>
                    <label className="text-[11px] text-cream-dark block mb-1">
                      Town / Village / Chak / Area (آپ کا گاؤں، چک یا ایریا — خودکار یا خود لکھیں)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Type your exact gaon / chak (e.g. Chak Chattha, Chak 86 RB)..."
                        value={deliveryDetails.area}
                        onChange={(e) => setDeliveryDetails({ area: e.target.value })}
                        className="flex-1 px-3.5 py-2 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          if (!deliveryDetails.area.trim()) return;
                          setIsLocating(true);
                          try {
                            const q = encodeURIComponent(`${deliveryDetails.area}, Punjab, Pakistan`);
                            const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=pk&q=${q}`);
                            const list = await r.json();
                            if (Array.isArray(list) && list[0]) {
                              const lat = Number(Number(list[0].lat).toFixed(6));
                              const lng = Number(Number(list[0].lon).toFixed(6));
                              setPinCoordinates({ lat, lng });
                              setDeliveryDetails({
                                latitude: lat,
                                longitude: lng,
                                address: list[0].display_name.split(",").slice(0, 4).join(", "),
                              });
                              setGpsSuccess(true);
                            }
                          } catch {}
                          setIsLocating(false);
                        }}
                        className="px-3 py-2 rounded-xl bg-surface-light hover:bg-primary hover:text-white border border-surface-border text-cream text-xs font-bold whitespace-nowrap transition"
                      >
                        🔍 Pin Gaon
                      </button>
                    </div>
                  </div>

                  {/* Exact House Address */}
                  <div>
                    <label className="text-[11px] text-cream-dark block mb-1">
                      Street Address / House No. / Landmark (گھر کا نمبر / قریبی مشہور جگہ)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. House 14, Gali 3, Near Jamia Masjid, Main Adda Naya Lahore"
                      value={deliveryDetails.address}
                      onChange={(e) => setDeliveryDetails({ address: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                    />
                  </div>

                  {/* Interactive Map Pin-Drop Box */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-cream-dark mb-1">
                      <span>Tap on the map below to pinpoint exact house location:</span>
                      <span className="font-mono text-crust text-[10px]">
                        [{pinCoordinates.lat}, {pinCoordinates.lng}]
                      </span>
                    </div>

                    <div
                      onClick={handleMapClick}
                      className="h-36 w-full rounded-2xl bg-surface border-2 border-surface-border hover:border-crust/60 relative overflow-hidden cursor-crosshair group flex items-center justify-center transition-all shadow-inner"
                      style={{
                        backgroundImage: `radial-gradient(#2E3447 1.5px, transparent 1.5px), radial-gradient(#2E3447 1.5px, #141620 1.5px)`,
                        backgroundSize: "18px 18px",
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                      <div className="absolute top-2 left-2 text-[10px] px-2.5 py-1 rounded-lg bg-surface/95 border border-surface-border text-cream flex items-center gap-1.5 shadow">
                        <Navigation className="w-3 h-3 text-primary animate-pulse" />
                        <span>Adda Naya Lahore Delivery Sector</span>
                      </div>

                      {/* Map Pin */}
                      <div className="relative z-10 flex flex-col items-center pointer-events-none">
                        <div className="p-2.5 rounded-full bg-primary text-white shadow-glow animate-bounce">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div className="text-[10px] font-bold bg-black/90 px-2.5 py-0.5 rounded-full text-white mt-1 border border-primary/50 shadow">
                          Deliver Here (GPS Set)
                        </div>
                      </div>

                      {/* View on Google Maps Link Shortcut */}
                      <a
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="absolute bottom-2 right-2 text-[10px] px-2.5 py-1 rounded-lg bg-black/80 hover:bg-black text-crust border border-crust/40 flex items-center gap-1 transition"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Preview in Google Maps
                      </a>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] text-cream-dark block mb-1">Rider Delivery Notes</label>
                    <input
                      type="text"
                      placeholder="e.g. Call on arrival, gate ka color white hai..."
                      value={deliveryDetails.instructions}
                      onChange={(e) => setDeliveryDetails({ instructions: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-surface border border-surface-border rounded-xl text-cream placeholder:text-cream-dark/50 focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Payment & Summary */}
            <div className="lg:col-span-5 p-6 flex flex-col justify-between space-y-6">
              {/* Payment Method */}
              <div>
                <div className="text-xs uppercase tracking-wider font-bold text-crust mb-3">
                  3. Payment Method (طریقہ ادائیگی)
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`w-full p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
                      paymentMethod === "cod"
                        ? "bg-primary/15 border-primary text-white shadow-glow ring-1 ring-primary"
                        : "bg-surface border-surface-border text-cream-dark hover:border-cream-dark/40"
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-crust/10 text-crust">
                      <Banknote className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-cream">Cash on Delivery (COD)</div>
                      <div className="text-[10px] text-cream-dark">Pay cash to rider upon arrival</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("wallet")}
                    className={`w-full p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
                      paymentMethod === "wallet"
                        ? "bg-primary/15 border-primary text-white shadow-glow ring-1 ring-primary"
                        : "bg-surface border-surface-border text-cream-dark hover:border-cream-dark/40"
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-accent-green/10 text-accent-green">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-cream">JazzCash / EasyPaisa (Direct)</div>
                      <div className="text-[10px] text-cream-dark">Send screenshot on WhatsApp</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`w-full p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
                      paymentMethod === "card"
                        ? "bg-primary/15 border-primary text-white shadow-glow ring-1 ring-primary"
                        : "bg-surface border-surface-border text-cream-dark hover:border-cream-dark/40"
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-accent-teal/10 text-accent-teal">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-cream">Debit / Credit Card</div>
                      <div className="text-[10px] text-cream-dark">Instant Online Payment</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Order Summary & Confirm */}
              <div className="space-y-4 pt-4 border-t border-surface-border">
                <div className="space-y-1.5 text-xs text-cream-dark">
                  <div className="flex justify-between">
                    <span>Items Total ({cart.length} items)</span>
                    <span className="text-cream font-bold">Rs. {getCartSubtotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Naya Lahore Delivery Fee</span>
                    <span className="text-cream font-bold">
                      {getDeliveryFee() === 0 ? (
                        <span className="text-accent-green font-bold">FREE</span>
                      ) : (
                        `Rs. ${getDeliveryFee()}`
                      )}
                    </span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-accent-green font-semibold">
                      <span>Discount ({appliedCoupon})</span>
                      <span>-Rs. {couponDiscount}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-surface-border flex justify-between items-center text-sm font-bold text-cream">
                    <span>Grand Total Due</span>
                    <span className="text-2xl font-black font-display text-crust">
                      Rs. {getCartTotal()}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-[#D62839] hover:from-primary-hover hover:to-primary text-white font-bold font-display text-base shadow-glow flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-50"
                >
                  {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Confirm Order (Rs. {getCartTotal()})
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
