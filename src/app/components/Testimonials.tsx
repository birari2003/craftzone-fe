import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Ananya Sharma",
    location: "Mumbai",
    avatar: "A",
    avatarBg: "#f9dde5",
    avatarColor: "#c47e8c",
    rating: 5,
    text: "I customized a sunflower bouquet for my best friend's birthday and she absolutely loved it! The live preview made it so easy to design exactly what I wanted.",
    bouquet: "🌻 Sunflower Bouquet",
  },
  {
    name: "Priya Menon",
    location: "Bangalore",
    avatar: "P",
    avatarBg: "#e8d5f0",
    avatarColor: "#9b72bc",
    rating: 5,
    text: "The crochet flowers are so beautiful and last forever! Being able to preview and price everything before ordering was such a game-changer.",
    bouquet: "🌸 Mixed Crochet Bouquet",
  },
  {
    name: "Riya Kapoor",
    location: "Delhi",
    avatar: "R",
    avatarBg: "#fce8d5",
    avatarColor: "#d4845e",
    rating: 5,
    text: "Ordered a lavender bouquet with the velvet wrapping and lace ribbon. Arrived beautifully packaged. Will definitely be ordering again for every occasion!",
    bouquet: "💜 Lavender Bouquet",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#fdf8f4]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase"
          >
            <span className="w-8 h-px bg-[#c47e8c]" />
            Customer Love
            <span className="w-8 h-px bg-[#c47e8c]" />
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
            className="text-4xl text-[#3b2a2a] mt-4"
          >
            Flowers that make
            <em className="text-[#c47e8c] not-italic"> memories</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)]"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="fill-[#f5c842] text-[#f5c842]"
                  />
                ))}
              </div>
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-[#3b2a2a] text-sm leading-relaxed mb-5"
              >
                "{r.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm"
                  style={{
                    backgroundColor: r.avatarBg,
                    color: r.avatarColor,
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {r.avatar}
                </div>
                <div>
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-[#3b2a2a] text-sm"
                  >
                    {r.name}
                  </p>
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-[#c9a8b0] text-xs"
                  >
                    {r.location} · {r.bouquet}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
