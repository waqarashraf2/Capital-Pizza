const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.capitalpiza.com/api/v1";

function authHeaders(token?: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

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

  async register(payload: { name: string; phone?: string; email?: string; password: string }) {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      return await res.json();
    } catch {
      return { status: "error", message: "Server se rabta nahi ho saka." };
    }
  },

  async login(identifier: string, password: string) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ identifier, password }),
      });
      return await res.json();
    } catch {
      return { status: "error", message: "Server se rabta nahi ho saka." };
    }
  },

  async googleLogin(idToken: string) {
    try {
      const res = await fetch(`${API_BASE}/auth/google`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ id_token: idToken }),
      });
      return await res.json();
    } catch {
      return { status: "error", message: "Google sign-in fail ho gaya." };
    }
  },

  async logout(token: string) {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: "POST",
        headers: authHeaders(token),
      });
    } catch {}
  },

  async createOrder(orderPayload: unknown, token?: string | null) {
    try {
      const res = await fetch(`${API_BASE}/orders/create`, {
        method: "POST",
        headers: authHeaders(token),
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

  async getMyOrders(token: string) {
    try {
      const res = await fetch(`${API_BASE}/my-orders`, {
        cache: "no-store",
        headers: authHeaders(token),
      });
      if (!res.ok) throw new Error("Failed to fetch account orders");
      return await res.json();
    } catch {
      return null;
    }
  },

  async aiChat(message: string) {
    try {
      const res = await fetch(`${API_BASE}/ai/chat`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ message }),
      });
      if (!res.ok) throw new Error("AI chat failed");
      return await res.json();
    } catch {
      return null;
    }
  },

  async toggleStock(itemType: "product" | "ingredient", itemId: string, token?: string | null) {
    try {
      const res = await fetch(`${API_BASE}/admin/inventory/toggle`, {
        method: "PATCH",
        headers: authHeaders(token),
        body: JSON.stringify({ item_type: itemType, item_id: itemId }),
      });
      if (!res.ok) throw new Error("Failed to toggle stock");
      return await res.json();
    } catch {
      return null;
    }
  },

  async getLiveOrders(token?: string | null) {
    try {
      const res = await fetch(`${API_BASE}/admin/orders/live-kds`, {
        cache: "no-store",
        headers: authHeaders(token),
      });
      if (!res.ok) throw new Error("Failed to fetch live orders");
      return await res.json();
    } catch {
      return null;
    }
  },

  async updateOrderStatus(orderId: string | number, status: string, token?: string | null) {
    try {
      const res = await fetch(`${API_BASE}/admin/orders/${orderId}/status`, {
        method: "PATCH",
        headers: authHeaders(token),
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update order status");
      return await res.json();
    } catch {
      return null;
    }
  },
};
