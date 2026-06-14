import { motion } from "motion/react";
import { Palette, Eye, DollarSign, ShoppingCart, Upload, Move } from "lucide-react";

const features = [
  {
    icon: <Palette size={22} />,
    title: "Canva-Style Editor",
    desc: "Drag, drop, resize, and rotate elements. Add text, upload images, choose colors — all on one live canvas.",
    color: "#f9dde5", iconColor: "#c47e8c",
  },
  {
    icon: <Eye size={22} />,
    title: "Live Preview",
    desc: "Every change you make appears on your product preview instantly. What you see is exactly what you get.",
    color: "#e8d5f0", iconColor: "#9b72bc",
  },
  {
    icon: <DollarSign size={22} />,
    title: "Auto Pricing",
    desc: "Price updates in real-time as you add flowers, choose wrapping, pick materials, or add extras.",
    color: "#fce8d5", iconColor: "#d4845e",
  },
  {
    icon: <Upload size={22} />,
    title: "Image Upload",
    desc: "Upload your own photos, dried flowers, or artwork to embed directly into resin art, phone cases, and more.",
    color: "#d5eae0", iconColor: "#4a9e72",
  },
  {
    icon: <Move size={22} />,
    title: "Drag & Drop Design",
    desc: "Position design elements exactly where you want. Choose fonts, sizes, and placement for every product.",
    color: "#fce8d5", iconColor: "#d4845e",
  },
  {
    icon: <ShoppingCart size={22} />,
    title: "Instant Checkout",
    desc: "Design saved → add to cart → pay via Razorpay. Admin receives your exact design file to handcraft.",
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
            Platform Features
            <span className="w-8 h-px bg-[#c47e8c]" />
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
            className="text-4xl md:text-5xl text-[#3b2a2a] mt-4"
          >
            Etsy + Canva + Resin Art Store
            <br />
            <em className="text-[#c47e8c] not-italic">all in one platform</em>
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
