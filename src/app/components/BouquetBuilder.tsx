import { useState } from "react";
import { Plus, Minus, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const flowers = [
  { id: "sunflower", name: "Sunflower", emoji: "🌻", price: 120 },
  { id: "lavender", name: "Lavender", emoji: "💜", price: 80 },
  { id: "rose", name: "Rose", emoji: "🌹", price: 150 },
  { id: "tulip", name: "Tulip", emoji: "🌷", price: 100 },
  { id: "daisy", name: "Daisy", emoji: "🌼", price: 70 },
];

const wrappings = [
  { id: "kraft", name: "Kraft Paper", price: 0, color: "#d4b896" },
  { id: "satin", name: "Satin Wrap", price: 150, color: "#e8d5f0" },
  { id: "burlap", name: "Burlap Rustic", price: 100, color: "#c8b89a" },
  { id: "velvet", name: "Velvet Rose", price: 200, color: "#f9dde5" },
];

const ribbons = [
  { id: "none", name: "No Ribbon", price: 0 },
  { id: "satin", name: "Satin Ribbon", price: 50 },
  { id: "lace", name: "Lace Trim", price: 70 },
];

export function BouquetBuilder() {
  const [flowerCounts, setFlowerCounts] = useState<Record<string, number>>({});
  const [selectedWrapping, setSelectedWrapping] = useState("kraft");
  const [selectedRibbon, setSelectedRibbon] = useState("none");
  const [message, setMessage] = useState("");
  const [addMessage, setAddMessage] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const flowerTotal = flowers.reduce(
    (sum, f) => sum + (flowerCounts[f.id] || 0) * f.price,
    0
  );
  const wrappingPrice =
    wrappings.find((w) => w.id === selectedWrapping)?.price ?? 0;
  const ribbonPrice = ribbons.find((r) => r.id === selectedRibbon)?.price ?? 0;
  const messagePrice = addMessage ? 30 : 0;
  const total = flowerTotal + wrappingPrice + ribbonPrice + messagePrice;

  const totalFlowers = Object.values(flowerCounts).reduce((a, b) => a + b, 0);

  function changeFlower(id: string, delta: number) {
    setFlowerCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  }

  function handleOrder() {
    if (totalFlowers === 0) return;
    setOrdered(true);
  }

  return (
    <section id="builder" className="py-24 bg-[#fdf8f4]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase"
          >
            <span className="w-8 h-px bg-[#c47e8c]" />
            Interactive Builder
            <span className="w-8 h-px bg-[#c47e8c]" />
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
            className="text-4xl md:text-5xl text-[#3b2a2a] mt-4"
          >
            Build Your
            <em className="text-[#c47e8c] not-italic"> Custom Bouquet</em>
          </h2>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-[#9a7e7e] mt-3 max-w-md mx-auto"
          >
            Customize every detail — pricing updates as you create.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Controls */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Flowers */}
            <div className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)]">
              <h3
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-[#3b2a2a] mb-5 text-lg"
              >
                🌸 Choose Your Flowers
              </h3>
              <div className="flex flex-col gap-3">
                {flowers.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between py-3 px-4 rounded-2xl bg-[#fdf8f4] hover:bg-[#f9dde5]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{f.emoji}</span>
                      <div>
                        <p
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                          className="text-[#3b2a2a] text-sm"
                        >
                          {f.name}
                        </p>
                        <p
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                          className="text-[#c47e8c] text-xs"
                        >
                          ₹{f.price} each
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => changeFlower(f.id, -1)}
                        className="w-8 h-8 rounded-full border border-[#e8d5e0] flex items-center justify-center text-[#9a7e7e] hover:border-[#c47e8c] hover:text-[#c47e8c] transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span
                        style={{ fontFamily: "'Playfair Display', serif" }}
                        className="w-6 text-center text-[#3b2a2a]"
                      >
                        {flowerCounts[f.id] || 0}
                      </span>
                      <button
                        onClick={() => changeFlower(f.id, 1)}
                        className="w-8 h-8 rounded-full bg-[#c47e8c] flex items-center justify-center text-white hover:bg-[#b06a7a] transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Wrapping */}
            <div className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)]">
              <h3
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-[#3b2a2a] mb-5 text-lg"
              >
                🎁 Choose Wrapping
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {wrappings.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setSelectedWrapping(w.id)}
                    className={`relative rounded-2xl p-4 border-2 transition-all duration-200 text-left ${
                      selectedWrapping === w.id
                        ? "border-[#c47e8c] shadow-md"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: w.color + "60" }}
                  >
                    {selectedWrapping === w.id && (
                      <span className="absolute top-2 right-2 w-5 h-5 bg-[#c47e8c] rounded-full flex items-center justify-center">
                        <Check size={10} className="text-white" />
                      </span>
                    )}
                    <p
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-[#3b2a2a] text-xs mt-1"
                    >
                      {w.name}
                    </p>
                    <p
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-[#9a7e7e] text-xs mt-0.5"
                    >
                      {w.price === 0 ? "Free" : `+₹${w.price}`}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Ribbon + Message */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)]">
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-[#3b2a2a] mb-4 text-lg"
                >
                  🎀 Ribbon
                </h3>
                <div className="flex flex-col gap-2">
                  {ribbons.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRibbon(r.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl border transition-all text-sm ${
                        selectedRibbon === r.id
                          ? "border-[#c47e8c] bg-[#f9dde5]/40 text-[#c47e8c]"
                          : "border-[rgba(180,140,140,0.15)] text-[#9a7e7e]"
                      }`}
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      <span>{r.name}</span>
                      <span>{r.price === 0 ? "Free" : `+₹${r.price}`}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)]">
                <div className="flex items-center justify-between mb-4">
                  <h3
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-[#3b2a2a] text-lg"
                  >
                    💌 Message Card
                  </h3>
                  <button
                    onClick={() => setAddMessage(!addMessage)}
                    className={`w-11 h-6 rounded-full transition-colors duration-200 ${
                      addMessage ? "bg-[#c47e8c]" : "bg-[#e8d5e0]"
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 mx-0.5 ${
                        addMessage ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
                <AnimatePresence>
                  {addMessage && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your heartfelt message..."
                        rows={3}
                        className="w-full rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.15)] px-4 py-3 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] resize-none outline-none focus:border-[#c47e8c] transition-colors"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      />
                      <p
                        className="text-xs text-[#9a7e7e] mt-1"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        +₹30 for message card
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                {!addMessage && (
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-[#9a7e7e] text-sm"
                  >
                    Add a personal message card for ₹30.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Live Preview & Pricing */}
          <div className="flex flex-col gap-6">
            {/* Bouquet preview */}
            <div className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)] text-center">
              <h3
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-[#3b2a2a] mb-5 text-lg"
              >
                Live Preview
              </h3>
              <div
                className="relative mx-auto w-52 h-52 rounded-full flex items-center justify-center mb-4"
                style={{
                  backgroundColor:
                    wrappings.find((w) => w.id === selectedWrapping)?.color +
                    "60",
                }}
              >
                <div className="text-center">
                  {totalFlowers === 0 ? (
                    <div>
                      <span className="text-5xl opacity-30">🌸</span>
                      <p
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="text-xs text-[#c9a8b0] mt-2"
                      >
                        Add flowers to start
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1 justify-center max-w-32">
                      {flowers.flatMap((f) =>
                        Array.from({ length: flowerCounts[f.id] || 0 }).map(
                          (_, i) => (
                            <motion.span
                              key={`${f.id}-${i}`}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="text-xl"
                            >
                              {f.emoji}
                            </motion.span>
                          )
                        )
                      )}
                    </div>
                  )}
                </div>
                {selectedRibbon !== "none" && (
                  <span className="absolute -bottom-2 text-2xl">🎀</span>
                )}
              </div>
              <div
                className="text-xs text-[#9a7e7e]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {totalFlowers} flower{totalFlowers !== 1 ? "s" : ""} ·{" "}
                {wrappings.find((w) => w.id === selectedWrapping)?.name} ·{" "}
                {selectedRibbon === "none"
                  ? "No ribbon"
                  : ribbons.find((r) => r.id === selectedRibbon)?.name}
              </div>
            </div>

            {/* Price breakdown */}
            <div className="bg-white rounded-3xl p-7 border border-[rgba(180,140,140,0.1)]">
              <h3
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-[#3b2a2a] mb-5 text-lg"
              >
                Price Summary
              </h3>
              <div
                className="flex flex-col gap-3 text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {flowers
                  .filter((f) => (flowerCounts[f.id] || 0) > 0)
                  .map((f) => (
                    <div key={f.id} className="flex justify-between text-[#9a7e7e]">
                      <span>
                        {f.emoji} {f.name} × {flowerCounts[f.id]}
                      </span>
                      <span>₹{flowerCounts[f.id] * f.price}</span>
                    </div>
                  ))}
                {wrappingPrice > 0 && (
                  <div className="flex justify-between text-[#9a7e7e]">
                    <span>
                      🎁{" "}
                      {wrappings.find((w) => w.id === selectedWrapping)?.name}
                    </span>
                    <span>₹{wrappingPrice}</span>
                  </div>
                )}
                {ribbonPrice > 0 && (
                  <div className="flex justify-between text-[#9a7e7e]">
                    <span>
                      🎀 {ribbons.find((r) => r.id === selectedRibbon)?.name}
                    </span>
                    <span>₹{ribbonPrice}</span>
                  </div>
                )}
                {addMessage && (
                  <div className="flex justify-between text-[#9a7e7e]">
                    <span>💌 Message Card</span>
                    <span>₹30</span>
                  </div>
                )}
                <div className="border-t border-[rgba(180,140,140,0.15)] pt-3 mt-1 flex justify-between">
                  <span
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-[#3b2a2a]"
                  >
                    Total
                  </span>
                  <motion.span
                    key={total}
                    initial={{ scale: 1.2, color: "#c47e8c" }}
                    animate={{ scale: 1, color: "#3b2a2a" }}
                    transition={{ duration: 0.3 }}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-xl"
                  >
                    ₹{total}
                  </motion.span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!ordered ? (
                  <motion.button
                    key="order"
                    onClick={handleOrder}
                    disabled={totalFlowers === 0}
                    className={`mt-6 w-full py-3.5 rounded-full text-sm transition-all duration-200 ${
                      totalFlowers === 0
                        ? "bg-[#e8d5e0] text-[#c9a8b0] cursor-not-allowed"
                        : "bg-[#c47e8c] text-white hover:bg-[#b06a7a] shadow-lg shadow-[#c47e8c]/20"
                    }`}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {totalFlowers === 0
                      ? "Add flowers to order"
                      : `Add to Cart — ₹${total}`}
                  </motion.button>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 w-full py-3.5 rounded-full bg-[#d5eae0] text-[#4a9e72] text-sm text-center"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    ✓ Added to cart! 🌸
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
