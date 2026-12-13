import {
  Category,
  Product,
  ComboDeal,
  SizeOption,
  CrustOption,
  SauceOption,
  CheeseOption,
  ToppingOption,
  RawIngredient,
  Order
} from "@/types";

export const RESTAURANT_INFO = {
  name: "Capital Pizza",
  tagline: "Taste of Perfection",
  location: "Main Adda Naya Lahore, Jhang Road, Near Gojra, Punjab, Pakistan",
  phone: "+92 300 7712345",
  phoneFormatted: "0300-7712345",
  whatsapp: "+92 300 7712345",
  city: "Naya Lahore (Gojra / Toba Tek Singh District)",
  coords: {
    lat: 31.2584,
    lng: 72.8837,
  }
};

export const DELIVERY_AREAS = [
  "Main Adda Naya Lahore",
  "Jhang Road (Naya Lahore Section)",
  "Gojra Road Chowk",
  "Painsra Road",
  "Main Bazaar Naya Lahore",
  "Chak No. 341 JB",
  "Chak No. 342 JB",
  "Chak No. 343 JB",
  "Gojra Bypass Link",
  "Al-Rehman Town",
  "Madina Town Naya Lahore",
  "D-Type Colony Road",
];

export const CATEGORIES: Category[] = [
  {
    id: "pizzas",
    name: "Capital Special Pizzas",
    description: "Stone-baked freshly hand-stretched crusts with rich mozzarella & chicken chunks",
    icon: "Pizza",
    badge: "Hot Selling"
  },
  {
    id: "burgers",
    name: "Crispy & Smash Burgers",
    description: "Double smash beef & zinger crispy buttermilk burgers on fresh buns",
    icon: "Beef",
    badge: "Chef Choice"
  },
  {
    id: "sides",
    name: "Loaded Sides & Fries",
    description: "Crispy curly fries, loaded molten cheese fries, and garlic herb bread",
    icon: "UtensilsCrossed"
  },
  {
    id: "combos",
    name: "Family Mega Deals",
    description: "Special party & family feast deals with heavy savings",
    icon: "Sparkles",
    badge: "Bachat Deals"
  },
  {
    id: "desserts",
    name: "Desserts & Shakes",
    description: "Warm molten chocolate lava cake and thick chilled shakes",
    icon: "Cake"
  },
  {
    id: "drinks",
    name: "Chilled Refreshers",
    description: "Gourmet mint margaritas, soft drinks, and mineral water",
    icon: "GlassWater"
  }
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: "small",
    name: "Small (Personal)",
    inches: 7,
    slices: 4,
    serves: "1 Person",
    priceMultiplier: 0.65,
    basePrice: 550
  },
  {
    id: "medium",
    name: "Medium (Regular)",
    inches: 10,
    slices: 6,
    serves: "2-3 Persons",
    priceMultiplier: 1.0,
    basePrice: 1050
  },
  {
    id: "large",
    name: "Large (Family)",
    inches: 13,
    slices: 8,
    serves: "3-4 Persons",
    priceMultiplier: 1.45,
    basePrice: 1550
  },
  {
    id: "monster",
    name: "Monster XL (Party)",
    inches: 16,
    slices: 12,
    serves: "5-6 Persons",
    priceMultiplier: 1.95,
    basePrice: 2150
  }
];

export const CRUST_OPTIONS: CrustOption[] = [
  {
    id: "pan",
    name: "Golden Pan Crust",
    description: "Fluffy, thick, golden butter crust with crispy edges",
    extraPrice: 0,
  },
  {
    id: "thin",
    name: "Crispy Thin Italian Crust",
    description: "Light, crunchy thin crust for authentic pizza lovers",
    extraPrice: 0,
    badge: "Light"
  },
  {
    id: "cheese_stuffed",
    name: "Mozzarella Cheese Stuffed Crust",
    description: "Crust ring loaded with stringy melted mozzarella cheese",
    extraPrice: 250,
    badge: "Most Popular"
  },
  {
    id: "royal_crown",
    name: "Royal Crown Kabab Crust",
    description: "Crown rim stuffed with chicken seekh kabab & creamy garlic cheese",
    extraPrice: 350,
    badge: "Chef Special"
  }
];

