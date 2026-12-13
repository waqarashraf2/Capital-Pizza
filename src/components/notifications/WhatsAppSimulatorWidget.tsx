"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  CheckCheck,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  Sparkles
} from "lucide-react";
import { useStore } from "@/store/useStore";

export const WhatsAppSimulatorWidget: React.FC = () => {
  const {
    isWhatsAppOpen,
    setIsWhatsAppOpen,
    whatsAppMessages,
    addWhatsAppMessage,
    orders,
  } = useStore();

  const [inputMsg, setInputMsg] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isWhatsAppOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [whatsAppMessages, isWhatsAppOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    addWhatsAppMessage(inputMsg.trim(), "user");
    const userText = inputMsg.trim().toLowerCase();
    setInputMsg("");

    // Automated smart bot reply simulation
    setTimeout(() => {
      if (userText.includes("status") || userText.includes("where") || userText.includes("order")) {
        const latestOrder = orders[0];
        if (latestOrder) {
          addWhatsAppMessage(
            `🍕 *Status Check:* Order *${latestOrder.orderNumber}* is currently in status: *${latestOrder.status.toUpperCase()}*. Estimated delivery: *${latestOrder.estimatedDeliveryTime}*.`,
            "bot",
            latestOrder.id
          );
        } else {
          addWhatsAppMessage("You have no active orders. Check out our hot artisan pizzas!", "bot");
        }
      } else if (userText.includes("rider") || userText.includes("driver")) {
        addWhatsAppMessage(
          "🛵 *Rider Marcus Brody* is assigned with thermal insulation. Direct line: +1 (555) 987-6543.",
          "rider"
        );
      } else {
        addWhatsAppMessage(
          "🤖 *Crust & Crave Concierge:* Message received! Our 24/7 kitchen supervisor is monitoring your order.",
          "bot"
        );
      }
    }, 1000);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <button
        onClick={() => setIsWhatsAppOpen(!isWhatsAppOpen)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 group ring-4 ring-black/30"
        title="Open Live WhatsApp Notification Simulator"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-[#121212] animate-bounce">
          {whatsAppMessages.length}
        </span>
      </button>

      {/* Expandable WhatsApp Phone Simulator Window */}
      <AnimatePresence>
        {isWhatsAppOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[94vw] sm:w-[380px] h-[520px] bg-[#111B21] border border-[#222E35] rounded-3xl shadow-2xl overflow-hidden flex flex-col font-sans"
          >
            {/* WhatsApp Header */}
            <div className="bg-[#202C33] p-3.5 flex items-center justify-between text-white border-b border-[#2A3942]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-sm text-white shadow">
                  🍕
                </div>
                <div>
                  <div className="font-semibold text-xs flex items-center gap-1">
                    <span>Crust & Crave Concierge</span>
                    <span className="text-[#25D366] text-[10px]">✔</span>
                  </div>
                  <div className="text-[10px] text-[#8696A0]">
                    Verified Business • Online
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[#AEBAC1]">
                <button
                  onClick={() => setIsWhatsAppOpen(false)}
                  className="p-1 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* WhatsApp Wallpaper Chat Area */}
            <div
              className="flex-1 p-3 overflow-y-auto space-y-2.5 bg-[#0B141A]"
              style={{
                backgroundImage: `radial-gradient(#182229 1px, transparent 1px)`,
                backgroundSize: "16px 16px",
              }}
            >
              {/* Encryption Banner */}
              <div className="bg-[#182229] border border-[#222E35] text-[#FFD279] text-[10px] text-center p-2 rounded-lg max-w-[85%] mx-auto">
                🔒 Messages are simulated end-to-end webhook notifications for order status tracking.
              </div>

              {/* Messages */}
              {whatsAppMessages.map((msg) => {
                const isUser = msg.sender === "user";
                const isRider = msg.sender === "rider";

                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl p-2.5 text-xs shadow-sm relative space-y-1 ${
                        isUser
                          ? "bg-[#005C4B] text-[#E9EDEF] rounded-tr-none"
                          : isRider
                          ? "bg-[#2A3942] text-[#E9EDEF] rounded-tl-none border-l-2 border-accent-teal"
                          : "bg-[#202C33] text-[#E9EDEF] rounded-tl-none"
                      }`}
                    >
                      {isRider && (
                        <div className="text-[10px] font-bold text-accent-teal">
                          🛵 Rider Marcus Brody
                        </div>
                      )}
                      <div className="whitespace-pre-line leading-relaxed text-[11px]">
                        {msg.text}
                      </div>
                      <div className="flex items-center justify-end gap-1 text-[9px] text-[#8696A0]">
                        <span>{msg.timestamp}</span>
                        {isUser && <CheckCheck className="w-3 h-3 text-[#53BDEB]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSend}
              className="bg-[#202C33] p-2 flex items-center gap-2 border-t border-[#2A3942]"
            >
              <input
                type="text"
                placeholder="Type a message (e.g. status, rider)..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 px-3 py-2 text-xs bg-[#2A3942] text-[#E9EDEF] placeholder-[#8696A0] rounded-lg focus:outline-none"
              />
              <button
                type="submit"
                className="p-2 rounded-full bg-[#00A884] hover:bg-[#02906f] text-white transition flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
