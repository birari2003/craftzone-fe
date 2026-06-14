import { motion } from "motion/react";
import { ProductCard3D } from "./ProductCard3D";
import { ALL_PRODUCTS } from "../data/products";

interface Props {
  onCustomize: (id: string) => void;
  onViewAll: () => void;
}

export function Products({ onCustomize, onViewAll }: Props) {
  const featured = ALL_PRODUCTS.slice(0, 3);

  return (
    <section id="products" className="py-24 bg-[#fff9f6]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase"
            >
              <span className="w-8 h-px bg-[#c47e8c]" />
              Featured Products
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
              className="text-4xl md:text-5xl text-[#3b2a2a] mt-4"
            >
              Trending handmade
              <br />
              <em className="text-[#c47e8c] not-italic">right now 🔥</em>
            </h2>
          </div>
          <button
            onClick={onViewAll}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="flex-shrink-0 px-6 py-3 border border-[#c47e8c] text-[#c47e8c] rounded-full text-sm hover:bg-[#c47e8c] hover:text-white transition-all duration-200"
          >
            View All Products →
          </button>
        </div>

        {/* 3D product cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <ProductCard3D product={product} onCustomize={onCustomize} />
            </motion.div>
          ))}
        </div>

        {/* Category quick-links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { emoji: "🔑", label: "Resin Keychains", category: "Resin Art" },
            { emoji: "📱", label: "Phone Cases", category: "Phone Cases" },
            { emoji: "🖼️", label: "Resin Frames", category: "Frames" },
            { emoji: "💐", label: "Bouquets", category: "Bouquets" },
          ].map((c) => (
            <motion.button
              key={c.label}
              onClick={onViewAll}
              whileHover={{ y: -4 }}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="bg-white rounded-2xl py-5 flex flex-col items-center gap-2 border border-[rgba(180,140,140,0.1)] hover:border-[#c47e8c] hover:shadow-lg hover:shadow-[#c47e8c]/10 transition-all duration-300"
            >
              <span className="text-3xl">{c.emoji}</span>
              <span className="text-[#9a7e7e] text-sm">{c.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
