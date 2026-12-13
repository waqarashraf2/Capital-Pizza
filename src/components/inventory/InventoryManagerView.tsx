"use client";

import React, { useState } from "react";
import {
  Boxes,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Plus,
  Minus,
  Search,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  TrendingDown,
  RefreshCw
} from "lucide-react";
import { useStore } from "@/store/useStore";

export const InventoryManagerView: React.FC = () => {
  const {
    ingredients,
    toggleIngredientAvailability,
    updateIngredientStock,
    products,
    toggleProductStock,
  } = useStore();

  const [activeTab, setActiveTab] = useState<"ingredients" | "products">("ingredients");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredIngredients = ingredients.filter((ing) =>
    ing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ing.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.categoryId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockCount = ingredients.filter((i) => i.currentStock <= i.minThreshold).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-surface border border-surface-border shadow-luxury">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-accent-teal/10 border border-accent-teal/20 text-accent-teal">
            <Boxes className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-display text-cream">
                Live Inventory & Kitchen Stock Manager
              </h1>
              {lowStockCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-bold border border-primary/30 animate-pulse">
                  {lowStockCount} Low Stock Alerts
                </span>
              )}
            </div>
            <p className="text-xs text-cream-dark">
              Track raw commissary ingredients & 1-click instant Out-of-Stock switches
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-2 bg-surface-light p-1 rounded-xl border border-surface-border">
          <button
            onClick={() => setActiveTab("ingredients")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition ${
              activeTab === "ingredients"
                ? "bg-primary text-white shadow-glow"
                : "text-cream-dark hover:text-white"
            }`}
          >
            Raw Ingredients ({ingredients.length})
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition ${
              activeTab === "products"
                ? "bg-primary text-white shadow-glow"
                : "text-cream-dark hover:text-white"
            }`}
          >
            Menu Items 1-Click OOS ({products.length})
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-cream-dark absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Filter by name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-xs bg-surface border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
        />
      </div>

      {/* Tab 1: Raw Ingredients */}
      {activeTab === "ingredients" && (
        <div className="rounded-2xl bg-surface border border-surface-border overflow-hidden shadow-luxury">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-light/70 text-cream-dark uppercase text-[10px] tracking-wider border-b border-surface-border">
                <tr>
                  <th className="p-4">Ingredient Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Current Stock</th>
                  <th className="p-4">Min. Threshold</th>
                  <th className="p-4">Stock Health</th>
                  <th className="p-4">Quick Adjust</th>
                  <th className="p-4 text-right">Available Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {filteredIngredients.map((item) => {
                  const isLow = item.currentStock <= item.minThreshold;
                  return (
                    <tr key={item.id} className="hover:bg-surface-light/40 transition">
                      <td className="p-4 font-bold text-cream">
                        {item.name}
                      </td>
                      <td className="p-4 text-cream-dark">
                        <span className="px-2 py-0.5 rounded bg-surface-light border border-surface-border text-[10px]">
                          {item.category}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-cream">
                        {item.currentStock} {item.unit}
                      </td>
                      <td className="p-4 text-cream-dark font-mono">
                        {item.minThreshold} {item.unit}
                      </td>
                      <td className="p-4">
                        {isLow ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                            <AlertTriangle className="w-3 h-3" />
                            Low Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent-green/20 text-accent-green border border-accent-green/30">
                            <CheckCircle2 className="w-3 h-3" />
                            Optimal
                          </span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateIngredientStock(item.id, -5)}
                            className="p-1.5 rounded bg-surface-light hover:bg-surface-border text-cream border border-surface-border transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => updateIngredientStock(item.id, 5)}
                            className="p-1.5 rounded bg-surface-light hover:bg-surface-border text-cream border border-surface-border transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => toggleIngredientAvailability(item.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ml-auto ${
                            item.isAvailable
                              ? "bg-accent-green/15 text-accent-green border border-accent-green/30 hover:bg-accent-green/25"
                              : "bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25"
                          }`}
                        >
                          {item.isAvailable ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> In Kitchen
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5" /> Out of Stock
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Menu Items 1-Click Out of Stock Toggles */}
      {activeTab === "products" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`p-4 rounded-2xl border transition shadow flex flex-col justify-between ${
                product.inStock
                  ? "bg-surface border-surface-border"
                  : "bg-surface/50 border-primary/30 opacity-75"
              }`}
            >
              <div className="flex gap-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-cream text-xs truncate">{product.name}</div>
                  <div className="text-[10px] text-cream-dark uppercase tracking-wider mt-0.5">
                    {product.categoryId} • ${product.basePrice.toFixed(2)}
                  </div>
                  <div className="mt-2">
                    {product.inStock ? (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-green/20 text-accent-green font-bold">
                        Available on App
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary font-bold">
                        Disabled (Out of Stock)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-surface-border flex items-center justify-between">
                <span className="text-xs text-cream-dark">Storefront Ordering</span>
                <button
                  onClick={() => toggleProductStock(product.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    product.inStock
                      ? "bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30"
                      : "bg-accent-green/20 text-accent-green hover:bg-accent-green/30 border border-accent-green/30"
                  }`}
                >
                  {product.inStock ? "Set Out of Stock" : "Enable Ordering"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