export const SAUCE_OPTIONS: SauceOption[] = [
  {
    id: "classic_marinara",
    name: "Italian Tomato Herb Sauce",
    color: "#E63946",
    spiceLevel: 0
  },
  {
    id: "white_truffle",
    name: "Creamy Garlic Ranch Sauce",
    color: "#F4F1DE",
    spiceLevel: 0
  },
  {
    id: "smoky_bbq",
    name: "Smoky Barbecue Sauce",
    color: "#78290F",
    spiceLevel: 1
  },
  {
    id: "spicy_arrabbiata",
    name: "Pakistani Spicy Tikka Hot Sauce",
    color: "#9E2A2B",
    spiceLevel: 3
  }
];

export const CHEESE_OPTIONS: CheeseOption[] = [
  {
    id: "light",
    name: "Light Mozzarella",
    extraPrice: 0,
    calories: 140
  },
  {
    id: "regular",
    name: "Regular Cheese Blanket",
    extraPrice: 0,
    calories: 280
  },
  {
    id: "extra",
    name: "Extra Cheese Burst (+35%)",
    extraPrice: 180,
    calories: 390
  },
  {
    id: "double_burst",
    name: "Double Cheese Pool (Mozzarella + Cheddar)",
    extraPrice: 290,
    calories: 520
  }
];

