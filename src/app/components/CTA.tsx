import { motion } from "motion/react";
import { Flower2, KeyRound, Smartphone, Frame, Gift } from "lucide-react";

const icons = [Flower2, KeyRound, Smartphone, Frame, Gift];

interface Props { onShop: () => void }

export function CTA({ onShop }: Props) {
  return (
    <section className="py-24 relative overflow-hidden bg-[#3b2a2a]">
      <div className="absolute top-0 -left-20 w-80 h-80 rounded-full bg-[#c47e8c] opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#9b72bc] opacity-10 blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 text-center relative">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="flex justify-center gap-3 mb-6">
            {icons.map((Icon, i) => (
              <span key={i} className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center">
                <Icon size={20} className="text-[#f9dde5]" strokeWidth={1.75} />
              </span>
            ))}
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }} className="text-4xl md:text-5xl text-white mb-5">
            Ready to find something
            <br /><em className="text-[#f9dde5] not-italic">truly one-of-a-kind?</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c9a8b0] text-lg mb-8 max-w-lg mx-auto">
            Floral hoodies, resin keychains, phone cases, pressed flower frames — each piece handcrafted by an independent artisan, made with love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={onShop} style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="px-8 py-4 border border-white/20 text-white/80 rounded-full hover:border-white/40 hover:text-white transition-colors duration-200">
              Browse All Products
            </button>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-xs mt-6">
            Secure checkout via Razorpay · Handmade in India · Pan-India shipping
          </p>
        </motion.div>
      </div>
    </section>
  );
}
