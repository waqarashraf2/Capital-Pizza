# 🍕 Crust & Crave - Luxury Fast Food & Pizza Ecosystem (Web + POS + KDS + API)

An ultra-modern, production-grade fast-food & pizza ordering platform featuring an interactive visual Pizza Customizer, multi-step Deals Engine, animated Live Order Tracking, integrated Admin POS terminal, Kitchen Display System (KDS) with audio chimes, 80mm Thermal Receipt generator, live inventory stock manager with 1-click Out-of-Stock switches, real-time WhatsApp alert simulator, and a decoupled Laravel 11 RESTful API backend architecture.

---

## 🌟 Key Functional Features

### 1. 🎨 Dynamic Customer Front-End & Storefront
- **Luxury Fast-Food Aesthetic:** Dark charcoal (`#0F0F12`), glowing crimson (`#E63946`), golden amber crust (`#F4A261`), and cream white typography.
- **Hero Showcase:** 3D/Parallax floating artisan pizza slice with live ingredient callout badges and quick CTAs.
- **Master Pizza Customizer Studio:**
  - Dynamic 2D/3D visual pizza canvas with real-time crust, sauce, and cheese layers.
  - Size selector (Personal 9", Medium 12", Large 14", Monster XL 16") with live price multiplier.
  - Artisan Crust selection (Pan Crust, Thin & Crispy, Mozzarella Stuffed Crust, Royal Crown).
  - Base sauces (San Marzano Marinara, White Truffle Crema, Smoky BBQ, Fiery Arrabbiata).
  - Toppings Matrix (Pepperoni, BBQ Chicken, Beef Sausage, Mushrooms, Olives, Jalapenos, Peppers, Basil) with Single / Double switches, live calories, and price calculator.
- **Mega Deals & Combo Engine:** Multi-step bundle selector (e.g. Choose 2 Pizzas ➔ Choose Appetizer ➔ Choose Dessert) with up to 35% savings.
- **Feast Bag & Smart Checkout:**
  - Delivery vs Takeaway switcher with dynamic ETA.
  - Coupon engine (`CRUST20` 20% off, `FREEDELIVERY`, `CHEESYLOVE`).
  - Simulated interactive GPS pin-drop map modal.
  - Instant Card / Cash on Delivery payment simulator.

### 2. 🛵 Live Order Tracking Page
- Animated 4-step status pipeline: `Order Received` ➔ `In Kitchen Oven` ➔ `Out For Delivery` ➔ `Feast Delivered`.
- Delivery fleet rider telemetry (Driver Marcus Brody, contact shortcuts, live ETA countdown).
- Instant demo status controllers to test status progression in real-time.

### 3. 👨‍🍳 Integrated Admin POS & Kitchen Management (KDS)
- **Live Kitchen Display System (KDS):** Kanban board (`New Orders`, `In Oven (Cooking)`, `Ready / Packed`, `Dispatched`) with 1-click transitions, order age elapsed timers, and Web Audio synthesized chimes.
- **Admin POS Terminal:** High-speed counter cashier ordering interface with instant table/guest ticket builder.
- **80mm Thermal Receipt Generator:** Authentic printable receipt modal with order ID, itemized customizations, tax breakdown, barcode, and standard browser print trigger (`window.print()`).
- **Live Inventory & Stock Manager:** Track raw commissary ingredients + 1-click Out-of-Stock switches for any menu item or ingredient (instantly disabling customer ordering).

### 4. 💬 Automated WhatsApp Notification Simulator
- Floating interactive WhatsApp phone simulator with live automated bot updates:
  - Order confirmation receipt with live tracking URL.
  - 800°F stone-oven baking notification.
  - Driver dispatch telemetry and contact details.

### 5. 🛠️ Decoupled Laravel 11 Backend API
- Database migrations for `categories`, `products`, `product_variations`, `crust_types`, `toppings`, `inventories`, `orders`, `order_items`, `order_item_customizations`.
- Eloquent models and RESTful API endpoints in `backend-laravel/` ready for future React Native and Flutter mobile apps.
- Interactive API Explorer in the web application under the "Laravel API" tab.

---

## 🚀 Quick Start Guide

### 1. Launch the Application
In your terminal, run:

```bash
# Start the Next.js development server
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

### 2. Production Build Check
```bash
npm run build
npm run start
```

---

## 📱 Navigation & Mode Switching
Use the top navigation pills to switch seamlessly between ecosystem views:
1. **Storefront:** Customer ordering catalog, hero, customizer, deals, cart.
2. **Admin POS:** Counter cashier terminal with quick ticket billing.
3. **Kitchen KDS:** Live stone-oven Kanban board with audio chimes.
4. **Stock Manager:** Raw ingredient commissary & 1-click Out-of-Stock switches.
5. **Live Tracking:** Real-time order status pipeline and rider telemetry.
6. **Laravel API:** Interactive API documentation and schema explorer.
