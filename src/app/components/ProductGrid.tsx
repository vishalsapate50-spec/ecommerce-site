import { SlidersHorizontal, Grid3X3, Grid2X2 } from "lucide-react";
import { useState, useMemo } from "react";
import { ProductCard } from "./ProductCard";
import type { Product, Category } from "../store";

interface ProductGridProps {
  products: Product[];
  category?: string;
  searchQuery?: string;
  onAddToCart: (product: Product) => void;
  onViewDetail: (product: Product) => void;
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

export function ProductGrid({ products, category, searchQuery, onAddToCart, onViewDetail }: ProductGridProps) {
  const [sort, setSort] = useState<SortOption>("featured");
  const [dense, setDense] = useState(false);
  const [priceMax, setPriceMax] = useState(5000);

  const filtered = useMemo(() => {
    let list = [...products];

    if (category && category !== "All") {
      list = list.filter(p => p.category === category as Category);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    list = list.filter(p => p.price <= priceMax);

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "featured": list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }

    return list;
  }, [products, category, searchQuery, sort, priceMax]);

  return (
    <div>
      {/* Filters bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 py-4 border-b border-border">
        <p className="text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem" }}>
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
          {category && category !== "All" ? ` in ${category}` : ""}
          {searchQuery ? ` for "${searchQuery}"` : ""}
        </p>

        <div className="flex items-center gap-4 flex-wrap">
          {/* Price filter */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>Max:</span>
            <span className="text-primary" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>
              ${priceMax.toLocaleString()}
            </span>
            <input
              type="range"
              min={100}
              max={5000}
              step={100}
              value={priceMax}
              onChange={e => setPriceMax(Number(e.target.value))}
              className="w-24 accent-primary"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value as SortOption)}
            className="bg-secondary border border-border text-foreground px-3 py-1.5 rounded outline-none cursor-pointer hover:border-primary/50 transition-colors"
            style={{ fontSize: "0.72rem" }}
          >
            <option value="featured">Featured</option>
            <option value="rating">Top Rated</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>

          {/* Grid toggle */}
          <div className="flex gap-1">
            <button
              onClick={() => setDense(false)}
              className={`p-1.5 rounded transition-colors ${!dense ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Grid2X2 size={16} />
            </button>
            <button
              onClick={() => setDense(true)}
              className={`p-1.5 rounded transition-colors ${dense ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Grid3X3 size={16} />
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-muted-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem" }}>
            No products found
          </p>
          <p className="text-muted-foreground" style={{ fontSize: "0.8rem" }}>
            Try adjusting your filters or search
          </p>
        </div>
      ) : (
        <div className={`grid gap-5 ${dense ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}`}>
          {filtered.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewDetail={onViewDetail}
            />
          ))}
        </div>
      )}
    </div>
  );
}
