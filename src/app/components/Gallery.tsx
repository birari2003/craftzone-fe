import { motion } from "motion/react";
import { Seo } from "./Seo";

export function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80",
    "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&q=80",
    "https://images.unsplash.com/photo-1601593346740-925612772716?w=800&q=80",
    "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80",
    "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=800&q=80",
    "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&q=80",
    "https://images.unsplash.com/photo-1618220179428-22790b46a0eb?w=800&q=80",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80",
  ];

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen bg-[#fdf8f4]">
      <Seo
        title="Gallery | Craftzone"
        description="Browse the Craftzone gallery — custom resin, floral and crochet creations from independent Indian artisans, for inspiration on your next bespoke piece."
        path="/gallery"
      />

      <div className="text-center mb-16">
        <p className="text-[#c47e8c] uppercase tracking-[0.2em] font-bold text-sm mb-4">Our Portfolio</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-[#3b2a2a] mb-6">
          The Gallery
        </h1>
        <p className="text-[#9a7e7e] max-w-2xl mx-auto">
          Explore our collection of custom creations, from preserved wedding bouquets in resin to personalized floral phone cases. Get inspired for your next bespoke piece.
        </p>
      </div>

      {/* Masonry Grid Simulation */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((src, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="break-inside-avoid relative group rounded-3xl overflow-hidden cursor-zoom-in"
          >
            <img 
              src={src} 
              alt={`Gallery piece ${i+1}`} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <button className="px-6 py-2 bg-white/90 backdrop-blur-sm text-[#3b2a2a] rounded-full text-sm font-bold shadow-lg">
                  View Detail
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-20 text-center">
        <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-6">Inspired?</h3>
        <button className="px-10 py-4 bg-[#c47e8c] text-white rounded-full font-bold text-lg hover:bg-[#b06a7a] transition-all shadow-xl hover:-translate-y-1">
          Start Your Custom Design
        </button>
      </div>

    </div>
  );
}
