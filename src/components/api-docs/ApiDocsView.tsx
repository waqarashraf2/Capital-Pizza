"use client";

import React, { useState } from "react";
import {
  Code,
  Database,
  Globe,
  CheckCircle2,
  Copy,
  ChevronRight,
  Server,
  Layers,
  Sparkles
} from "lucide-react";
import { PRODUCTS, CATEGORIES, TOPPING_OPTIONS, CRUST_OPTIONS } from "@/data/menu";

interface EndpointDoc {
  method: "GET" | "POST" | "PATCH";
  path: string;
  title: string;
  description: string;
  requestBody?: object;
  sampleResponse: object;
}

const ENDPOINTS: EndpointDoc[] = [
  {
    method: "GET",
    path: "/api/v1/menu",
    title: "Fetch Full Catalog & Real-Time Stock",
    description: "Returns all active categories and products with their stock status, preparation times, and dietary tags.",
    sampleResponse: {
      status: "success",
      timestamp: "2026-08-30T12:00:00Z",
      data: {
        categories: CATEGORIES,
        products: PRODUCTS.slice(0, 3),
      },
    },
  },
  {
    method: "GET",
    path: "/api/v1/customizer/options",
    title: "Fetch Pizza Builder Matrix Options",
    description: "Returns sizes, crust formulations, base sauces, and toppings with calorie counts & pricing.",
    sampleResponse: {
      status: "success",
      data: {
        crusts: CRUST_OPTIONS,
        toppings: TOPPING_OPTIONS.slice(0, 4),
      },
    },
  },
  {
    method: "POST",
    path: "/api/v1/orders/create",
    title: "Submit New Customer Order",
    description: "Creates an order in the database, validates inventory availability, and fires queued WhatsApp webhooks.",
    requestBody: {
      order_type: "delivery",
      payment_method: "card",
      items: [
        {
          product_id: "hero-artisan-pizza",
          quantity: 1,
          customization: {
            size: "medium",
            crust: "cheese_stuffed",
            sauce: "classic_marinara",
            cheese: "regular",
            toppings: [{ topping_id: "fresh_basil", portion: "double" }],
          },
        },
      ],
      customer: {
        name: "Alex Vance",
        phone: "+15552345678",
        address: "Penthouse 4B, 742 Evergreen Terrace",
      },
    },
    sampleResponse: {
      status: "success",
      message: "Order received and queued for stone-oven baking",
      order: {
        id: "ord-9924",
        order_number: "#CC-8492",
        status: "received",
        total_amount: 25.87,
        estimated_delivery_time: "25-35 mins",
        whatsapp_webhook_dispatched: true,
      },
    },
  },
  {
    method: "GET",
    path: "/api/v1/orders/track/{id}",
    title: "Track Live Order & Rider Telemetry",
    description: "Returns real-time status, GPS coordinates, rider details, and estimated delivery countdown.",
    sampleResponse: {
      status: "success",
      order: {
        order_number: "#CC-8492",
        status: "cooking",
        rider: {
          name: "Marcus Brody",
          phone: "+15559876543",
          lat: 40.7135,
          lng: -74.0075,
        },
      },
    },
  },
  {
    method: "PATCH",
    path: "/api/v1/admin/inventory/toggle",
    title: "1-Click Out-of-Stock Toggle (Admin)",
    description: "Instantly enables or disables menu items or raw commissary ingredients across all ordering channels.",
    requestBody: {
      item_type: "product",
      item_id: "hero-artisan-pizza",
      in_stock: false,
    },
    sampleResponse: {
      status: "success",
      message: "Product 'hero-artisan-pizza' stock status updated to false",
      broadcast_channel: "inventory-updates",
    },
  },
];

export const ApiDocsView: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<EndpointDoc>(ENDPOINTS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-surface border border-surface-border shadow-luxury">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-display text-cream">
              Laravel 11 Decoupled RESTful API Blueprint
            </h1>
            <p className="text-xs text-cream-dark">
              Production-ready backend architecture for future React Native and Flutter mobile applications
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Left Endpoints list, Right Interactive Tester */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Endpoints Nav */}
        <div className="lg:col-span-5 space-y-2">
          <div className="text-xs uppercase tracking-wider font-bold text-crust mb-3">
            Available Endpoints (/api/v1)
          </div>
          {ENDPOINTS.map((ep, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedEndpoint(ep)}
              className={`w-full p-4 rounded-xl border text-left transition flex items-center justify-between ${
                selectedEndpoint.path === ep.path
                  ? "bg-primary/15 border-primary text-white shadow-glow"
                  : "bg-surface border-surface-border text-cream-dark hover:bg-surface-light"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded font-mono ${
                      ep.method === "GET"
                        ? "bg-accent-green/20 text-accent-green"
                        : ep.method === "POST"
                        ? "bg-primary/20 text-primary"
                        : "bg-amber-500/20 text-amber-600"
                    }`}
                  >
                    {ep.method}
                  </span>
                  <span className="font-mono text-xs text-cream">{ep.path}</span>
                </div>
                <div className="text-xs font-semibold text-cream mt-1">{ep.title}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-cream-dark" />
            </button>
          ))}
        </div>

        {/* Endpoint Details & Live Response */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-surface border border-surface-border space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`text-xs font-black px-2.5 py-1 rounded font-mono ${
                  selectedEndpoint.method === "GET"
                    ? "bg-accent-green/20 text-accent-green"
                    : selectedEndpoint.method === "POST"
                    ? "bg-primary/20 text-primary"
                    : "bg-amber-500/20 text-amber-600"
                }`}
              >
                {selectedEndpoint.method}
              </span>
              <span className="font-mono font-bold text-sm text-cream">
                {selectedEndpoint.path}
              </span>
            </div>
            <p className="text-xs text-cream-dark mt-1">{selectedEndpoint.description}</p>
          </div>

          {/* Request Payload (if applicable) */}
          {selectedEndpoint.requestBody && (
            <div>
              <div className="text-xs font-bold text-crust mb-1.5 flex items-center justify-between">
                <span>Request Body (JSON)</span>
              </div>
              <pre className="p-4 rounded-xl bg-background border border-surface-border text-cream font-mono text-[11px] overflow-x-auto">
                {JSON.stringify(selectedEndpoint.requestBody, null, 2)}
              </pre>
            </div>
          )}

          {/* Sample JSON Response */}
          <div>
            <div className="text-xs font-bold text-accent-green mb-1.5 flex items-center justify-between">
              <span>Response (200 OK)</span>
              <button
                onClick={() => handleCopy(JSON.stringify(selectedEndpoint.sampleResponse, null, 2))}
                className="text-[11px] text-cream-dark hover:text-white flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-background border border-surface-border text-cream-muted font-mono text-[11px] overflow-x-auto max-h-72">
              {JSON.stringify(selectedEndpoint.sampleResponse, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
