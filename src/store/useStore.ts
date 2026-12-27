import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CartItem,
  Order,
  OrderStatus,
  OrderType,
  Product,
  RawIngredient,
  WhatsAppMessage,
  DeliveryDetails,
  PizzaCustomization,
  ComboDeal,
  SelectedComboSlot
} from "@/types";
import {
  PRODUCTS,
  INITIAL_INGREDIENTS,
  INITIAL_ORDERS,
  POPULAR_COUPONS,
  RESTAURANT_INFO,
  DELIVERY_AREAS
} from "@/data/menu";
import { apiClient } from "@/services/api";

export type ViewMode = "storefront" | "tracking" | "admin";
export type AdminTab = "overview" | "pos" | "kds" | "inventory" | "orders" | "notifications" | "api_docs";

interface AdminUser {
  name: string;
  email: string;
  role: "admin" | "manager" | "cashier";
  outlet: string;
}

interface StoreState {
  // Navigation
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // Admin Authentication & Tabs
  isAdminLoggedIn: boolean;
  adminUser: AdminUser | null;
  adminToken: string | null;
  activeAdminTab: AdminTab;
  setActiveAdminTab: (tab: AdminTab) => void;
  adminLogin: (email: string, pass: string) => { success: boolean; message: string };
  adminLogout: () => void;
  isAdminLoginModalOpen: boolean;
  setIsAdminLoginModalOpen: (open: boolean) => void;

