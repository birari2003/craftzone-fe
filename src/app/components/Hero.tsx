import { motion } from "motion/react";
import { ArrowDown, Flower2, KeyRound, Smartphone, Frame, Gift, ShieldCheck, IndianRupee, Truck, TrendingUp } from "lucide-react";

const trending = [
  { Icon: Flower2, label: "Floral Hoodies" },
  { Icon: KeyRound, label: "Resin Keychains" },
  { Icon: Smartphone, label: "Phone Cases" },
  { Icon: Frame, label: "Resin Frames" },
  { Icon: Gift, label: "Bouquets" },
];

const trustBadges = [
  { Icon: ShieldCheck, label: "Verified Artisans" },
  { Icon: IndianRupee, label: "Transparent Pricing" },
  { Icon: Truck, label: "Pan-India Delivery" },
];

interface Props { onShop: () => void }

export function Hero({ onShop }: Props) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#fdf8f4] pt-16">
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-[#f9dde5] opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#e8d5f0] opacity-30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center py-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex flex-col gap-6">
          <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase">
            <span className="w-8 h-px bg-[#c47e8c]" />
            Trending Handmade Gifts
            <TrendingUp size={14} strokeWidth={2} />
          </span>

          <h1 style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.15 }} className="text-5xl md:text-6xl text-[#3b2a2a]">
            Made by Hand.
            <br />
            <em className="text-[#c47e8c] not-italic">Chosen with Love.</em>
            <br />
            Gifted with Joy.
          </h1>

          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-lg leading-relaxed max-w-md">
            Pipe cleaner floral hoodies, resin keychains, phone cases, pressed flower frames — every piece handcrafted by independent Indian artisans and shipped straight to you.
          </p>

          {/* Trending product pills */}
          <div className="flex flex-wrap gap-2">
            {trending.map((p) => (
              <span key={p.label} style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[rgba(180,140,140,0.2)] rounded-full text-xs text-[#9a7e7e]">
                <p.Icon size={13} className="text-[#c47e8c]" strokeWidth={2} />
                {p.label}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-2">
            <button onClick={onShop} style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="px-7 py-3.5 border border-[#d9bfc7] text-[#9a7e7e] rounded-full text-sm hover:border-[#c47e8c] hover:text-[#c47e8c] transition-all duration-200">
              Browse Shop
            </button>
          </div>

          <div className="flex flex-wrap gap-6 mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-sm text-[#9a7e7e]">
                <b.Icon size={16} className="text-[#c47e8c]" strokeWidth={1.75} />
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right image cluster */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative h-[560px] hidden md:block">
          <div className="absolute top-0 right-0 w-72 h-80 rounded-3xl overflow-hidden shadow-2xl shadow-[#c47e8c]/10">
            <img src="https://images.unsplash.com/photo-1629386255808-c3ceb405173c?w=600&h=800&fit=crop&auto=format" alt="Floral bouquet" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-8 left-0 w-52 h-60 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
            <img src="https://images.unsplash.com/photo-1725826474457-d4dc3d6d8abf?w=400&h=500&fit=crop&auto=format" alt="Resin keychain" className="w-full h-full object-cover" />
          </div>

          {/* Floating price badge */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute top-44 left-10 bg-white rounded-2xl px-5 py-4 shadow-xl border border-[rgba(180,140,140,0.12)]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <p className="flex items-center gap-1.5 text-xs text-[#9a7e7e] mb-1">
              <Flower2 size={13} className="text-[#c47e8c]" /> Floral Hoodie — Bestseller
            </p>
            <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a]">₹1,449</p>
            <p className="text-[10px] text-[#c47e8c] mt-0.5">Handcrafted in India</p>
          </motion.div>

          {/* Trending tag */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute bottom-28 right-2 bg-[#f9dde5] rounded-2xl px-4 py-3 shadow-lg"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <p className="flex items-center gap-1.5 text-xs text-[#c47e8c]">
              <TrendingUp size={13} /> Trending this week
            </p>
            <p className="flex items-center gap-1.5 text-xs text-[#c47e8c] mt-0.5">
              <KeyRound size={13} /> Resin Keychains
            </p>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#c9a8b0]">
        <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><ArrowDown size={16} /></motion.div>
      </div>
    </section>
  );
}
