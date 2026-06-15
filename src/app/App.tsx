import { useState, useEffect, useCallback } from "react";
import { Toaster, toast } from "sonner";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProductGrid } from "./components/ProductGrid";
import { ProductDetail } from "./components/ProductDetail";
import { CartSidebar } from "./components/CartSidebar";
import { AuthModal } from "./components/AuthModal";
import { Checkout, OrderConfirmation } from "./components/Checkout";
import { OrdersPage } from "./components/OrdersPage";
import { PRODUCTS, getCurrentUser, setSession } from "./store";
import type { Product, CartItem, User, Order } from "./store";
import { Crown, Instagram, Twitter, Mail } from "lucide-react";

type Page =
  | "home"
  | `category:${string}`
  | "product"
  | "checkout"
  | "order-confirmed"
  | "orders";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`, { duration: 2000 });
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(i => i.product.id !== productId));
    } else {
      setCart(prev => prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i));
    }
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  }, []);

  const handleNavigate = (target: string) => {
    if (target === "home" || target.startsWith("category:") || target === "orders") {
      setPage(target as Page);
      setSelectedProduct(null);
      setSearchQuery("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckout = () => {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    setCartOpen(false);
    setPage("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOrderPlaced = (order: Order) => {
    setConfirmedOrder(order);
    setCart([]);
    setPage("order-confirmed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    setSession(null);
    setUser(null);
    toast("Signed out successfully");
  };

  const handleAuthSuccess = (u: User) => {
    setUser(u);
    toast.success(`Welcome, ${u.name}!`);
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const currentCategory = page.startsWith("category:") ? page.replace("category:", "") : undefined;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "var(--card)",
            border: "1px solid var(--border)",
            color: "var(--foreground)",
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.82rem",
          },
        }}
      />

      <Navbar
        user={user}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onAuthOpen={() => setAuthOpen(true)}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        currentPage={page}
        searchQuery={searchQuery}
        onSearchChange={q => {
          setSearchQuery(q);
          if (q && page !== "home" && !page.startsWith("category:")) setPage("home");
        }}
      />

      <main className="flex-1">
        {page === "home" && (
          <>
            <HeroSection
              featuredProduct={PRODUCTS.find(p => p.featured) || PRODUCTS[0]}
              onViewProduct={handleViewProduct}
              onShopAll={() => setPage("home")}
            />

            {/* Category pills */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
              <div className="flex flex-wrap gap-3 mb-2">
                {["Watches", "Bags", "Perfumes", "Shoes", "Cosmetics"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleNavigate(`category:${cat}`)}
                    className="px-5 py-2 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all uppercase tracking-widest"
                    style={{ fontSize: "0.62rem" }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
              <h2 className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem" }}>
                The Collection
              </h2>
              <p className="text-muted-foreground mb-8" style={{ fontSize: "0.82rem" }}>
                Every piece is chosen for its craft, its story, and its lasting worth.
              </p>
              <ProductGrid
                products={PRODUCTS}
                searchQuery={searchQuery}
                onAddToCart={addToCart}
                onViewDetail={handleViewProduct}
              />
            </section>
          </>
        )}

        {page.startsWith("category:") && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px w-6 bg-primary" />
              <p className="text-primary uppercase tracking-[0.2em]" style={{ fontSize: "0.6rem" }}>Collection</p>
            </div>
            <h2 className="text-foreground mb-8" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem" }}>
              {currentCategory}
            </h2>
            <ProductGrid
              products={PRODUCTS}
              category={currentCategory}
              onAddToCart={addToCart}
              onViewDetail={handleViewProduct}
            />
          </section>
        )}

        {page === "product" && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onAddToCart={addToCart}
            onBack={() => {
              setPage("home");
              setSelectedProduct(null);
            }}
          />
        )}

        {page === "checkout" && (
          <Checkout
            items={cart}
            user={user}
            onBack={() => { setPage("home"); setCartOpen(true); }}
            onOrderPlaced={handleOrderPlaced}
            onAuthOpen={() => setAuthOpen(true)}
          />
        )}

        {page === "order-confirmed" && confirmedOrder && (
          <OrderConfirmation
            order={confirmedOrder}
            onContinueShopping={() => { setPage("home"); setConfirmedOrder(null); }}
          />
        )}

        {page === "orders" && user && (
          <OrdersPage user={user} onBack={() => setPage("home")} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid sm:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-primary font-bold text-xl">V</span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "var(--foreground)" }}>VISHAL</span>
              </div>
              <p className="text-muted-foreground leading-relaxed" style={{ fontSize: "0.78rem", maxWidth: "26ch" }}>
                A curated collection of the world's finest luxury goods, delivered with intention.
              </p>
            </div>

            <div>
              <p className="text-muted-foreground uppercase tracking-widest mb-4" style={{ fontSize: "0.6rem" }}>Navigate</p>
              <div className="space-y-2">
                {[["Shop All", "home"], ["Watches", "category:Watches"], ["Bags", "category:Bags"], ["Perfumes", "category:Perfumes"]].map(([label, target]) => (
                  <button key={label} onClick={() => handleNavigate(target)} className="block text-muted-foreground hover:text-primary transition-colors" style={{ fontSize: "0.8rem" }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-muted-foreground uppercase tracking-widest mb-4" style={{ fontSize: "0.6rem" }}>Contact</p>
              <div className="space-y-2">
                <p className="text-muted-foreground" style={{ fontSize: "0.8rem" }}>vishalsapate50@gmail.com</p>
                <p className="text-muted-foreground" style={{ fontSize: "0.8rem" }}>+918830271210</p>
                <p className="text-muted-foreground" style={{ fontSize: "0.8rem" }}>Mon–Sat, 9am–6pm EST</p>
              </div>
              <div className="flex gap-3 mt-4">
                {[Instagram, Twitter, Mail].map((Icon, i) => (
                  <button key={i} className="text-muted-foreground hover:text-primary transition-colors">
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem" }}>
              © 2025 VISHAL. All rights reserved.
            </p>
            <div className="flex gap-4">
              {["Privacy Policy", "Terms of Service", "Returns"].map(label => (
                <button key={label} className="text-muted-foreground hover:text-foreground transition-colors" style={{ fontSize: "0.65rem" }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CartSidebar
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
