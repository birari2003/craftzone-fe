import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ProductCard3D } from "./ProductCard3D";
import { ALL_PRODUCTS, CATEGORIES } from "../data/products";

interface Props {
  onCustomize: (id: string) => void;
}

export function Shop({ onCustomize }: Props) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS;
    if (activeCategory !== "All") list = list.filter((p) => p.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }
    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => parseInt(a.price.replace(/\D/g, "")) - parseInt(b.price.replace(/\D/g, "")));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => parseInt(b.price.replace(/\D/g, "")) - parseInt(a.price.replace(/\D/g, "")));
    }
    return list;
  }, [activeCategory, search, sortBy]);

  return (
    <div className="min-h-screen bg-[#fdf8f4] pt-16">
      {/* Shop hero banner */}
      <div className="relative bg-[#3b2a2a] py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#c47e8c] blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#9b72bc] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-[#c47e8c] text-sm tracking-widest uppercase mb-2"
              >
                ✦ Handmade with love
              </p>
              <h1
                style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}
                className="text-4xl md:text-5xl text-white"
              >
                Shop All Products
              </h1>
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-[#9a7e7e] mt-2"
              >
                {ALL_PRODUCTS.length} handcrafted products · Fully customizable
              </p>
            </div>

            {/* Spinning product preview */}
            <div className="flex gap-3">
              {["🌸", "🔑", "📱", "🖼️", "💐"].map((emoji, i) => (
                <motion.div
                  key={emoji}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
                  className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl"
                >
                  {emoji}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c9a8b0]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl border border-[rgba(180,140,140,0.15)] text-[#3b2a2a] text-sm placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c9a8b0] hover:text-[#c47e8c]">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-[#9a7e7e]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="bg-white border border-[rgba(180,140,140,0.15)] rounded-2xl px-4 py-3 text-sm text-[#3b2a2a] outline-none focus:border-[#c47e8c]"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#c47e8c] text-white shadow-lg shadow-[#c47e8c]/20"
                  : "bg-white text-[#9a7e7e] border border-[rgba(180,140,140,0.2)] hover:border-[#c47e8c] hover:text-[#c47e8c]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-[#9a7e7e] text-sm mb-6"
        >
          Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        </p>

        {/* 3D Product grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={activeCategory + search}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <ProductCard3D product={product} onCustomize={onCustomize} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <span className="text-5xl block mb-4">🌸</span>
              <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] text-xl mb-2">
                No products found
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm">
                Try a different search or category
              </p>
              <button
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="mt-4 px-5 py-2.5 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <div className="text-center mt-16 py-12 bg-white rounded-3xl border border-[rgba(180,140,140,0.1)]">
          <span className="text-4xl block mb-4">🎨</span>
          <h3
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[#3b2a2a] text-2xl mb-2"
          >
            Don't see what you want?
          </h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm mb-5 max-w-sm mx-auto">
            Open the live designer and create exactly what you have in mind — every detail customized for you.
          </p>
          <button
            onClick={() => onCustomize("hoodie")}
            className="px-7 py-3.5 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors shadow-lg shadow-[#c47e8c]/20"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Open Live Designer →
          </button>
        </div>
      </div>
    </div>
  );
}
