"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, Mail, ShieldCheck, KeyRound, Sparkles, CheckCircle2 } from "lucide-react";
import { useStore } from "@/store/useStore";

export const AdminLoginModal: React.FC = () => {
  const { isAdminLoginModalOpen, setIsAdminLoginModalOpen, adminLogin } = useStore();
  const [email, setEmail] = useState("admin@capitalpizza.pk");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState<string | null>(null);

  if (!isAdminLoginModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = adminLogin(email, password);
    if (!res.success) {
      setError(res.message);
    } else {
      setError(null);
    }
  };

  const handleFillDemo = () => {
    setEmail("admin@capitalpizza.pk");
    setPassword("password123");
    setError(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1714]/45 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-surface border border-surface-border rounded-3xl shadow-2xl overflow-hidden my-auto p-6 space-y-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-cream">
                  Capital Pizza Admin Portal
                </h3>
                <p className="text-xs text-cream-dark">
                  Staff & Kitchen Management System
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAdminLoginModalOpen(false)}
              className="p-2 rounded-xl text-cream-dark hover:text-white hover:bg-surface-light transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Demo Credentials Pill */}
          <div className="p-3.5 rounded-2xl bg-surface-light border border-surface-border flex items-center justify-between text-xs">
            <div>
              <div className="text-[10px] uppercase font-bold text-crust">Official Staff Account:</div>
              <div className="text-cream font-mono text-[11px]">admin@capitalpizza.pk</div>
              <div className="text-cream-dark font-mono text-[10px]">Pass: password123</div>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-3 py-1.5 rounded-xl bg-primary/20 hover:bg-primary/30 border border-primary/40 text-primary text-[11px] font-bold transition"
            >
              Auto Fill
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-cream-dark block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary font-mono"
                  placeholder="admin@capitalpizza.pk"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-cream-dark block mb-1">Manager Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-cream-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary font-mono"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-primary bg-primary/10 border border-primary/20 p-2.5 rounded-xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-primary to-[#D62839] hover:from-primary-hover hover:to-primary text-white font-bold font-display text-sm shadow-glow flex items-center justify-center gap-2 transition active:scale-[0.98]"
            >
              <KeyRound className="w-4 h-4" />
              Sign In to Admin Portal
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
