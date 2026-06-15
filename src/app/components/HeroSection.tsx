import { ArrowRight, Sparkles } from "lucide-react";
import type { Product } from "../store";

interface HeroSectionProps {
  featuredProduct: Product;
  onViewProduct: (product: Product) => void;
  onShopAll: () => void;
}

export function HeroSection({ featuredProduct, onViewProduct, onShopAll }: HeroSectionProps) {
  return (
    <section className="relative min-h-[75vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1682364853446-db043f643207?w=1400&h=800&fit=crop&auto=format"
          alt="Luxury lifestyle"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d12] via-[#0d0d12]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent" />
      </div>

      {/* Gold line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full py-20">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase" style={{ fontSize: "0.62rem" }}>WELCOME TO VISHAL STORE</span>
          </div>

          <h1 className="text-foreground mb-6 leading-none" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
            Where Craft <br />
            <em>Meets</em> Desire
          </h1>

          <p className="text-muted-foreground mb-10 leading-relaxed" style={{ fontSize: "1rem", maxWidth: "38ch" }}>
            Curated luxury goods for those who understand that quality is never an accident — it's the result of intent.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={onShopAll}
              className="flex items-center gap-2.5 px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all group"
              style={{ fontSize: "0.7rem", letterSpacing: "0.15em" }}
            >
              SHOP COLLECTION
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onViewProduct(featuredProduct)}
              className="flex items-center gap-2.5 px-6 py-3 border border-primary/40 text-foreground hover:border-primary transition-all"
              style={{ fontSize: "0.7rem", letterSpacing: "0.15em" }}
            >
              <Sparkles size={14} className="text-primary" />
              FEATURED PIECE
            </button>
          </div>
        </div>

        {/* Featured product card — floating right */}
        <div
          className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-72 cursor-pointer group"
          onClick={() => onViewProduct(featuredProduct)}
        >
          <div className="relative overflow-hidden rounded border border-primary/20 bg-card/80 backdrop-blur-md shadow-2xl hover:border-primary/50 transition-all duration-300">
            <div className="aspect-square overflow-hidden">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <p className="text-primary uppercase tracking-widest mb-1" style={{ fontSize: "0.6rem" }}>{featuredProduct.brand}</p>
              <p className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem" }}>{featuredProduct.name}</p>
              <div className="flex items-center justify-between">
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "1rem", color: "var(--foreground)" }}>
                  ${featuredProduct.price.toLocaleString()}
                </span>
                <span className="text-primary text-sm group-hover:gap-2 flex items-center gap-1 transition-all" style={{ fontSize: "0.68rem" }}>
                  VIEW <ArrowRight size={10} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
