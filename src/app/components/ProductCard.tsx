import { Star, ShoppingBag, Heart } from "lucide-react";
import { useState } from "react";
import type { Product } from "../store";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetail: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onViewDetail }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div
      onClick={() => onViewDetail(product)}
      className="group relative bg-card border border-border rounded overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)]"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount && (
            <span className="px-2 py-0.5 bg-primary text-primary-foreground" style={{ fontSize: "0.6rem", letterSpacing: "0.1em" }}>
              −{discount}%
            </span>
          )}
          {product.featured && (
            <span className="px-2 py-0.5 bg-foreground/10 backdrop-blur-sm border border-primary/30 text-primary" style={{ fontSize: "0.6rem", letterSpacing: "0.1em" }}>
              FEATURED
            </span>
          )}
          {product.stock <= 5 && (
            <span className="px-2 py-0.5 bg-destructive/80 text-white" style={{ fontSize: "0.6rem", letterSpacing: "0.1em" }}>
              ONLY {product.stock} LEFT
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={e => { e.stopPropagation(); setWishlisted(v => !v); }}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-primary/80 transition-all duration-200 opacity-0 group-hover:opacity-100"
        >
          <Heart size={14} fill={wishlisted ? "currentColor" : "none"} className={wishlisted ? "text-primary" : ""} />
        </button>

        {/* Quick add button */}
        <button
          onClick={handleAddToCart}
          className={`absolute bottom-3 left-3 right-3 py-2 flex items-center justify-center gap-2 transition-all duration-300 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 ${
            added ? "bg-green-600 text-white" : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
          style={{ fontSize: "0.65rem", letterSpacing: "0.15em" }}
        >
          <ShoppingBag size={12} />
          {added ? "ADDED!" : "ADD TO CART"}
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-muted-foreground uppercase tracking-widest mb-1" style={{ fontSize: "0.6rem" }}>{product.brand}</p>
        <h3 className="text-foreground mb-2 truncate" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem" }}>
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map(i => (
              <Star
                key={i}
                size={10}
                className={i <= Math.round(product.rating) ? "text-primary fill-primary" : "text-muted-foreground"}
              />
            ))}
          </div>
          <span className="text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem" }}>
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.05rem", fontWeight: 500 }}>
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-muted-foreground line-through" style={{ fontSize: "0.75rem" }}>
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
