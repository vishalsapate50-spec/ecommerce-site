export type Category =
  | "Electronics"
  | "Fashion"
  | "Shoes"
  | "Watches"
  | "Groceries"
  | "Beauty"
  | "Bike Accessories"
  | "Home"
  | "Gaming";

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: Category;
  image: string;
  images: string[];
  description: string;
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  orders: Order[];
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  shippingAddress: Address;
  createdAt: string;
}

export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Chronos Elite",
    brand: "Auris",
    price: 2490,
    originalPrice: 3200,
    category: "Watches",
    image: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1670177257750-9b47927f68eb?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1584378687113-8739c327634c?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Swiss-made automatic movement with sapphire crystal glass. Water resistant to 100m. A masterpiece of horological precision, the Chronos Elite features a 42mm case in 316L stainless steel with a sunburst dial and luminous hands.",
    rating: 4.9,
    reviewCount: 128,
    stock: 8,
    tags: ["Swiss", "Automatic", "Luxury"],
    featured: true,
  },
  {
    id: "p2",
    name: "Noir Obsidian",
    brand: "Maison V",
    price: 1850,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1591348278900-019a8a2a8b1d?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1591348278900-019a8a2a8b1d?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1589363460779-cd717d2ed8fa?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Hand-crafted from full-grain Italian leather with brass hardware. The Noir Obsidian is a statement in understated luxury, featuring a spacious interior with suede lining and signature embossed logo.",
    rating: 4.8,
    reviewCount: 94,
    stock: 15,
    tags: ["Italian Leather", "Handcrafted"],
    featured: true,
  },
  {
    id: "p3",
    name: "Ambre Soir",
    brand: "Lumière",
    price: 320,
    originalPrice: 420,
    category: "Perfumes",
    image: "https://images.unsplash.com/photo-1592842312573-dca0b185d2e0?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1592842312573-dca0b185d2e0?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1590156221350-bbf9f89cd368?w=800&h=800&fit=crop&auto=format",
    ],
    description: "An evening fragrance of warm amber, oud, and dark rose. Ambre Soir opens with bergamot and saffron, evolving into a rich heart of Bulgarian rose and oud, settling into a base of amber, musk, and vanilla.",
    rating: 4.7,
    reviewCount: 216,
    stock: 30,
    tags: ["Amber", "Oud", "Floral"],
    featured: true,
  },
  {
    id: "p4",
    name: "Velour High-Top",
    brand: "Atelier K",
    price: 495,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1575176648002-f2021e56b375?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1575176648002-f2021e56b375?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1543652711-77eeb35ae548?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Premium Italian suede upper with gold-plated eyelets. Hand-stitched construction on a Vibram outsole. Limited to 200 pairs per colorway.",
    rating: 4.6,
    reviewCount: 57,
    stock: 12,
    tags: ["Suede", "Limited", "Handmade"],
  },
  {
    id: "p5",
    name: "Obsidian Eye Palette",
    brand: "Noirette",
    price: 148,
    category: "Cosmetics",
    image: "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=800&h=800&fit=crop&auto=format",
    ],
    description: "12 highly-pigmented eyeshadows in smoky neutrals and deep jewel tones. Formulated with pure mica and bakuchiol for all-day wear. Cruelty-free and vegan.",
    rating: 4.8,
    reviewCount: 341,
    stock: 50,
    tags: ["Vegan", "High Pigment"],
  },
  {
    id: "p6",
    name: "Sling Noir",
    brand: "Maison V",
    price: 780,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1589363460779-cd717d2ed8fa?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1589363460779-cd717d2ed8fa?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Minimalist crossbody sling in pebbled calfskin with a magnetic closure and adjustable leather strap. A versatile companion from morning to midnight.",
    rating: 4.5,
    reviewCount: 73,
    stock: 20,
    tags: ["Calfskin", "Crossbody"],
  },
  {
    id: "p7",
    name: "Horizon Diver",
    brand: "Auris",
    price: 3800,
    category: "Watches",
    image: "https://images.unsplash.com/photo-1618215649872-6e3143a716ec?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1618215649872-6e3143a716ec?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Professional dive watch rated to 300m. Ceramic bezel, helium escape valve, and in-house caliber movement with 72-hour power reserve. ISO 6425 certified.",
    rating: 5.0,
    reviewCount: 44,
    stock: 4,
    tags: ["Dive", "Ceramic", "Professional"],
    featured: true,
  },
  {
    id: "p8",
    name: "Vertige Orange",
    brand: "Lumière",
    price: 285,
    category: "Perfumes",
    image: "https://images.unsplash.com/photo-1706954668876-44410ebbbfa8?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1706954668876-44410ebbbfa8?w=800&h=800&fit=crop&auto=format",
    ],
    description: "An audacious citrus chypre. Bitter orange and neroli open to a woody iris heart, anchored by vetiver and labdanum. Unisex and undeniably bold.",
    rating: 4.4,
    reviewCount: 89,
    stock: 25,
    tags: ["Citrus", "Chypre", "Unisex"],
  },
];

// Simulated user database in localStorage
const USERS_KEY = "luxe_users";
const SESSION_KEY = "luxe_session";
const ORDERS_KEY = "luxe_orders";

export function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): User | null {
  try {
    const id = localStorage.getItem(SESSION_KEY);
    if (!id) return null;
    return getUsers().find(u => u.id === id) || null;
  } catch {
    return null;
  }
}

export function setSession(userId: string | null): void {
  if (userId) {
    localStorage.setItem(SESSION_KEY, userId);
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function registerUser(name: string, email: string, password: string): { user: User } | { error: string } {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { error: "An account with this email already exists." };
  }
  const user: User = {
    id: `u_${Date.now()}`,
    name,
    email,
    password,
    orders: [],
    createdAt: new Date().toISOString(),
  };
  saveUsers([...users, user]);
  setSession(user.id);
  return { user };
}

export function loginUser(email: string, password: string): { user: User } | { error: string } {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return { error: "Invalid email or password." };
  setSession(user.id);
  return { user };
}

export function getOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function placeOrder(userId: string, items: CartItem[], total: number, address: Address): Order {
  const order: Order = {
    id: `ORD-${Date.now()}`,
    userId,
    items,
    total,
    status: "processing",
    shippingAddress: address,
    createdAt: new Date().toISOString(),
  };
  const orders = getOrders();
  localStorage.setItem(ORDERS_KEY, JSON.stringify([...orders, order]));
  return order;
}
