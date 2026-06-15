import { ShoppingBag, User, Search, Menu, X, Crown } from "lucide-react";
import { useState } from "react";
import type { User as UserType } from "../store";

interface NavbarProps {
  user: UserType | null;
  cartCount: number;
  onCartOpen: () => void;
  onAuthOpen: () => void;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function Navbar({ user, cartCount, onCartOpen, onAuthOpen, onLogout, onNavigate, currentPage, searchQuery, onSearchChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navLinks = ["All", "Watches", "Bags", "Shoes", "Perfumes", "Cosmetics"];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[#0d0d12]/95 backdrop-blur-md">
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground text-center py-2 px-4" style={{ fontSize: "0.7rem", letterSpacing: "0.15em" }}>
        FREE SHIPPING ON ORDERS OVER $500 · USE CODE LUXE20 FOR 20% OFF
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-4">
        {/* Logo */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 shrink-0 group"
        >
          <Crown size={20} className="text-primary" />
          <span className="text-foreground tracking-[0.2em] uppercase" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem" }}>
            VISHAL
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <button
              key={link}
              onClick={() => onNavigate(link === "All" ? "home" : `category:${link}`)}
              className={`px-3 py-1.5 transition-colors duration-200 tracking-widest uppercase ${
                (link === "All" && currentPage === "home") || currentPage === `category:${link}`
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ fontSize: "0.65rem" }}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Search */}
          <div className="relative">
            {searchOpen ? (
              <div className="flex items-center gap-2 bg-secondary border border-border rounded px-3 py-1.5">
                <Search size={14} className="text-muted-foreground" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => onSearchChange(e.target.value)}
                  className="bg-transparent text-foreground outline-none w-40 placeholder:text-muted-foreground"
                  style={{ fontSize: "0.8rem" }}
                  onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                />
                {searchQuery && (
                  <button onClick={() => { onSearchChange(""); setSearchOpen(false); }}>
                    <X size={12} className="text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Search size={18} />
              </button>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => user ? setUserMenuOpen(v => !v) : onAuthOpen()}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <User size={18} />
            </button>
            {userMenuOpen && user && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded shadow-xl z-50">
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-foreground" style={{ fontSize: "0.8rem" }}>{user.name}</p>
                  <p className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>{user.email}</p>
                </div>
                <button
                  onClick={() => { onNavigate("orders"); setUserMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  style={{ fontSize: "0.78rem" }}
                >
                  My Orders
                </button>
                <button
                  onClick={() => { onLogout(); setUserMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-destructive hover:bg-secondary transition-colors"
                  style={{ fontSize: "0.78rem" }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Cart */}
          <button
            onClick={onCartOpen}
            className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center" style={{ fontSize: "0.6rem" }}>
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </button>

          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card">
          {navLinks.map(link => (
            <button
              key={link}
              onClick={() => { onNavigate(link === "All" ? "home" : `category:${link}`); setMobileOpen(false); }}
              className="block w-full text-left px-6 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary tracking-widest uppercase transition-colors"
              style={{ fontSize: "0.7rem" }}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