export const TOPPING_OPTIONS: ToppingOption[] = [
  {
    id: "chicken_tikka",
    name: "Spicy Chicken Tikka Boti",
    category: "meat",
    pricePerPortion: 180,
    calories: 130,
    icon: "Flame",
    isPopular: true
  },
  {
    id: "chicken_fajita",
    name: "Smoky Chicken Fajita Chunks",
    category: "meat",
    pricePerPortion: 180,
    calories: 120,
    icon: "Flame",
    isPopular: true
  },
  {
    id: "beef_pepperoni",
    name: "Crispy Beef Pepperoni Slices",
    category: "meat",
    pricePerPortion: 200,
    calories: 140,
    icon: "CircleDot",
    isPopular: true
  },
  {
    id: "seekh_kabab",
    name: "Spiced Chicken Seekh Kabab Bites",
    category: "meat",
    pricePerPortion: 220,
    calories: 150,
    icon: "Beef"
  },
  {
    id: "mushrooms",
    name: "Button Mushrooms",
    category: "veg",
    pricePerPortion: 100,
    calories: 25,
    icon: "Leaf"
  },
  {
    id: "black_olives",
    name: "Imported Black Olives",
    category: "veg",
    pricePerPortion: 90,
    calories: 35,
    icon: "Circle",
    isPopular: true
  },
  {
    id: "jalapenos",
    name: "Fiery Pickled Jalapenos",
    category: "veg",
    pricePerPortion: 80,
    calories: 15,
    icon: "Flame",
    isPopular: true
  },
  {
    id: "bell_peppers",
    name: "Fresh Green Capsicum",
    category: "veg",
    pricePerPortion: 70,
    calories: 20,
    icon: "Layers"
  },
  {
    id: "onions",
    name: "Crisp Red Onions",
    category: "veg",
    pricePerPortion: 60,
    calories: 30,
    icon: "Sun"
  },
  {
    id: "sweet_corn",
    name: "Sweet Golden Corn",
    category: "veg",
    pricePerPortion: 80,
    calories: 35,
    icon: "Sparkles"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "capital-special-supreme",
    name: "Capital Pizza Royal Supreme",
    slug: "capital-pizza-royal-supreme",
    categoryId: "pizzas",
    description: "Capital signature combination of chicken tikka, fajita chunks, beef pepperoni, smoked sausages, black olives, mushrooms, capsicum, and 100% mozzarella cheese pull.",
    basePrice: 1199,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop",
    calories: 890,
    isPopular: true,
    isChefSpecial: true,
    isCustomizable: true,
    dietary: "non-veg",
    inStock: true,
    preparationTimeMins: 15
  },
  {
    id: "chicken-tikka-feast",
    name: "Desi Chicken Tikka Boti Pizza",
    slug: "chicken-tikka-feast",
    categoryId: "pizzas",
    description: "Traditional spicy charcoal-grilled marinated chicken tikka chunks, sliced red onions, green chilies, coriander, and thick mozzarella on golden crust.",
    basePrice: 1099,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop",
    calories: 940,
    isPopular: true,
    isChefSpecial: true,
    isCustomizable: true,
    dietary: "spicy",
    inStock: true,
    preparationTimeMins: 16
  },
  {
    id: "chicken-fajita-overload",
    name: "Smoky Chicken Fajita Overload",
    slug: "chicken-fajita-overload",
    categoryId: "pizzas",
    description: "Tender chicken fajita chunks, sautéed bell peppers, onions, imported black olives, and secret Capital herb sauce.",
    basePrice: 1099,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
    calories: 880,
    isPopular: true,
    isChefSpecial: false,
    isCustomizable: true,
    dietary: "non-veg",
    inStock: true,
    preparationTimeMins: 15
  },
  {
    id: "pepperoni-feast",
    name: "Crispy Beef Pepperoni Feast",
    slug: "pepperoni-feast",
    categoryId: "pizzas",
    description: "Loaded double layer of crispy cupping beef pepperoni slices with rich mozzarella and oregano garlic crust.",
    basePrice: 1250,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000&auto=format&fit=crop",
    calories: 990,
    isPopular: true,
    isChefSpecial: false,
    isCustomizable: true,
    dietary: "non-veg",
    inStock: true,
    preparationTimeMins: 15
  },
  {
    id: "malai-boti-crema",
    name: "Creamy Malai Boti Deluxe",
    slug: "malai-boti-crema",
    categoryId: "pizzas",
    description: "Mild & creamy marinated malai chicken boti on rich white garlic sauce base, topped with sweet corn, mushrooms, and melted cheddar.",
    basePrice: 1199,
    image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?q=80&w=1000&auto=format&fit=crop",
    calories: 870,
    isPopular: true,
    isChefSpecial: true,
    isCustomizable: true,
    dietary: "non-veg",
    inStock: true,
    preparationTimeMins: 18
  },
  {
    id: "capital-zinger-burger",
    name: "Capital Mega Zinger Crunch Burger",
    slug: "capital-zinger-burger",
    categoryId: "burgers",
    description: "Extra crispy fried chicken fillet dipped in secret spicy sauce, iceberg lettuce, melted cheese slice, and butter-toasted sesame bun.",
    basePrice: 550,
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=1000&auto=format&fit=crop",
    calories: 780,
    isPopular: true,
    isChefSpecial: true,
    isCustomizable: false,
    dietary: "spicy",
    inStock: true,
    preparationTimeMins: 10
  },
  {
    id: "double-smash-beef",
    name: "Double Smash Beef Burger",
    slug: "double-smash-beef",
    categoryId: "burgers",
    description: "Two 100% prime beef patties with caramelized crust edges, double American cheese slices, caramelized onions, and house sauce.",
    basePrice: 750,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
    calories: 890,
    isPopular: true,
    isChefSpecial: false,
    isCustomizable: false,
    dietary: "non-veg",
    inStock: true,
    preparationTimeMins: 12
  },
  {
    id: "loaded-cheesy-fries",
    name: "Molten Cheddar Loaded Waffle Fries",
    slug: "loaded-cheesy-fries",
    categoryId: "sides",
    description: "Crispy criss-cut waffle fries loaded with melted cheese sauce, chicken chunks, pickled jalapenos, and garlic mayo drizzle.",
    basePrice: 480,
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=1000&auto=format&fit=crop",
    calories: 590,
    isPopular: true,
    isChefSpecial: false,
    isCustomizable: false,
    dietary: "non-veg",
    inStock: true,
    preparationTimeMins: 8
  },
  {
    id: "garlic-herb-bread",
    name: "Cheesy Garlic Herb Pull-Apart Bread",
    slug: "garlic-herb-bread",
    categoryId: "sides",
    description: "Freshly baked artisan bread with garlic butter spread, melted mozzarella cheese, and herbs with spicy dip.",
    basePrice: 380,
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?q=80&w=1000&auto=format&fit=crop",
    calories: 420,
    isPopular: false,
    isChefSpecial: false,
    isCustomizable: false,
    dietary: "veg",
    inStock: true,
    preparationTimeMins: 8
  },
  {
    id: "molten-lava-cake",
    name: "Warm Belgian Molten Lava Cake",
    slug: "molten-lava-cake",
    categoryId: "desserts",
    description: "Rich dark chocolate cake with an oozing warm chocolate ganache center, served with vanilla scoop.",
    basePrice: 420,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1000&auto=format&fit=crop",
    calories: 510,
    isPopular: true,
    isChefSpecial: true,
    isCustomizable: false,
    dietary: "veg",
    inStock: true,
    preparationTimeMins: 6
  },
  {
    id: "mint-margarita-refresher",
    name: "Chilled Mint Lemon Margarita",
    slug: "mint-margarita-refresher",
    categoryId: "drinks",
    description: "Ice-cold sparkling soda blended with fresh mint leaves, lemon juice, black salt, and crushed ice.",
    basePrice: 220,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop",
    calories: 85,
    isPopular: true,
    isChefSpecial: false,
    isCustomizable: false,
    dietary: "veg",
    inStock: true,
    preparationTimeMins: 3
  },
  {
    id: "cold-drink-1-5l",
    name: "Cold Drink (1.5 Litre)",
    slug: "cold-drink-1-5l",
    categoryId: "drinks",
    description: "Choice of chilled Coca-Cola, Sprite, or Fanta (1.5 Litre family bottle).",
    basePrice: 250,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1000&auto=format&fit=crop",
    calories: 200,
    isPopular: true,
    isChefSpecial: false,
    isCustomizable: false,
    dietary: "veg",
    inStock: true,
    preparationTimeMins: 1
  }
];

