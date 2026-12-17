const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.capitalpiza.com/api/v1";

export const apiClient = {
  async getMenu() {
    try {
      const res = await fetch(`${API_BASE}/menu`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch menu");
      return await res.json();
    } catch {
      return null;
    }
  },

  async getCustomizerOptions() {
    try {
      const res = await fetch(`${API_BASE}/customizer/options`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch customizer options");
      return await res.json();
    } catch {
      return null;
    }
  },

  async createOrder(orderPayload: unknown) {
    try {
      const res = await fetch(`${API_BASE}/orders/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(orderPayload),
      });
      if (!res.ok) throw new Error("Failed to submit order to Laravel API");
      return await res.json();
    } catch {
      return null;
    }
  },

  async trackOrder(orderId: string) {
    try {
      const res = await fetch(
        `${API_BASE}/orders/track/${encodeURIComponent(orderId)}`,
        { cache: "no-store", headers: { Accept: "application/json" } }
      );
      if (!res.ok) throw new Error("Failed to track order");
      return await res.json();
    } catch {
      return null;
    }
  },

  async toggleStock(itemType: "product" | "ingredient", itemId: string) {
    try {
      const res = await fetch(`${API_BASE}/admin/inventory/toggle`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ item_type: itemType, item_id: itemId }),
      });
      if (!res.ok) throw new Error("Failed to toggle stock");
      return await res.json();
    } catch {
      return null;
    }
  },

  async getLiveOrders() {
    try {
      const res = await fetch(`${API_BASE}/admin/orders/live-kds`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Failed to fetch live orders");
      return await res.json();
    } catch {
      return null;
    }
  },

  async updateOrderStatus(orderId: string | number, status: string) {
    try {
      const res = await fetch(`${API_BASE}/admin/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update order status");
      return await res.json();
    } catch {
      return null;
    }
  },
};