  // Customer Account Auth (Mobile Number / Email / Google)
  customerUser: { id: number; name: string; email?: string | null; phone?: string | null; role: string } | null;
  authToken: string | null;
  registerCustomer: (payload: {
    name: string;
    phone?: string;
    email?: string;
    password: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  loginCustomer: (
    identifier: string,
    password: string
  ) => Promise<{ ok: boolean; message?: string }>;
  logoutCustomer: () => void;

  // Products & Real-Time Stock
  products: Product[];
  toggleProductStock: (productId: string) => void;
  updateProductPrice: (productId: string, newPrice: number) => void;

  // Inventory
  ingredients: RawIngredient[];
  toggleIngredientAvailability: (ingredientId: string) => void;
  updateIngredientStock: (ingredientId: string, delta: number) => void;

  // Cart & Ordering
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  cart: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    customization?: PizzaCustomization,
    comboSelections?: SelectedComboSlot[]
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;

  // Coupon Engine
  appliedCoupon: string | null;
  couponDiscount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Checkout & Customer info
  deliveryDetails: DeliveryDetails;
  setDeliveryDetails: (details: Partial<DeliveryDetails>) => void;

  // Active Customizer & Deals Modals
  customizerProduct: Product | null;
  isCustomizerOpen: boolean;
  openCustomizer: (product: Product) => void;
  closeCustomizer: () => void;

  activeCombo: ComboDeal | null;
  isComboOpen: boolean;
  openComboBuilder: (combo: ComboDeal) => void;
  closeComboBuilder: () => void;

  // Cart Drawer & Checkout Modals
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  isCheckoutModalOpen: boolean;
  setIsCheckoutModalOpen: (open: boolean) => void;

  // Orders & Tracking
  orders: Order[];
  myOrderNumbers: string[];
  activeTrackingOrderId: string | null;
  setActiveTrackingOrderId: (orderId: string | null) => void;
  createOrder: (paymentMethod: "cod" | "card") => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  syncFromBackend: () => Promise<void>;
  syncPublicMenu: () => Promise<void>;
  syncAdminOrders: () => Promise<void>;
  syncMyOrders: () => Promise<void>;
  lookupOrderByNumberAndPhone: (
    orderNumber: string,
    phone: string
  ) => Promise<{ ok: boolean; error?: string }>;

  // Thermal Receipt Modal
  selectedReceiptOrder: Order | null;
  isReceiptModalOpen: boolean;
  openReceiptModal: (order: Order) => void;
  closeReceiptModal: () => void;

  // WhatsApp Simulator
  isWhatsAppOpen: boolean;
  setIsWhatsAppOpen: (open: boolean) => void;
  whatsAppMessages: WhatsAppMessage[];
  addWhatsAppMessage: (text: string, sender?: "bot" | "user" | "rider", orderId?: string) => void;

  // KDS Settings
  soundAlertsEnabled: boolean;
  toggleSoundAlerts: () => void;

  // Subtotal & Total computations
  getCartSubtotal: () => number;
  getCartTax: () => number;
  getDeliveryFee: () => number;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial View Mode (Default Customer Storefront)
      viewMode: "storefront",
      setViewMode: (mode) => set({ viewMode: mode }),

      // Admin State
      isAdminLoggedIn: false,
      adminUser: null,
      adminToken: null,
      activeAdminTab: "overview",
      setActiveAdminTab: (tab) => set({ activeAdminTab: tab }),
      isAdminLoginModalOpen: false,
      setIsAdminLoginModalOpen: (open) => set({ isAdminLoginModalOpen: open }),

      // Customer Account Auth
      customerUser: null,
      authToken: null,
      registerCustomer: async (payload) => {
        const res = await apiClient.register(payload);
        if (res?.status === "success" && res.token && res.user) {
          set((state) => ({
            authToken: res.token,
            customerUser: res.user,
            deliveryDetails: {
              ...state.deliveryDetails,
              customerName: res.user.name || state.deliveryDetails.customerName,
              phone: res.user.phone || state.deliveryDetails.phone,
              email: res.user.email || state.deliveryDetails.email,
            },
          }));
          await get().syncMyOrders();
          return { ok: true };
        }
        return { ok: false, message: res?.message || "Account nahi ban saka." };
      },
      loginCustomer: async (identifier, password) => {
        const res = await apiClient.login(identifier, password);
        if (res?.status === "success" && res.token && res.user) {
          set((state) => ({
            authToken: res.token,
            customerUser: res.user,
            deliveryDetails: {
              ...state.deliveryDetails,
              customerName: res.user.name || state.deliveryDetails.customerName,
              phone: res.user.phone || state.deliveryDetails.phone,
              email: res.user.email || state.deliveryDetails.email,
            },
          }));
          await get().syncMyOrders();
          return { ok: true };
        }
        return { ok: false, message: res?.message || "Login fail ho gaya." };
      },
      logoutCustomer: () => {
        const token = get().authToken;
        if (token) apiClient.logout(token);
        set({ authToken: null, customerUser: null, orders: [] });
      },

      adminLogin: (email, pass) => {
        if (
          (email.trim().toLowerCase() === "admin@capitalpizza.pk" || email.trim().toLowerCase() === "admin@capitalpizza.com") &&
          pass === "password123"
        ) {
          const user: AdminUser = {
            name: "Admin Manager",
            email: "admin@capitalpizza.pk",
            role: "admin",
            outlet: "Main Adda Naya Lahore Outlet (Jhang Road)",
          };
          set({
            isAdminLoggedIn: true,
            adminUser: user,
            viewMode: "admin",
            isAdminLoginModalOpen: false,
          });
          // Acquire Sanctum Bearer token in background for protected /admin/* APIs
          apiClient.login(email.trim(), pass).then((res) => {
            if (res?.status === "success" && res.token) {
              set({ adminToken: res.token });
              get().syncAdminOrders();
            }
          });
          return { success: true, message: "Welcome to Capital Pizza Admin Portal!" };
        }
        return { success: false, message: "Invalid email or password. Use admin@capitalpizza.pk / password123" };
      },

      adminLogout: () => {
        const token = get().adminToken;
        if (token) apiClient.logout(token);
        set({
          isAdminLoggedIn: false,
          adminUser: null,
          adminToken: null,
          viewMode: "storefront",
        });
      },

      // Products & Stock
      products: PRODUCTS,
      toggleProductStock: (productId) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, inStock: !p.inStock } : p
          ),
        }));
        // Sync with Laravel backend
        apiClient.toggleStock("product", productId);
      },
      updateProductPrice: (productId, newPrice) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, basePrice: newPrice } : p
          ),
        }));
      },

      // Ingredients
      ingredients: INITIAL_INGREDIENTS,
      toggleIngredientAvailability: (ingredientId) => {
        set((state) => ({
          ingredients: state.ingredients.map((ing) =>
            ing.id === ingredientId ? { ...ing, isAvailable: !ing.isAvailable } : ing
          ),
        }));
      },
      updateIngredientStock: (ingredientId, delta) => {
        set((state) => ({
          ingredients: state.ingredients.map((ing) => {
            if (ing.id === ingredientId) {
              const newStock = Math.max(0, ing.currentStock + delta);
              return {
                ...ing,
                currentStock: newStock,
                isAvailable: newStock > 0,
              };
            }
            return ing;
          }),
        }));
      },

      // Order Type & Cart
      orderType: "delivery",
      setOrderType: (type) => set({ orderType: type }),

      cart: [],
      addToCart: (product, quantity = 1, customization, comboSelections) => {
        const unitPrice = customization
          ? customization.calculatedPrice
          : product.basePrice;
        const cartItemId = `${product.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;

        const newItem: CartItem = {
          cartItemId,
          productId: product.id,
          product,
          quantity,
          customization,
          comboSelections,
          unitPrice,
          totalPrice: unitPrice * quantity,
        };

        set((state) => ({
          cart: [...state.cart, newItem],
          isCartDrawerOpen: true,
        }));
      },

      removeFromCart: (cartItemId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.cartItemId !== cartItemId),
        }));
      },

      updateCartQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(cartItemId);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.cartItemId === cartItemId
              ? {
                  ...item,
                  quantity,
                  totalPrice: item.unitPrice * quantity,
                }
              : item
          ),
        }));
      },

      clearCart: () => set({ cart: [], appliedCoupon: null, couponDiscount: 0 }),

      // Coupons
      appliedCoupon: null,
      couponDiscount: 0,
      applyCoupon: (code) => {
        const coupon = POPULAR_COUPONS[code.toUpperCase()];
        const subtotal = get().getCartSubtotal();

        if (!coupon) {
          return { success: false, message: "Invalid promo coupon code." };
        }

        if (subtotal < coupon.minOrder) {
          return {
            success: false,
            message: `Minimum order of Rs. ${coupon.minOrder} required for code ${code.toUpperCase()}.`,
          };
        }

        let discount = 0;
        if (coupon.type === "percent") {
          discount = Math.round((subtotal * coupon.value) / 100);
        } else if (coupon.type === "fixed") {
          discount = coupon.value;
        } else if (coupon.type === "free_delivery") {
          discount = 100;
        }

        set({
          appliedCoupon: code.toUpperCase(),
          couponDiscount: discount,
        });

        return { success: true, message: `Coupon ${code.toUpperCase()} applied! Discount: Rs. ${discount}` };
      },

      removeCoupon: () => set({ appliedCoupon: null, couponDiscount: 0 }),

      // Customer & Delivery Info
      deliveryDetails: {
        customerName: "Chaudhry Bilal Ahmad",
        phone: "+92 300 8645123",
        email: "bilal.ahmad@example.com",
        address: "House 14, Gali No. 3, Near Jamia Masjid, Main Adda Naya Lahore",
        area: "Main Adda Naya Lahore",
        latitude: 31.2592,
        longitude: 72.8845,
        instructions: "Shop ke samnay wali gali mein red gate.",
      },
      setDeliveryDetails: (details) => {
        set((state) => ({
          deliveryDetails: { ...state.deliveryDetails, ...details },
        }));
      },

      // Customizer Modal State
      customizerProduct: null,
      isCustomizerOpen: false,
      openCustomizer: (product) => {
        set({ customizerProduct: product, isCustomizerOpen: true });
      },
      closeCustomizer: () => {
        set({ isCustomizerOpen: false, customizerProduct: null });
      },

      // Combo Builder Modal State
      activeCombo: null,
      isComboOpen: false,
      openComboBuilder: (combo) => {
        set({ activeCombo: combo, isComboOpen: true });
      },
      closeComboBuilder: () => {
        set({ isComboOpen: false, activeCombo: null });
      },

      // Drawers
      isCartDrawerOpen: false,
      setIsCartDrawerOpen: (open) => set({ isCartDrawerOpen: open }),

      isCheckoutModalOpen: false,
      setIsCheckoutModalOpen: (open) => set({ isCheckoutModalOpen: open }),

      // Orders
      orders: [],
      myOrderNumbers: [],
      activeTrackingOrderId: null,
      setActiveTrackingOrderId: (orderId) => set({ activeTrackingOrderId: orderId }),

      createOrder: (paymentMethod) => {
        const subtotal = get().getCartSubtotal();
        const tax = get().getCartTax();
        const deliveryFee = get().getDeliveryFee();
        const discount = get().couponDiscount;
        const totalAmount = get().getCartTotal();
        const orderNumber = `#CP-${Math.floor(1000 + Math.random() * 9000)}`;
        const orderId = `ord-${Date.now()}`;

        const newOrder: Order = {
          id: orderId,
          orderNumber,
          orderType: get().orderType,
          status: "received",
          items: [...get().cart],
          subtotal,
          tax,
          deliveryFee,
          discount,
          couponCode: get().appliedCoupon || undefined,
          totalAmount,
          paymentMethod,
          isPaid: paymentMethod === "card",
          deliveryDetails: { ...get().deliveryDetails },
          createdAt: new Date().toISOString(),
          estimatedDeliveryTime: "20-30 mins",
          riderName: "Muhammad Rizwan",
          riderPhone: "+92 302 7894561",
          riderLocation: { lat: 31.2588, lng: 72.8840 },
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
          activeTrackingOrderId: orderId,
          cart: [],
          appliedCoupon: null,
          couponDiscount: 0,
          isCheckoutModalOpen: false,
          isCartDrawerOpen: false,
          viewMode: "tracking",
        }));

        const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${newOrder.deliveryDetails.latitude},${newOrder.deliveryDetails.longitude}`;

        // Send automated WhatsApp confirmation message with rider GPS location
        get().addWhatsAppMessage(
          `🍕 *Capital Pizza (Naya Lahore / Gojra)*\nشکریہ *${newOrder.deliveryDetails.customerName}* صاحب!\nآپ کا آرڈر *${newOrder.orderNumber}* کل رقم *Rs. ${newOrder.totalAmount}* موصول ہو گیا ہے اور تندور میں لگ چکا ہے۔\n\n📍 *کسٹمر لوکیشن:* ${newOrder.deliveryDetails.address} (${newOrder.deliveryDetails.area})\n🗺️ *گوگل میپس پر دیکھیں:* ${mapsLink}\n🛵 *رائڈر:* Muhammad Rizwan (+92 302-7894561)`,
          "bot",
          orderId
        );

        // Track this order as belonging to THIS customer's device
        set((state) => ({
          myOrderNumbers: Array.from(new Set([newOrder.orderNumber, ...state.myOrderNumbers])),
        }));

        // Sync with Laravel Backend API & bind real MySQL order_number to this device/account
        apiClient
          .createOrder(
            {
              order_type: newOrder.orderType,
              payment_method: newOrder.paymentMethod,
              customer: {
                name: newOrder.deliveryDetails.customerName,
                phone: newOrder.deliveryDetails.phone,
                email: newOrder.deliveryDetails.email,
                address: newOrder.deliveryDetails.address,
                area: newOrder.deliveryDetails.area,
                latitude: newOrder.deliveryDetails.latitude,
                longitude: newOrder.deliveryDetails.longitude,
              },
              items: newOrder.items.map((it) => ({
                product_id: it.productId,
                quantity: it.quantity,
                unit_price: it.unitPrice,
                customization: it.customization,
              })),
            },
            get().authToken
          )
          .then((res) => {
            const dbOrder = res?.data;
            if (dbOrder?.order_number) {
              set((state) => ({
                orders: state.orders.map((o) =>
                  o.id === orderId
                    ? { ...o, id: `db-${dbOrder.id}`, orderNumber: dbOrder.order_number }
                    : o
                ),
                activeTrackingOrderId:
                  state.activeTrackingOrderId === orderId
                    ? `db-${dbOrder.id}`
                    : state.activeTrackingOrderId,
                myOrderNumbers: Array.from(
                  new Set([
                    dbOrder.order_number,
                    ...state.myOrderNumbers.filter((n) => n !== newOrder.orderNumber),
                  ])
                ),
              }));
            }
          });

        return newOrder;
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        }));

        // Persist status change to live Laravel API (strip non-numeric prefix if needed)
        const numericId = String(orderId).replace(/^db-/, "");
        if (/^\d+$/.test(numericId)) {
          apiClient.updateOrderStatus(numericId, status, get().adminToken);
        }

        const targetOrder = get().orders.find((o) => o.id === orderId);
        if (!targetOrder) return;

        const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${targetOrder.deliveryDetails.latitude},${targetOrder.deliveryDetails.longitude}`;

        // Automated WhatsApp updates based on status
        if (status === "cooking") {
          get().addWhatsAppMessage(
            `🔥 *Capital Kitchen Update:*\nآرڈر *${targetOrder.orderNumber}* اس وقت 800°F تندور میں تازہ تیار ہو رہا ہے!`,
            "bot",
            orderId
          );
        } else if (status === "ready") {
          get().addWhatsAppMessage(
            `✨ *Order Ready & Packed:*\nآرڈر *${targetOrder.orderNumber}* گرم تھرمل بیگ میں پیک ہو چکا ہے اور رائیڈر کے حوالے کر دیا گیا ہے۔`,
            "bot",
            orderId
          );
        } else if (status === "dispatched") {
          get().addWhatsAppMessage(
            `🛵 *رائیڈر روانہ ہو چکا ہے:*\nرائیڈر *${targetOrder.riderName || "Muhammad Rizwan"}* (فون: ${targetOrder.riderPhone || "+92 302-7894561"}) آپ کی لوکیشن کی طرف روانہ ہو گیا ہے۔\n🗺️ *رائڈر لوکیشن روٹ:* ${mapsLink}`,
            "rider",
            orderId
          );
        } else if (status === "delivered") {
          get().addWhatsAppMessage(
            `🎉 *Order Delivered!*\nآرڈر *${targetOrder.orderNumber}* آپ کو پہنچا دیا گیا ہے۔ Capital Pizza Naya Lahore کا انتخاب کرنے کا شکریہ! Enjoy your meal!`,
            "bot",
            orderId
          );
        }
      },

      syncFromBackend: async () => {
        // Default public sync ONLY fetches menu (never leaks other customers' orders!)
        await get().syncPublicMenu();
      },

      syncPublicMenu: async () => {
        const menuRes = await apiClient.getMenu();
        const apiProducts = menuRes?.data?.products;
        const apiCategories = menuRes?.data?.categories;
        if (Array.isArray(apiProducts) && apiProducts.length > 0) {
          const catSlugById: Record<number, string> = {};
          if (Array.isArray(apiCategories)) {
            for (const c of apiCategories) {
              catSlugById[c.id] = c.slug;
            }
          }
          const mappedProducts: Product[] = apiProducts.map((p: any) => ({
            id: p.slug || String(p.id),
            slug: p.slug || String(p.id),
            categoryId: (catSlugById[p.category_id] || "pizzas") as Product["categoryId"],
            name: p.name,
            description: p.description || "",
            basePrice: Number(p.base_price) || 0,
            image: p.image_url || "/pizza-hero.png",
            calories: Number(p.calories) || 750,
            isPopular: Boolean(p.is_popular),
            isChefSpecial: Boolean(p.is_chef_special),
            isCustomizable: Boolean(p.is_customizable),
            dietary: p.dietary || "non-veg",
            inStock: p.in_stock !== false,
            preparationTimeMins: Number(p.prep_time_minutes) || 15,
          }));
          set({ products: mappedProducts });
        }
      },

      syncAdminOrders: async () => {
        const token = get().adminToken;
        const ordersRes = await apiClient.getLiveOrders(token);
        const apiOrders = ordersRes?.data;
        if (Array.isArray(apiOrders)) {
          const mappedOrders: Order[] = apiOrders.map((o: any) => ({
            id: `db-${o.id}`,
            orderNumber: o.order_number || `#CP-${o.id}`,
            items: Array.isArray(o.items)
              ? o.items.map((it: any, idx: number) => ({
                  cartItemId: `item-${o.id}-${it.id || idx}`,
                  product: {
                    id: it.product?.slug || String(it.product_id || idx),
                    slug: it.product?.slug || String(it.product_id || idx),
                    categoryId: "pizzas" as Product["categoryId"],
                    name: it.product?.name || "Capital Piza Item",
                    description: it.product?.description || "",
                    basePrice: Number(it.unit_price) || 0,
                    image: it.product?.image_url || "/pizza-hero.png",
                    calories: Number(it.product?.calories) || 750,
                    isPopular: false,
                    isChefSpecial: false,
                    isCustomizable: false,
                    dietary: (it.product?.dietary || "non-veg") as Product["dietary"],
                    inStock: true,
                    preparationTimeMins: 15,
                  },
                  quantity: Number(it.quantity) || 1,
                  unitPrice: Number(it.unit_price) || 0,
                  totalPrice: Number(it.total_price) || 0,
                }))
              : [],
            subtotal: Number(o.subtotal) || 0,
            tax: Number(o.tax) || 0,
            deliveryFee: Number(o.delivery_fee) || 0,
            discount: Number(o.discount) || 0,
            totalAmount: Number(o.total_amount) || 0,
            status: (o.status || "received") as OrderStatus,
            orderType: o.order_type || "delivery",
            deliveryDetails: {
              customerName: o.customer_name || "Customer",
              phone: o.customer_phone || "",
              email: o.customer_email || "",
              address: o.delivery_address || "",
              area: o.delivery_area || "",
              latitude: Number(o.latitude) || 31.2584,
              longitude: Number(o.longitude) || 72.8837,
            },
            paymentMethod: o.payment_method === "card" ? "card" : "cod",
            isPaid: Boolean(o.is_paid),
            createdAt: o.created_at || new Date().toISOString(),
            estimatedDeliveryTime: "25 mins",
            riderName: o.rider_name || "Muhammad Rizwan",
            riderPhone: o.rider_phone || "+92 302-7894561",
          }));

          const existingNumbers = new Set(mappedOrders.map((m) => m.orderNumber));
          const localOnly = get().orders.filter(
            (lo) => !lo.id.startsWith("db-") && !existingNumbers.has(lo.orderNumber)
          );
          set({ orders: [...mappedOrders, ...localOnly] });
        }
      },

      syncMyOrders: async () => {
        const token = get().authToken;
        if (token) {
          const accRes = await apiClient.getMyOrders(token);
          const accOrders = accRes?.data;
          if (Array.isArray(accOrders)) {
            const mapped: Order[] = accOrders.map((o: any) => ({
              id: `db-${o.id}`,
              orderNumber: o.order_number || `#CP-${o.id}`,
              items: Array.isArray(o.items)
                ? o.items.map((it: any, idx: number) => ({
                    cartItemId: `item-${o.id}-${it.id || idx}`,
                    product: {
                      id: it.product?.slug || String(it.product_id || idx),
                      slug: it.product?.slug || String(it.product_id || idx),
                      categoryId: "pizzas" as Product["categoryId"],
                      name: it.product?.name || "Capital Piza Item",
                      description: it.product?.description || "",
                      basePrice: Number(it.unit_price) || 0,
                      image: it.product?.image_url || "/pizza-hero.png",
                      calories: Number(it.product?.calories) || 750,
                      isPopular: false,
                      isChefSpecial: false,
                      isCustomizable: false,
                      dietary: (it.product?.dietary || "non-veg") as Product["dietary"],
                      inStock: true,
                      preparationTimeMins: 15,
                    },
                    quantity: Number(it.quantity) || 1,
                    unitPrice: Number(it.unit_price) || 0,
                    totalPrice: Number(it.total_price) || 0,
                  }))
                : [],
              subtotal: Number(o.subtotal) || 0,
              tax: Number(o.tax) || 0,
              deliveryFee: Number(o.delivery_fee) || 0,
              discount: Number(o.discount) || 0,
              totalAmount: Number(o.total_amount) || 0,
              status: (o.status || "received") as OrderStatus,
              orderType: o.order_type || "delivery",
              deliveryDetails: {
                customerName: o.customer_name || "Customer",
                phone: o.customer_phone || "",
                email: o.customer_email || "",
                address: o.delivery_address || "",
                area: o.delivery_area || "",
                latitude: Number(o.latitude) || 31.2584,
                longitude: Number(o.longitude) || 72.8837,
              },
              paymentMethod: o.payment_method === "card" ? "card" : "cod",
              isPaid: Boolean(o.is_paid),
              createdAt: o.created_at || new Date().toISOString(),
              estimatedDeliveryTime: "25 mins",
              riderName: o.rider_name || "Muhammad Rizwan",
              riderPhone: o.rider_phone || "+92 302-7894561",
            }));
            set((state) => ({
              orders: mapped,
              myOrderNumbers: Array.from(
                new Set([...mapped.map((m) => m.orderNumber), ...state.myOrderNumbers])
              ),
            }));
            return;
          }
        }

        const myNums = get().myOrderNumbers;
        if (!myNums.length) return;
        const fetched: Order[] = [];
        for (const num of myNums) {
          const res = await apiClient.trackOrder(num);
          const o = res?.data;
          if (!o) continue;
          fetched.push({
            id: `db-${o.id}`,
            orderNumber: o.order_number || num,
            items: Array.isArray(o.items)
              ? o.items.map((it: any, idx: number) => ({
                  cartItemId: `item-${o.id}-${it.id || idx}`,
                  product: {
                    id: it.product?.slug || String(it.product_id || idx),
                    slug: it.product?.slug || String(it.product_id || idx),
                    categoryId: "pizzas" as Product["categoryId"],
                    name: it.product?.name || "Capital Piza Item",
                    description: it.product?.description || "",
                    basePrice: Number(it.unit_price) || 0,
                    image: it.product?.image_url || "/pizza-hero.png",
                    calories: Number(it.product?.calories) || 750,
                    isPopular: false,
                    isChefSpecial: false,
                    isCustomizable: false,
                    dietary: (it.product?.dietary || "non-veg") as Product["dietary"],
                    inStock: true,
                    preparationTimeMins: 15,
                  },
                  quantity: Number(it.quantity) || 1,
                  unitPrice: Number(it.unit_price) || 0,
                  totalPrice: Number(it.total_price) || 0,
                }))
              : [],
            subtotal: Number(o.subtotal) || 0,
            tax: Number(o.tax) || 0,
            deliveryFee: Number(o.delivery_fee) || 0,
            discount: Number(o.discount) || 0,
            totalAmount: Number(o.total_amount) || 0,
            status: (o.status || "received") as OrderStatus,
            orderType: o.order_type || "delivery",
            deliveryDetails: {
              customerName: o.customer_name || "Customer",
              phone: o.customer_phone || "",
              email: o.customer_email || "",
              address: o.delivery_address || "",
              area: o.delivery_area || "",
              latitude: Number(o.latitude) || 31.2584,
              longitude: Number(o.longitude) || 72.8837,
            },
            paymentMethod: o.payment_method === "card" ? "card" : "cod",
            isPaid: Boolean(o.is_paid),
            createdAt: o.created_at || new Date().toISOString(),
            estimatedDeliveryTime: "25 mins",
            riderName: o.rider_name || "Muhammad Rizwan",
            riderPhone: o.rider_phone || "+92 302-7894561",
          });
        }
        if (fetched.length > 0) {
          const fetchedNums = new Set(fetched.map((f) => f.orderNumber));
          const otherLocal = get().orders.filter(
            (lo) => myNums.includes(lo.orderNumber) && !fetchedNums.has(lo.orderNumber)
          );
          set({ orders: [...fetched, ...otherLocal] });
        }
      },

      lookupOrderByNumberAndPhone: async (orderNumber, phone) => {
        const cleanOrder = orderNumber.trim();
        const digitsInput = phone.replace(/\D/g, "").slice(-10);
        if (!cleanOrder || digitsInput.length < 7) {
          return { ok: false, error: "Order Number aur apna Mobile Number dono darj karein." };
        }
        const res = await apiClient.trackOrder(cleanOrder);
        const o = res?.data;
        if (!o) {
          return { ok: false, error: `Order "${cleanOrder}" nahi mila. Order Number dobara check karein.` };
        }
        const digitsDb = String(o.customer_phone || "").replace(/\D/g, "").slice(-10);
        if (!digitsDb || digitsDb.slice(-7) !== digitsInput.slice(-7)) {
          return { ok: false, error: "Mobile Number is Order Number ke saath match nahi karta." };
        }
        const realNum = o.order_number || cleanOrder;
        set((state) => ({
          myOrderNumbers: Array.from(new Set([realNum, ...state.myOrderNumbers])),
          activeTrackingOrderId: `db-${o.id}`,
        }));
        await get().syncMyOrders();
        return { ok: true };
      },

      // Receipts
      selectedReceiptOrder: null,
      isReceiptModalOpen: false,
      openReceiptModal: (order) => set({ selectedReceiptOrder: order, isReceiptModalOpen: true }),
      closeReceiptModal: () => set({ isReceiptModalOpen: false, selectedReceiptOrder: null }),

      // WhatsApp Simulator
      isWhatsAppOpen: false,
      setIsWhatsAppOpen: (open) => set({ isWhatsAppOpen: open }),
      whatsAppMessages: [
        {
          id: "m-1",
          timestamp: "12:45 PM",
          sender: "bot",
          text: "👋 خوش آمدید! *Capital Pizza (Adda Naya Lahore, Jhang Road near Gojra)* میں آپ کا خیر مقدم ہے۔ آن لائن آرڈر کریں اور لائیو رائیڈر لوکیشن حاصل کریں۔",
        },
      ],
      addWhatsAppMessage: (text, sender = "bot", orderId) => {
        const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const newMsg: WhatsAppMessage = {
          id: `wa-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          timestamp: time,
          sender,
          text,
          orderId,
        };
        set((state) => ({
          whatsAppMessages: [...state.whatsAppMessages, newMsg],
          isWhatsAppOpen: true,
        }));
      },

      // Sound Alerts
      soundAlertsEnabled: true,
      toggleSoundAlerts: () => set((state) => ({ soundAlertsEnabled: !state.soundAlertsEnabled })),

      // Computations
      getCartSubtotal: () => {
        return Math.round(
          get()
            .cart.reduce((sum, item) => sum + item.totalPrice, 0)
        );
      },
      getCartTax: () => {
        return 0; // Tax inclusive
      },
      getDeliveryFee: () => {
        if (get().orderType === "takeaway") return 0;
        if (get().appliedCoupon === "FREEDELIVERY") return 0;
        return 100; // Rs. 100 local delivery
      },
      getCartTotal: () => {
        const subtotal = get().getCartSubtotal();
        const delivery = get().getDeliveryFee();
        const discount = get().couponDiscount;
        return Math.max(0, subtotal + delivery - discount);
      },
      getCartItemCount: () => {
        return get().cart.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "capital-pizza-store-v6",
      partialize: (state) => ({
        cart: state.cart,
        orderType: state.orderType,
        appliedCoupon: state.appliedCoupon,
        couponDiscount: state.couponDiscount,
        deliveryDetails: state.deliveryDetails,
        orders: state.orders,
        myOrderNumbers: state.myOrderNumbers,
        ingredients: state.ingredients,
        products: state.products,
        whatsAppMessages: state.whatsAppMessages,
        isAdminLoggedIn: state.isAdminLoggedIn,
        adminUser: state.adminUser,
        adminToken: state.adminToken,
        customerUser: state.customerUser,
        authToken: state.authToken,
      }),
    }
  )
);