export const COMBOS: ComboDeal[] = [
  {
    id: "naya-lahore-family-deal",
    name: "Capital Naya Lahore Family Feast",
    badge: "Save Rs. 850 (Bachat Deal)",
    description: "2 Medium Pizzas (Any Flavor) + 1 Loaded Fries + 4 Pcs Garlic Bread + 1.5L Cold Drink.",
    price: 2699,
    originalPrice: 3550,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
    slots: [
      {
        id: "deal_pizza_1",
        title: "1st Medium Pizza",
        category: "pizzas",
        quantity: 1,
        defaultProductId: "capital-special-supreme"
      },
      {
        id: "deal_pizza_2",
        title: "2nd Medium Pizza",
        category: "pizzas",
        quantity: 1,
        defaultProductId: "chicken-tikka-feast"
      },
      {
        id: "deal_side_1",
        title: "Gourmet Side / Fries",
        category: "sides",
        quantity: 1,
        defaultProductId: "loaded-cheesy-fries"
      },
      {
        id: "deal_drink_1",
        title: "1.5L Cold Drink",
        category: "drinks",
        quantity: 1,
        defaultProductId: "cold-drink-1-5l"
      }
    ]
  },
  {
    id: "capital-duo-deal",
    name: "Capital Midnight Duo Deal",
    badge: "For 2 Cravers",
    description: "1 Regular Pizza + 1 Mega Zinger Burger + Regular Fries + 2 Drinks.",
    price: 1650,
    originalPrice: 2150,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
    slots: [
      {
        id: "duo_pizza",
        title: "Choose Medium Pizza",
        category: "pizzas",
        quantity: 1,
        defaultProductId: "chicken-fajita-overload"
      },
      {
        id: "duo_burger",
        title: "Choose Burger",
        category: "burgers",
        quantity: 1,
        defaultProductId: "capital-zinger-burger"
      },
      {
        id: "duo_side",
        title: "Choose Side",
        category: "sides",
        quantity: 1,
        defaultProductId: "garlic-herb-bread"
      }
    ]
  }
];

