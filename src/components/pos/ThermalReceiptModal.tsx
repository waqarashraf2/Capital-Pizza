"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Printer, QrCode } from "lucide-react";
import { useStore } from "@/store/useStore";
import { RESTAURANT_INFO, TOPPING_OPTIONS, CRUST_OPTIONS, SIZE_OPTIONS } from "@/data/menu";

export const ThermalReceiptModal: React.FC = () => {
  const { isReceiptModalOpen, closeReceiptModal, selectedReceiptOrder } = useStore();

  if (!isReceiptModalOpen || !selectedReceiptOrder) return null;

  const handlePrint = () => {
    window.print();
  };

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${selectedReceiptOrder.deliveryDetails.latitude},${selectedReceiptOrder.deliveryDetails.longitude}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1714]/45 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          id="thermal-receipt"
          className="relative w-full max-w-sm bg-white text-black p-6 rounded-xl shadow-2xl overflow-hidden my-auto print:shadow-none print:w-full print:max-w-none print:p-2 font-mono text-xs select-text"
        >
          {/* Close & Print Toolbar */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-dashed border-gray-300 print:hidden">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-lg bg-black text-white text-xs font-sans font-bold flex items-center gap-2 hover:bg-gray-800 transition"
            >
              <Printer className="w-4 h-4" />
              Print Thermal (80mm)
            </button>
            <button
              onClick={closeReceiptModal}
              className="p-2 rounded-lg text-gray-500 hover:text-black hover:bg-gray-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Printable 80mm Receipt Body */}
          <div className="space-y-3 text-center">
            {/* Header */}
            <div>
              <h2 className="text-xl font-extrabold uppercase tracking-widest">
                CAPITAL PIZZA
              </h2>
              <p className="text-[10px] text-gray-600 font-bold">
                TASTE OF PERFECTION • NAYA LAHORE
              </p>
              <p className="text-[10px] text-gray-500">
                Main Adda Naya Lahore, Jhang Road near Gojra
              </p>
              <p className="text-[10px] text-gray-600 font-bold">
                Ph: {RESTAURANT_INFO.phoneFormatted} • WhatsApp: 0300-7712345
              </p>
              <p className="text-[9px] text-gray-400">
                NTN / STRN: 894021-PK-CP
              </p>
            </div>

            <div className="border-b border-dashed border-gray-400 my-2" />

            {/* Order Metadata */}
            <div className="text-left text-[11px] space-y-1">
              <div className="flex justify-between">
                <span>TOKEN / ORDER: <b>{selectedReceiptOrder.orderNumber}</b></span>
                <span className="uppercase font-bold">[{selectedReceiptOrder.orderType}]</span>
              </div>
              <div className="flex justify-between text-gray-600 text-[10px]">
                <span>DATE: {new Date(selectedReceiptOrder.createdAt).toLocaleDateString()}</span>
                <span>TIME: {new Date(selectedReceiptOrder.createdAt).toLocaleTimeString()}</span>
              </div>
              <div className="text-[10px] text-gray-800 font-bold">
                CUSTOMER: {selectedReceiptOrder.deliveryDetails.customerName}
              </div>
              <div className="text-[10px] text-gray-700">
                PHONE: {selectedReceiptOrder.deliveryDetails.phone}
              </div>
              <div className="text-[10px] text-gray-700">
                AREA: {selectedReceiptOrder.deliveryDetails.area}
              </div>
              <div className="text-[10px] text-gray-700">
                ADDRESS: {selectedReceiptOrder.deliveryDetails.address}
              </div>
              {selectedReceiptOrder.deliveryDetails.latitude && (
                <div className="text-[9px] text-gray-500 font-mono">
                  GPS: {selectedReceiptOrder.deliveryDetails.latitude}, {selectedReceiptOrder.deliveryDetails.longitude}
                </div>
              )}
            </div>

            <div className="border-b border-dashed border-gray-400 my-2" />

            {/* Line Items */}
            <div className="text-left space-y-2">
              <div className="flex justify-between font-bold text-[10px] border-b border-gray-200 pb-1">
                <span>QTY / ITEM DESCRIPTION</span>
                <span>TOTAL</span>
              </div>

              {selectedReceiptOrder.items.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="flex justify-between font-bold text-[11px]">
                    <span>
                      {item.quantity}x {item.product.name}
                    </span>
                    <span>Rs. {item.totalPrice}</span>
                  </div>

                  {item.customization && (
                    <div className="text-[9px] text-gray-600 pl-2">
                      • {item.customization.size?.toUpperCase()} • {item.customization.crust}
                      {item.customization.toppings.length > 0 && (
                        <div>
                          • TOPPINGS:{" "}
                          {item.customization.toppings
                            .map((t) => `${t.toppingId} (${t.portion})`)
                            .join(", ")}
                        </div>
                      )}
                      {item.customization.specialInstructions && (
                        <div className="italic text-gray-500">
                          NOTE: &quot;{item.customization.specialInstructions}&quot;
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-b border-dashed border-gray-400 my-2" />

            {/* Financials */}
            <div className="text-left space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span>SUBTOTAL</span>
                <span>Rs. {selectedReceiptOrder.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>DELIVERY FEE</span>
                <span>Rs. {selectedReceiptOrder.deliveryFee}</span>
              </div>
              {selectedReceiptOrder.discount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>DISCOUNT ({selectedReceiptOrder.couponCode})</span>
                  <span>-Rs. {selectedReceiptOrder.discount}</span>
                </div>
              )}
              <div className="border-t border-black pt-1 flex justify-between font-extrabold text-sm">
                <span>TOTAL AMOUNT</span>
                <span>Rs. {selectedReceiptOrder.totalAmount}</span>
              </div>
              <div className="text-[10px] text-gray-600 pt-0.5">
                PAYMENT: {selectedReceiptOrder.paymentMethod.toUpperCase()} (
                {selectedReceiptOrder.isPaid ? "PAID" : "CASH ON ARRIVAL"})
              </div>
            </div>

            <div className="border-b border-dashed border-gray-400 my-2" />

            {/* Barcode & Footer */}
            <div className="space-y-2 pt-1">
              <div className="h-9 bg-gray-900 mx-auto rounded flex items-center justify-center text-white tracking-[6px] font-mono text-xs">
                ||||||||||||||||||||||||||||
              </div>
              <p className="text-[9px] text-gray-500 tracking-wider">
                {selectedReceiptOrder.id.toUpperCase()}
              </p>
              <p className="text-[10px] font-sans font-bold text-gray-800">
                THANK YOU FOR CHOOSING CAPITAL PIZZA!
              </p>
              <p className="text-[8px] text-gray-500 font-sans">
                Main Adda Naya Lahore, Jhang Road near Gojra
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
