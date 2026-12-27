"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, X, Send, Bot } from "lucide-react";
import { apiClient } from "@/services/api";

interface RecommendedItem {
  id: string;
  name: string;
  base_price: number;
  image_url?: string;
}

interface ChatMsg {
  role: "user" | "ai";
  text: string;
  recommended?: RecommendedItem[];
}

export const AiAssistantWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "ai",
      text: "Salam! Main Capital Piza ka AI Food Assistant hoon. Batayein aapko spicy pizza, crispy burger, ya budget meal chahiye?",
    },
  ]);

  const sendMessage = async (textOverride?: string) => {
    const q = (textOverride ?? input).trim();
    if (!q || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setLoading(true);
    const res = await apiClient.aiChat(q);
    setLoading(false);
    setMessages((prev) => [
      ...prev,
      {
        role: "ai",
        text:
          res?.reply ||
          "Aap hamara Desi Chicken Tikka Boti Pizza (Rs. 1099) ya Capital Mega Zinger Burger (Rs. 550) try kar sakte hain!",
        recommended: Array.isArray(res?.recommended) ? res.recommended : undefined,
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open ? (
        <div className="w-[330px] sm:w-[370px] rounded-3xl bg-white border border-surface-border shadow-card3d overflow-hidden flex flex-col max-h-[500px]">
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#1E1714] text-[#FFF8F1] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-black font-display">Capital Piza AI Chef</div>
                <div className="text-[10px] text-emerald-300">● Smart Menu Assistant</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 transition"
              aria-label="Close AI assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-background">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-white rounded-br-sm"
                      : "bg-white border border-surface-border text-cream rounded-bl-sm shadow-sm"
                  }`}
                >
                  {m.text}
                </div>
                {m.recommended && m.recommended.length > 0 && (
                  <div className="mt-2 w-full space-y-1.5">
                    {m.recommended.map((item) => (
                      <Link
                        key={item.id}
                        href={`/product/${item.id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white border border-surface-border hover:border-primary transition shadow-sm"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={item.image_url || "/pizza-hero.png"}
                            alt={item.name}
                            className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-cream truncate">
                              {item.name}
                            </div>
                            <div className="text-[10px] font-black text-primary">
                              Rs. {item.base_price}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                          Order →
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-[11px] text-cream-dark animate-pulse">
                AI Chef soch raha hai...
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-surface-light/70 border-t border-surface-border flex gap-1.5 overflow-x-auto no-scrollbar">
            {["Spicy pizza", "Best burger", "Rs. 600 budget"].map((chip) => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                className="flex-shrink-0 px-2.5 py-1 rounded-full bg-white border border-surface-border hover:border-primary text-[10px] font-bold text-cream transition"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-2.5 bg-white border-t border-surface-border flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask AI Chef (e.g. spicy pizza)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 text-xs bg-background border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white shadow-glow transition disabled:opacity-50"
              aria-label="Send"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-3 rounded-full bg-[#1E1714] hover:bg-primary text-white text-xs font-bold shadow-card3d flex items-center gap-2 transition active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-[#F4A261]" />
          <span>AI Food Assistant</span>
        </button>
      )}
    </div>
  );
};