export const INITIAL_INGREDIENTS: RawIngredient[] = [
  { id: "ing-1", name: "Mozzarella Cheese", unit: "kg", currentStock: 50, minThreshold: 10, isAvailable: true, category: "Dairy" },
  { id: "ing-2", name: "Fresh Pizza Dough Balls", unit: "balls", currentStock: 150, minThreshold: 30, isAvailable: true, category: "Bakery" },
  { id: "ing-3", name: "Chicken Tikka Meat", unit: "kg", currentStock: 25, minThreshold: 5, isAvailable: true, category: "Meat" },
  { id: "ing-4", name: "Chicken Fajita Meat", unit: "kg", currentStock: 25, minThreshold: 5, isAvailable: true, category: "Meat" },
  { id: "ing-5", name: "Beef Pepperoni", unit: "kg", currentStock: 15, minThreshold: 4, isAvailable: true, category: "Meat" },
  { id: "ing-6", name: "Black Olives", unit: "cans", currentStock: 40, minThreshold: 8, isAvailable: true, category: "Produce" },
  { id: "ing-7", name: "Pickled Jalapenos", unit: "jars", currentStock: 30, minThreshold: 6, isAvailable: true, category: "Produce" },
  { id: "ing-8", name: "Zinger Fillets", unit: "pcs", currentStock: 90, minThreshold: 20, isAvailable: true, category: "Meat" },
  { id: "ing-9", name: "Burger Buns", unit: "pcs", currentStock: 120, minThreshold: 25, isAvailable: true, category: "Bakery" },
  { id: "ing-10", name: "Waffle Cut Fries", unit: "bags", currentStock: 35, minThreshold: 10, isAvailable: true, category: "Frozen" },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-cp-101",
    orderNumber: "#CP-7821",
    orderType: "delivery",
    status: "cooking",
    items: [
      {
        cartItemId: "c-101",
        productId: "capital-special-supreme",
        product: PRODUCTS[0],
        quantity: 1,
        unitPrice: 1449,
        totalPrice: 1449,
        customization: {
          size: "medium",
          crust: "cheese_stuffed",
          sauce: "classic_marinara",
          cheese: "regular",
          toppings: [{ toppingId: "chicken_tikka", portion: "double" }, { toppingId: "black_olives", portion: "single" }],
          specialInstructions: "Spicy bana dein aur oregano zyada daalein.",
          calculatedPrice: 1449,
          calculatedCalories: 950
        }
      },
      {
        cartItemId: "c-102",
        productId: "loaded-cheesy-fries",
        product: PRODUCTS[7],
        quantity: 1,
        unitPrice: 480,
        totalPrice: 480
      }
    ],
    subtotal: 1929,
    tax: 0,
    deliveryFee: 100,
    discount: 200,
    couponCode: "CAPITAL200",
    totalAmount: 1829,
    paymentMethod: "cod",
    isPaid: false,
    deliveryDetails: {
      customerName: "Chaudhry Bilal Ahmad",
      phone: "+92 300 8645123",
      email: "bilal.ahmad@example.com",
      address: "House 14, Gali No. 3, Near Jamia Masjid, Main Adda Naya Lahore",
      area: "Main Adda Naya Lahore",
      latitude: 31.2592,
      longitude: 72.8845,
      instructions: "Shop ke bilkul samnay gali mein red gate."
    },
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    estimatedDeliveryTime: "20-30 mins",
    riderName: "Muhammad Rizwan",
    riderPhone: "+92 302 7894561",
    riderLocation: { lat: 31.2588, lng: 72.8840 }
  },
  {
    id: "ord-cp-102",
    orderNumber: "#CP-7822",
    orderType: "delivery",
    status: "received",
    items: [
      {
        cartItemId: "c-103",
        productId: "chicken-tikka-feast",
        product: PRODUCTS[1],
        quantity: 1,
        unitPrice: 1550,
        totalPrice: 1550,
        customization: {
          size: "large",
          crust: "pan",
          sauce: "spicy_arrabbiata",
          cheese: "extra",
          toppings: [{ toppingId: "chicken_tikka", portion: "double" }, { toppingId: "jalapenos", portion: "single" }],
          calculatedPrice: 1550,
          calculatedCalories: 1100
        }
      }
    ],
    subtotal: 1550,
    tax: 0,
    deliveryFee: 100,
    discount: 0,
    totalAmount: 1650,
    paymentMethod: "cod",
    isPaid: false,
    deliveryDetails: {
      customerName: "Mian Hamza Tariq",
      phone: "+92 304 9871234",
      email: "hamza.t@example.com",
      address: "Near Gojra Road Chowk, Chak No. 341 JB, Naya Lahore",
      area: "Gojra Road Chowk",
      latitude: 31.2610,
      longitude: 72.8860,
      instructions: "Pohnch kar call karein."
    },
    createdAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    estimatedDeliveryTime: "25-35 mins"
  }
];

export const POPULAR_COUPONS: { [code: string]: { type: "percent" | "fixed" | "free_delivery"; value: number; minOrder: number; description: string } } = {
  CAPITAL200: {
    type: "fixed",
    value: 200,
    minOrder: 1200,
    description: "Rs. 200 Instant Discount on orders above Rs. 1,200"
  },
  NAYALAHORE: {
    type: "percent",
    value: 15,
    minOrder: 1000,
    description: "15% OFF for Naya Lahore & Gojra residents"
  },
  FREEDELIVERY: {
    type: "free_delivery",
    value: 100,
    minOrder: 800,
    description: "Free Delivery on orders above Rs. 800"
  }
};
