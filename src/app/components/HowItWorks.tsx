import { motion } from "motion/react";
import { Link } from "react-router-dom";

const steps = [
  { num: "01", emoji: "🛍️", title: "Select a Product", desc: "Choose from Floral Bouquet, Resin Art, Hoodie, Phone Case, or Name Frame." },
  { num: "02", emoji: "🎨", title: "Open the Designer", desc: 'Hit "Customize Now" to open the live Canva-style editor for your chosen product.' },
  { num: "03", emoji: "✏️", title: "Design Your Way", desc: "Upload images, pick colors, add text, choose materials, set sizes — everything live." },
  { num: "04", emoji: "👀", title: "Preview in Real-Time", desc: "Watch your design appear on a product preview instantly. Adjust until it's perfect." },
  { num: "05", emoji: "💰", title: "Price Updates Automatically", desc: "Every option you add reflects in the total price with full transparency." },
  { num: "06", emoji: "✅", title: "Place Your Order", desc: "Add to cart, pay via Razorpay, and the admin receives your exact design to handcraft." },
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
            Order Workflow
            <span className="w-8 h-px bg-[#c47e8c]" />
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
            className="text-4xl md:text-5xl text-[#3b2a2a] mt-4"
          >
            From idea to handmade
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
              <div className="w-12 h-12 rounded-2xl bg-[#f9dde5] flex items-center justify-center text-2xl mb-4">
                {step.emoji}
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

        <div className="text-center mt-12">
          <Link
            to="/designer"
            className="inline-block px-8 py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-colors duration-200 shadow-lg shadow-[#c47e8c]/20"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Open the Designer →
          </Link>
        </div>
      </div>
    </section>
  );
}
