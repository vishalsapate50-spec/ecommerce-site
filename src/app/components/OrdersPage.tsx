import { Package, ArrowLeft, Clock } from "lucide-react";
import { getOrders } from "../store";
import type { User } from "../store";

interface OrdersPageProps {
  user: User;
  onBack: () => void;
}

const STATUS_COLORS: Record<string, string> = {
  pending: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
  processing: "text-blue-400 border-blue-400/30 bg-blue-400/10",
  shipped: "text-purple-400 border-purple-400/30 bg-purple-400/10",
  delivered: "text-green-400 border-green-400/30 bg-green-400/10",
};

export function OrdersPage({ user, onBack }: OrdersPageProps) {
  const orders = getOrders().filter(o => o.userId === user.id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group" style={{ fontSize: "0.75rem", letterSpacing: "0.1em" }}>
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        BACK TO SHOP
      </button>

      <div className="flex items-center gap-3 mb-8">
        <Package size={22} className="text-primary" />
        <h1 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem" }}>My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <Package size={48} className="text-border mx-auto mb-4" />
          <p className="text-muted-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>No orders yet</p>
          <p className="text-muted-foreground mt-1" style={{ fontSize: "0.8rem" }}>Your order history will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-card border border-border rounded overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-border">
                <div>
                  <p className="text-muted-foreground mb-0.5" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.1em" }}>
                    ORDER {order.id}
                  </p>
                  <div className="flex items-center gap-2 text-muted-foreground" style={{ fontSize: "0.72rem" }}>
                    <Clock size={11} />
                    {new Date(order.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-2.5 py-1 border rounded-full capitalize ${STATUS_COLORS[order.status]}`} style={{ fontSize: "0.62rem", letterSpacing: "0.1em" }}>
                    {order.status}
                  </span>
                  <span className="text-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.9rem" }}>
                    ${order.total.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="px-6 py-4 space-y-3">
                {order.items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded overflow-hidden bg-secondary shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-foreground" style={{ fontSize: "0.85rem" }}>{item.product.name}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>Qty: {item.quantity} · ${item.product.price.toLocaleString()} each</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 py-3 border-t border-border bg-secondary/30">
                <p className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>
                  Shipped to: {order.shippingAddress.fullName}, {order.shippingAddress.city}, {order.shippingAddress.state}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
