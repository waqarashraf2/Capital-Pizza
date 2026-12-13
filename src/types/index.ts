export type CategoryId = "pizzas" | "burgers" | "sides" | "desserts" | "drinks" | "combos";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  icon: string;
  badge?: string;
}

export type PizzaSize = "small" | "medium" | "large" | "monster";

export interface SizeOption {
  id: PizzaSize;
  name: string;
  inches: number;
  slices: number;
  serves: string;
  priceMultiplier: number;
  basePrice: number;
}

export type CrustTypeId = "pan" | "thin" | "cheese_stuffed" | "royal_crown";

export interface CrustOption {
  id: CrustTypeId;
  name: string;
  description: string;
  extraPrice: number;
  badge?: string;
}

export type SauceTypeId = "classic_marinara" | "smoky_bbq" | "white_truffle" | "spicy_arrabbiata";

export interface SauceOption {
  id: SauceTypeId;
  name: string;
  color: string;
  spiceLevel: number;
}

export type CheeseLevelId = "light" | "regular" | "extra" | "double_burst";

export interface CheeseOption {
  id: CheeseLevelId;
  name: string;
  extraPrice: number;
  calories: number;
}

export type ToppingCategory = "meat" | "veg" | "cheese_extra";

export interface ToppingOption {
  id: string;
  name: string;
  category: ToppingCategory;
  pricePerPortion: number;
  calories: number;
  icon: string;
  isPopular?: boolean;
}

export interface SelectedTopping {
  toppingId: string;
  portion: "single" | "double";
}

export interface PizzaCustomization {
  size: PizzaSize;
  crust: CrustTypeId;
  sauce: SauceTypeId;
  cheese: CheeseLevelId;
  toppings: SelectedTopping[];
  specialInstructions?: string;
  calculatedPrice: number;
  calculatedCalories: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: CategoryId;
  description: string;
  basePrice: number;
  image: string;
  calories?: number;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  isCustomizable?: boolean;
  dietary?: "veg" | "non-veg" | "halal" | "spicy";
  availableSizes?: PizzaSize[];
  inStock: boolean;
  preparationTimeMins: number;
}

export interface ComboItemSlot {
  id: string;
  title: string;
  category: CategoryId;
  allowedProductIds?: string[];
  defaultProductId?: string;
  quantity: number;
}

export interface ComboDeal {
  id: string;
  name: string;
  badge: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  slots: ComboItemSlot[];
}

export interface SelectedComboSlot {
  slotId: string;
  productId: string;
  customization?: PizzaCustomization;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  product: Product;
  quantity: number;
  customization?: PizzaCustomization;
  comboSelections?: SelectedComboSlot[];
  unitPrice: number;
  totalPrice: number;
}

export type OrderType = "delivery" | "takeaway";

export type OrderStatus = "received" | "cooking" | "ready" | "dispatched" | "delivered" | "cancelled";

export type PaymentMethod = "cod" | "card" | "wallet";

export interface DeliveryDetails {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  area: string;
  latitude: number;
  longitude: number;
  instructions?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  orderType: OrderType;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  couponCode?: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  isPaid: boolean;
  deliveryDetails: DeliveryDetails;
  createdAt: string;
  estimatedDeliveryTime: string;
  riderName?: string;
  riderPhone?: string;
  riderLocation?: { lat: number; lng: number };
}

export interface RawIngredient {
  id: string;
  name: string;
  unit: string;
  currentStock: number;
  minThreshold: number;
  isAvailable: boolean;
  category: string;
}

export interface WhatsAppMessage {
  id: string;
  timestamp: string;
  sender: "bot" | "user" | "rider";
  text: string;
  orderId?: string;
  buttons?: { text: string; action: string }[];
}
