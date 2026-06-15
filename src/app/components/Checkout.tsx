import { ArrowLeft, CreditCard, Lock, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { placeOrder } from "../store";
import type { CartItem, User, Order, Address } from "../store";

interface CheckoutProps {
  items: CartItem[];
  user: User | null;
  onBack: () => void;
  onOrderPlaced: (order: Order) => void;
  onAuthOpen: () => void;
}

export function Checkout({ items, user, onBack, onOrderPlaced, onAuthOpen }: CheckoutProps) {
  const [step, setStep] = useState<"address" | "payment" | "confirm">("address");
  const [address, setAddress] = useState<Address>({
    fullName: user?.name || "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  });
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [processing, setProcessing] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 500 ? 0 : 25;
  const total = subtotal + shipping;

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { onAuthOpen(); return; }
    setProcessing(true);
    await new Promise(r => setTimeout(r, 1800));
    const order = placeOrder(user.id, items, total, address);
    setProcessing(false);
    onOrderPlaced(order);
  };

  const inputClass = "w-full bg-secondary border border-border rounded px-4 py-2.5 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors";
  const labelClass = "block text-muted-foreground mb-1.5 tracking-widest uppercase";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group" style={{ fontSize: "0.75rem", letterSpacing: "0.1em" }}>
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        BACK TO CART
      </button>

      <h1 className="text-foreground mb-8" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem" }}>Checkout</h1>

      {/* Progress */}
      <div className="flex items-center gap-3 mb-10">
        {(["address", "payment"] as const).map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div className={`flex items-center justify-center w-7 h-7 rounded-full border text-xs font-mono transition-all ${
              (s === "address" && (step === "address" || step === "payment")) ||
              (s === "payment" && step === "payment")
                ? "bg-primary border-primary text-primary-foreground"
                : "border-border text-muted-foreground"
            }`}>
              {i + 1}
            </div>
            <span className={`capitalize tracking-wider text-xs ${step === s ? "text-primary" : "text-muted-foreground"}`} style={{ fontSize: "0.65rem", letterSpacing: "0.12em" }}>
              {s === "address" ? "SHIPPING" : "PAYMENT"}
            </span>
            {i < 1 && <div className="w-16 h-px bg-border" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-10">
        {/* Form */}
        <div className="lg:col-span-3">
          {step === "address" && (
            <form onSubmit={handleAddressSubmit} className="space-y-4">
              <h2 className="text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem" }}>Shipping Address</h2>
              <div>
                <label className={labelClass} style={{ fontSize: "0.62rem" }}>Full Name</label>
                <input required className={inputClass} style={{ fontSize: "0.85rem" }} value={address.fullName} onChange={e => setAddress(a => ({ ...a, fullName: e.target.value }))} placeholder="Elara Vance" />
              </div>
              <div>
                <label className={labelClass} style={{ fontSize: "0.62rem" }}>Street Address</label>
                <input required className={inputClass} style={{ fontSize: "0.85rem" }} value={address.street} onChange={e => setAddress(a => ({ ...a, street: e.target.value }))} placeholder="142 Mayfair Lane" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={{ fontSize: "0.62rem" }}>City</label>
                  <input required className={inputClass} style={{ fontSize: "0.85rem" }} value={address.city} onChange={e => setAddress(a => ({ ...a, city: e.target.value }))} placeholder="New York" />
                </div>
                <div>
                  <label className={labelClass} style={{ fontSize: "0.62rem" }}>State</label>
                  <input required className={inputClass} style={{ fontSize: "0.85rem" }} value={address.state} onChange={e => setAddress(a => ({ ...a, state: e.target.value }))} placeholder="NY" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={{ fontSize: "0.62rem" }}>ZIP Code</label>
                  <input required className={inputClass} style={{ fontSize: "0.85rem" }} value={address.zip} onChange={e => setAddress(a => ({ ...a, zip: e.target.value }))} placeholder="10001" />
                </div>
                <div>
                  <label className={labelClass} style={{ fontSize: "0.62rem" }}>Country</label>
                  <input required className={inputClass} style={{ fontSize: "0.85rem" }} value={address.country} onChange={e => setAddress(a => ({ ...a, country: e.target.value }))} placeholder="United States" />
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-all tracking-widest uppercase mt-2" style={{ fontSize: "0.68rem" }}>
                Continue to Payment
              </button>
            </form>
          )}

          {step === "payment" && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <h2 className="text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem" }}>Payment Details</h2>

              <div className="flex items-center gap-2 text-muted-foreground mb-4" style={{ fontSize: "0.72rem" }}>
                <Lock size={12} className="text-primary" />
                <span>Your payment info is secured with 256-bit SSL encryption</span>
              </div>

              <div>
                <label className={labelClass} style={{ fontSize: "0.62rem" }}>Cardholder Name</label>
                <input required className={inputClass} style={{ fontSize: "0.85rem" }} value={card.name} onChange={e => setCard(c => ({ ...c, name: e.target.value }))} placeholder="Elara Vance" />
              </div>
              <div>
                <label className={labelClass} style={{ fontSize: "0.62rem" }}>Card Number</label>
                <input
                  required
                  className={inputClass}
                  style={{ fontSize: "0.85rem", fontFamily: "'DM Mono', monospace" }}
                  value={card.number}
                  onChange={e => {
                    const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                    setCard(c => ({ ...c, number: v.replace(/(.{4})/g, "$1 ").trim() }));
                  }}
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={{ fontSize: "0.62rem" }}>Expiry Date</label>
                  <input
                    required
                    className={inputClass}
                    style={{ fontSize: "0.85rem", fontFamily: "'DM Mono', monospace" }}
                    value={card.expiry}
                    onChange={e => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                      setCard(c => ({ ...c, expiry: v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v }));
                    }}
                    placeholder="MM/YY"
                    maxLength={5}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ fontSize: "0.62rem" }}>CVV</label>
                  <input
                    required
                    className={inputClass}
                    style={{ fontSize: "0.85rem", fontFamily: "'DM Mono', monospace" }}
                    value={card.cvv}
                    onChange={e => setCard(c => ({ ...c, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                    placeholder="•••"
                    maxLength={4}
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setStep("address")} className="flex-1 py-3 border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all tracking-widest uppercase" style={{ fontSize: "0.68rem" }}>
                  Back
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="flex-1 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-all tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-60"
                  style={{ fontSize: "0.68rem" }}
                >
                  <CreditCard size={14} />
                  {processing ? "Processing..." : `Pay $${total.toLocaleString()}`}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded p-6 sticky top-24">
            <h3 className="text-foreground mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem" }}>Order Summary</h3>
            <div className="space-y-4 mb-5">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="w-14 h-14 rounded overflow-hidden bg-secondary shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground truncate" style={{ fontSize: "0.8rem" }}>{item.product.name}</p>
                    <p className="text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>
                      {item.quantity} × ${item.product.price.toLocaleString()}
                    </p>
                  </div>
                  <span className="text-foreground shrink-0" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem" }}>
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-muted-foreground" style={{ fontSize: "0.75rem" }}>
                <span>Subtotal</span>
                <span style={{ fontFamily: "'DM Mono', monospace" }}>${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground" style={{ fontSize: "0.75rem" }}>
                <span>Shipping</span>
                <span style={{ fontFamily: "'DM Mono', monospace" }}>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between text-foreground pt-2 border-t border-border" style={{ fontSize: "1rem" }}>
                <span style={{ fontFamily: "'Playfair Display', serif" }}>Total</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>${total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface OrderConfirmationProps {
  order: Order;
  onContinueShopping: () => void;
}

export function OrderConfirmation({ order, onContinueShopping }: OrderConfirmationProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 size={32} className="text-primary" />
      </div>
      <h1 className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem" }}>
        Order Confirmed
      </h1>
      <p className="text-muted-foreground mb-2" style={{ fontSize: "0.85rem" }}>
        Thank you for your purchase. We'll have it on its way soon.
      </p>
      <p className="text-primary mb-8" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem" }}>
        Order {order.id}
      </p>

      <div className="bg-card border border-border rounded p-6 text-left mb-8">
        <h3 className="text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Items Ordered</h3>
        <div className="space-y-3">
          {order.items.map(item => (
            <div key={item.product.id} className="flex justify-between items-center">
              <div>
                <p className="text-foreground" style={{ fontSize: "0.85rem" }}>{item.product.name}</p>
                <p className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>Qty: {item.quantity}</p>
              </div>
              <span className="text-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.85rem" }}>
                ${(item.product.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-foreground border-t border-border mt-4 pt-4">
          <span style={{ fontFamily: "'Playfair Display', serif" }}>Total Paid</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>${order.total.toLocaleString()}</span>
        </div>
      </div>

      <div className="bg-card border border-border rounded p-4 text-left mb-8">
        <p className="text-muted-foreground mb-1" style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}>SHIPPING TO</p>
        <p className="text-foreground" style={{ fontSize: "0.85rem" }}>
          {order.shippingAddress.fullName} · {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
        </p>
      </div>

      <button
        onClick={onContinueShopping}
        className="px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-all tracking-widest uppercase"
        style={{ fontSize: "0.68rem" }}
      >
        Continue Shopping
      </button>
    </div>
  );
}
