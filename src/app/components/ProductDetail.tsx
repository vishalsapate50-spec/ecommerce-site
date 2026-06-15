import { Star, ShoppingBag, ArrowLeft, Shield, Truck, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Product } from "../store";

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

const REVIEWS = [
  { author: "Elara V.", rating: 5, date: "May 2025", body: "Absolutely exquisite. The craftsmanship far exceeded my expectations — every detail speaks to its quality." },
  { author: "Marcus T.", rating: 5, date: "April 2025", body: "Worth every penny. I've received more compliments on this than anything else I own." },
  { author: "Sofia R.", rating: 4, date: "March 2025", body: "Beautiful piece. Shipping was fast and packaging was gorgeous. Highly recommend." },
];

export function ProductDetail({ product, onAddToCart, onBack }: ProductDetailProps) {
  const [currentImg, setCurrentImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
        style={{ fontSize: "0.75rem", letterSpacing: "0.1em" }}
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        BACK TO COLLECTION
      </button>

      <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden bg-secondary rounded">
            <img
              src={product.images[currentImg]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImg(i => (i - 1 + product.images.length) % product.images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/50 backdrop-blur-sm text-white hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-full"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setCurrentImg(i => (i + 1) % product.images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/50 backdrop-blur-sm text-white hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-full"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
            {discount && (
              <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground" style={{ fontSize: "0.7rem", letterSpacing: "0.12em" }}>
                −{discount}% OFF
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImg(i)}
                  className={`w-20 h-20 overflow-hidden rounded border-2 transition-all duration-200 ${
                    i === currentImg ? "border-primary" : "border-border hover:border-primary/40"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          {/* Brand & Category */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-primary uppercase tracking-[0.2em]" style={{ fontSize: "0.65rem" }}>{product.brand}</span>
            <span className="text-muted-foreground uppercase tracking-widest border border-border px-2 py-0.5" style={{ fontSize: "0.58rem" }}>{product.category}</span>
          </div>

          {/* Name */}
          <h1 className="text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", lineHeight: 1.2 }}>
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={14} className={i <= Math.round(product.rating) ? "text-primary fill-primary" : "text-muted-foreground"} />
              ))}
            </div>
            <span className="text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem" }}>
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.8rem", fontWeight: 500, color: "var(--foreground)" }}>
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through" style={{ fontSize: "1rem" }}>
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-muted-foreground mb-8 leading-relaxed" style={{ fontSize: "0.88rem" }}>
            {product.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {product.tags.map(tag => (
              <span key={tag} className="px-3 py-1 border border-border text-muted-foreground" style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? "bg-green-500" : product.stock > 0 ? "bg-primary" : "bg-destructive"}`} />
            <span className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>
              {product.stock > 10 ? "In Stock" : product.stock > 0 ? `Only ${product.stock} left` : "Out of Stock"}
            </span>
          </div>

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-border">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                −
              </button>
              <span className="w-12 text-center text-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.85rem" }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 h-10 flex items-center justify-center gap-2.5 transition-all duration-300 font-medium ${
                added
                  ? "bg-green-600 text-white"
                  : "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]"
              } disabled:opacity-40 disabled:cursor-not-allowed`}
              style={{ fontSize: "0.72rem", letterSpacing: "0.15em" }}
            >
              <ShoppingBag size={14} />
              {added ? "ADDED TO CART" : "ADD TO CART"}
            </button>
          </div>

          {/* Trust badges */}
          <div className="border-t border-border pt-6 grid grid-cols-3 gap-4">
            {[
              { icon: Truck, label: "Free Shipping", sub: "On orders $500+" },
              { icon: Shield, label: "Authenticity", sub: "100% Guaranteed" },
              { icon: RefreshCw, label: "Returns", sub: "30-day policy" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="text-center">
                <Icon size={18} className="text-primary mx-auto mb-1.5" />
                <p className="text-foreground" style={{ fontSize: "0.68rem", letterSpacing: "0.05em" }}>{label}</p>
                <p className="text-muted-foreground" style={{ fontSize: "0.6rem" }}>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-16 border-t border-border pt-12">
        <h2 className="mb-8" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "var(--foreground)" }}>
          Customer Reviews
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <div key={i} className="bg-card border border-border rounded p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={11} className={s <= r.rating ? "text-primary fill-primary" : "text-muted-foreground"} />
                  ))}
                </div>
                <span className="text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem" }}>{r.date}</span>
              </div>
              <p className="text-foreground mb-2" style={{ fontSize: "0.82rem", lineHeight: 1.6 }}>{r.body}</p>
              <p className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>— {r.author}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
