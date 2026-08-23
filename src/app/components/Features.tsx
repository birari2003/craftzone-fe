import { motion } from "motion/react";
import { Store, PackageSearch, Heart, ShieldCheck, Truck, RotateCcw } from "lucide-react";

const features = [
  {
    icon: <Store size={22} />,
    title: "Verified Artisan Sellers",
    desc: "Every shop is run by an independent maker — vetted and onboarded before they list a single product.",
    color: "#f9dde5", iconColor: "#c47e8c",
  },
  {
    icon: <PackageSearch size={22} />,
    title: "Curated Handmade Catalog",
    desc: "Floral hoodies, resin art, keychains, phone cases, and more — browse by category or search directly.",
    color: "#e8d5f0", iconColor: "#9b72bc",
  },
  {
    icon: <Heart size={22} />,
    title: "Wishlist & Save",
    desc: "Bookmark the pieces you love and come back to them anytime, whenever inspiration strikes.",
    color: "#fce8d5", iconColor: "#d4845e",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Secure Razorpay Checkout",
    desc: "Pay safely with full price transparency — no hidden fees, no surprises at checkout.",
    color: "#d5eae0", iconColor: "#4a9e72",
  },
  {
    icon: <Truck size={22} />,
    title: "Real-Time Order Tracking",
    desc: "Follow your order from the artisan's workbench to your doorstep, every step of the way.",
    color: "#fce8d5", iconColor: "#d4845e",
  },
  {
    icon: <RotateCcw size={22} />,
    title: "Easy 7-Day Returns",
    desc: "Not the perfect fit? Return it within 7 days, hassle-free.",
    color: "#f9dde5", iconColor: "#c47e8c",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-[#fdf8f4]" id="features">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase"
          >
            <span className="w-8 h-px bg-[#c47e8c]" />
            Why Shop Craftzone
            <span className="w-8 h-px bg-[#c47e8c]" />
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
            className="text-4xl md:text-5xl text-[#3b2a2a] mt-4"
          >
            A marketplace built for handmade
            <br />
            <em className="text-[#c47e8c] not-italic">curated with care</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)] hover:shadow-xl hover:shadow-[#c47e8c]/8 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: f.color, color: f.iconColor }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-2">{f.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
