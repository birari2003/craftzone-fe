import { motion } from "motion/react";
import { Search, Store, Heart, ShieldCheck, Sparkles, Truck } from "lucide-react";

const steps = [
  { num: "01", Icon: Search, title: "Discover Handmade Finds", desc: "Browse floral bouquets, resin art, hoodies, phone cases, and more — every piece made by a real artisan." },
  { num: "02", Icon: Store, title: "Meet the Maker", desc: "Each listing is sold directly by an independent Craftzone seller. See their story before you shop." },
  { num: "03", Icon: Heart, title: "Add Your Favorites", desc: "Save pieces to your wishlist or drop them straight into your cart, no waiting required." },
  { num: "04", Icon: ShieldCheck, title: "Secure Checkout", desc: "Pay safely via Razorpay with full price transparency and zero hidden fees." },
  { num: "05", Icon: Sparkles, title: "Handcrafted With Care", desc: "Your order goes straight to the artisan's workbench, made fresh just for you." },
  { num: "06", Icon: Truck, title: "Delivered to Your Door", desc: "Track your order as it travels from handmade to hand-delivered, pan-India." },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 bg-[#fff9f6]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase"
          >
            <span className="w-8 h-px bg-[#c47e8c]" />
            The Craftzone Journey
            <span className="w-8 h-px bg-[#c47e8c]" />
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
            className="text-4xl md:text-5xl text-[#3b2a2a] mt-4"
          >
            From maker to your doorstep
            <br />
            <em className="text-[#c47e8c] not-italic">in six simple steps</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)] relative"
            >
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="absolute top-5 right-5 text-4xl text-[#f0e0e5] select-none"
              >
                {step.num}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-[#f9dde5] flex items-center justify-center mb-4">
                <step.Icon size={22} className="text-[#c47e8c]" strokeWidth={1.75} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-2">
                {step.title}
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
