import { X, ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import type { CartItem } from "../store";

interface CartSidebarProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
}

export function CartSidebar({ open, items, onClose, onUpdateQty, onRemove, onCheckout }: CartSidebarProps) {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 500 ? 0 : 25;
  const total = subtotal + shipping;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-card border-l border-border z-50 flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-primary" />
            <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>
              Shopping Cart
            </h2>
            {items.length > 0 && (
              <span className="ml-1 px-2 py-0.5 bg-primary text-primary-foreground rounded-full" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem" }}>
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-border mb-4" />
              <p className="text-muted-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem" }}>
                Your cart is empty
              </p>
              <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>
                Add some items to get started
              </p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.product.id} className="flex gap-4 group">
                <div className="w-20 h-20 rounded overflow-hidden bg-secondary shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-muted-foreground uppercase tracking-widest truncate" style={{ fontSize: "0.58rem" }}>{item.product.brand}</p>
                  <p className="text-foreground truncate mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem" }}>{item.product.name}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="w-8 text-center text-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                    <span className="text-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.85rem" }}>
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onRemove(item.product.id)}
                  className="text-muted-foreground hover:text-destructive transition-colors self-start mt-1 opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-border px-6 py-5 space-y-3">
            <div className="flex justify-between text-muted-foreground" style={{ fontSize: "0.78rem" }}>
              <span>Subtotal</span>
              <span style={{ fontFamily: "'DM Mono', monospace" }}>${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-muted-foreground" style={{ fontSize: "0.78rem" }}>
              <span>Shipping</span>
              <span style={{ fontFamily: "'DM Mono', monospace" }}>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
            </div>
            {shipping > 0 && (
              <p className="text-muted-foreground" style={{ fontSize: "0.65rem" }}>
                Add ${(500 - subtotal).toLocaleString()} more for free shipping
              </p>
            )}
            <div className="flex justify-between text-foreground pt-2 border-t border-border" style={{ fontSize: "0.9rem" }}>
              <span style={{ fontFamily: "'Playfair Display', serif" }}>Total</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>${total.toLocaleString()}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-3 bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all duration-200 tracking-widest uppercase mt-2"
              style={{ fontSize: "0.68rem" }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
