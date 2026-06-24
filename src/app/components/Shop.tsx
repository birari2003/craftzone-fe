import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X, ChevronDown, Check } from "lucide-react";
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
  
  // New Filter States
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS;
    
    // Category
    if (activeCategory !== "All") list = list.filter((p) => p.category === activeCategory);
    
    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }
    
    // Price Range Filter
    list = list.filter((p) => {
      const price = parseInt(p.price.replace(/\D/g, ""));
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Sorting
    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => parseInt(a.price.replace(/\D/g, "")) - parseInt(b.price.replace(/\D/g, "")));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => parseInt(b.price.replace(/\D/g, "")) - parseInt(a.price.replace(/\D/g, "")));
    }
    return list;
  }, [activeCategory, search, sortBy, priceRange]);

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
              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c47e8c] text-sm tracking-widest uppercase mb-2 font-bold">
                ✦ Handmade with love
              </p>
              <h1 style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }} className="text-4xl md:text-5xl text-white mb-2">
                The Collection
              </h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e]">
                {ALL_PRODUCTS.length} curated handcrafted pieces · Fully customizable
              </p>
            </div>
            
            {/* Search Top Bar */}
            <div className="relative w-full md:w-80">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c9a8b0]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search collection..."
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="w-full pl-12 pr-4 py-3.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white text-sm placeholder:text-[#c9a8b0] outline-none focus:bg-white/20 transition-all"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c9a8b0] hover:text-white">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-10">
        
        {/* Left Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-10">
          
          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-5 flex items-center justify-between">
              Categories <ChevronDown size={16} className="text-[#9a7e7e]" />
            </h3>
            <div className="space-y-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`block w-full text-left text-sm transition-colors ${activeCategory === cat ? "text-[#c47e8c] font-bold" : "text-[#9a7e7e] hover:text-[#3b2a2a]"}`}
                >
                  {cat} {activeCategory === cat && <span className="float-right">●</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full h-px bg-[rgba(180,140,140,0.15)]"></div>

          {/* Price Range */}
          <div>
            <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-5 flex items-center justify-between">
              Price Range <ChevronDown size={16} className="text-[#9a7e7e]" />
            </h3>
            <div className="px-2">
              <input 
                type="range" 
                min="0" max="200" 
                value={priceRange[1]} 
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full h-1 bg-[rgba(180,140,140,0.2)] rounded-lg appearance-none cursor-pointer accent-[#c47e8c]"
              />
              <div className="flex justify-between text-xs text-[#9a7e7e] mt-4 font-medium">
                <span>$0</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-[rgba(180,140,140,0.15)]"></div>

          {/* Availability */}
          <div>
            <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-5 flex items-center justify-between">
              Availability <ChevronDown size={16} className="text-[#9a7e7e]" />
            </h3>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${inStockOnly ? "bg-[#c47e8c] border-[#c47e8c]" : "border-[rgba(180,140,140,0.3)] bg-white group-hover:border-[#c47e8c]"}`}>
                {inStockOnly && <Check size={12} className="text-white" />}
              </div>
              <span className="text-sm text-[#9a7e7e] group-hover:text-[#3b2a2a] transition-colors">In Stock Only</span>
            </label>
          </div>

          {/* Clear Filters CTA */}
          <button 
            onClick={() => { setActiveCategory("All"); setSearch(""); setPriceRange([0, 200]); setInStockOnly(false); }}
            className="w-full py-3 bg-white border border-[#c47e8c] text-[#c47e8c] rounded-xl text-sm font-medium hover:bg-[#c47e8c] hover:text-white transition-colors"
          >
            Clear All Filters
          </button>
          
        </div>

        {/* Main Product Grid */}
        <div className="flex-1">
          
          <div className="flex items-center justify-between mb-8">
            <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm font-medium">
              Showing <span className="text-[#3b2a2a] font-bold">{filtered.length}</span> results
            </p>
            
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#9a7e7e] hidden sm:block">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-[rgba(180,140,140,0.15)] rounded-full pl-5 pr-10 py-2.5 text-sm font-medium text-[#3b2a2a] outline-none focus:border-[#c47e8c] shadow-sm cursor-pointer"
                >
                  <option value="default">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9a7e7e] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* 3D Product grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeCategory + search + priceRange[1] + sortBy}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <ProductCard3D product={product} onCustomize={onCustomize} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-32 bg-white rounded-3xl border border-[rgba(180,140,140,0.15)]"
              >
                <span className="text-6xl block mb-6">🌸</span>
                <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] text-2xl mb-3">
                  No products found
                </p>
                <p className="text-[#9a7e7e] text-sm mb-8 max-w-sm mx-auto">
                  We couldn't find anything matching your current filters. Try adjusting them or start a custom design.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => { setSearch(""); setActiveCategory("All"); setPriceRange([0, 200]); }}
                    className="px-6 py-3 bg-[#fdf8f4] text-[#c47e8c] border border-[#c47e8c] rounded-full text-sm hover:bg-[#f6ede6] transition-colors font-medium"
                  >
                    Reset Filters
                  </button>
                  <button
                    onClick={() => onCustomize("hoodie")}
                    className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors font-medium shadow-lg shadow-[#c47e8c]/20"
                  >
                    Custom Design
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Custom CTA */}
          <div className="mt-20 p-10 bg-gradient-to-br from-[#3b2a2a] to-[#2a1e1e] rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-[#3b2a2a]/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#c47e8c] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
            
            <div className="relative z-10 text-left">
              <span className="inline-block px-3 py-1 bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">Bespoke Service</span>
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-3xl md:text-4xl mb-4">
                Bring your vision to life.
              </h3>
              <p className="text-[#9a7e7e] text-sm max-w-md leading-relaxed">
                Can't find exactly what you're looking for? Open our interactive 3D studio and design your own masterpiece from scratch.
              </p>
            </div>
            
            <div className="relative z-10 shrink-0 w-full md:w-auto">
              <button
                onClick={() => onCustomize("hoodie")}
                className="w-full md:w-auto px-8 py-4 bg-white text-[#3b2a2a] rounded-full font-bold hover:bg-[#fdf8f4] transition-colors shadow-xl"
              >
                Open Studio →
              </button>
            </div>
          </div>
          
          {/* Added length: Featured Collections */}
          <div className="mt-24 pt-16 border-t border-[rgba(180,140,140,0.15)]">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a] mb-8">
              Curated Collections
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Bridal Suite", desc: "Preserve your wedding memories", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80" },
                { title: "Spring Blossom", desc: "Fresh seasonal florals", img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80" },
                { title: "Minimalist Art", desc: "Clean, clear resin masterpieces", img: "https://images.unsplash.com/photo-1601593346740-925612772716?w=600&q=80" }
              ].map((col, idx) => (
                <div key={idx} className="relative rounded-3xl overflow-hidden group h-64 cursor-pointer">
                  <img src={col.img} alt={col.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 text-left">
                    <h3 className="text-white text-xl font-bold mb-1">{col.title}</h3>
                    <p className="text-white/80 text-sm">{col.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Added length: Newsletter */}
          <div className="mt-24 mb-16 bg-[#fdf8f4] border border-[#c47e8c]/30 rounded-3xl p-12 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <span className="text-2xl">💌</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a] mb-4">
              Join the Collector's Club
            </h2>
            <p className="text-[#9a7e7e] mb-8 max-w-md mx-auto">Subscribe to get early access to limited edition drops, secret sales, and 10% off your first custom piece.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="Your email address" className="flex-1 px-5 py-3 rounded-full border border-[rgba(180,140,140,0.3)] outline-none focus:border-[#c47e8c] bg-white" />
              <button className="px-8 py-3 bg-[#c47e8c] text-white rounded-full font-medium hover:bg-[#b06a7a] transition-colors">Subscribe</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
