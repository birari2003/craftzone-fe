import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, Upload, ShoppingCart, RotateCcw, Check } from "lucide-react";

type ProductId = "hoodie" | "keychain" | "phone" | "phonecase2" | "frame" | "bouquet";

const PRODUCTS: Record<ProductId, { label: string; emoji: string; basePrice: number; tagline: string }> = {
  hoodie:    { label: "Floral Hoodie",     emoji: "🌸", basePrice: 799,  tagline: "Pipe cleaner floral art + name" },
  keychain:  { label: "Resin Keychain",    emoji: "🔑", basePrice: 299,  tagline: "Dried flowers & initials in resin" },
  phone:     { label: "Resin Phone Cover", emoji: "📱", basePrice: 449,  tagline: "Resin art for iPhone & Samsung" },
  phonecase2:{ label: "Floral Phone Case", emoji: "🌷", basePrice: 399,  tagline: "Hand-painted floral phone case" },
  frame:     { label: "Resin Frame",       emoji: "🖼️", basePrice: 599,  tagline: "Pressed flower keepsake frame" },
  bouquet:   { label: "Floral Bouquet",    emoji: "💐", basePrice: 0,    tagline: "Handmade crochet bouquet" },
};

const HOODIE_COLORS = [
  { id: "white",    label: "White",    hex: "#f5f0eb" },
  { id: "black",    label: "Black",    hex: "#2a2a2a" },
  { id: "pink",     label: "Blush",    hex: "#f9dde5" },
  { id: "lavender", label: "Lavender", hex: "#e8d5f0" },
  { id: "sage",     label: "Sage",     hex: "#d5eae0" },
  { id: "beige",    label: "Beige",    hex: "#e8dcc8" },
];

const FLOWERS = [
  { id: "sunflower", emoji: "🌻", name: "Sunflower", price: 120 },
  { id: "lavender",  emoji: "💜", name: "Lavender",  price: 80 },
  { id: "rose",      emoji: "🌹", name: "Rose",       price: 150 },
  { id: "tulip",     emoji: "🌷", name: "Tulip",      price: 100 },
  { id: "daisy",     emoji: "🌼", name: "Daisy",      price: 70 },
];

const WRAPPINGS = [
  { id: "kraft",  name: "Kraft Paper",  price: 0,   bg: "#d4b896" },
  { id: "satin",  name: "Satin Wrap",   price: 150, bg: "#e8d5f0" },
  { id: "velvet", name: "Velvet Rose",  price: 200, bg: "#f9dde5" },
];

const RESIN_SHAPES = [
  { id: "round",     label: "Round",      emoji: "🔵" },
  { id: "heart",     label: "Heart",      emoji: "❤️" },
  { id: "square",    label: "Square",     emoji: "⬜" },
  { id: "star",      label: "Star",       emoji: "⭐" },
  { id: "butterfly", label: "Butterfly",  emoji: "🦋" },
];

const PHONE_MODELS = ["iPhone 15 Pro", "iPhone 15", "iPhone 14", "Samsung S24 Ultra", "Samsung S23", "Pixel 8"];

const FRAME_SIZES = [
  { id: "a5", label: 'Small (4×6")',  price: 0 },
  { id: "a4", label: 'Medium (5×7")', price: 100 },
  { id: "a3", label: 'Large (8×10")', price: 200 },
];

function Toggle({ value, onChange, label, price }: { value: boolean; onChange: (v: boolean) => void; label: string; price: string }) {
  return (
    <div
      className={`flex items-center justify-between py-3 px-4 rounded-2xl cursor-pointer transition-colors ${value ? "bg-[#f9dde5]" : "bg-[#fdf8f4]"}`}
      onClick={() => onChange(!value)}
    >
      <div>
        <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#3b2a2a] text-sm">{label}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c47e8c] text-xs">+{price}</p>
      </div>
      <div className={`w-10 h-6 rounded-full transition-colors duration-200 ${value ? "bg-[#c47e8c]" : "bg-[#e8d5e0]"} flex-shrink-0`}>
        <span className={`block w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 mt-0.5 mx-0.5 ${value ? "translate-x-4" : "translate-x-0"}`} />
      </div>
    </div>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.1)]">
      <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4 text-lg">{title}</h3>
      {children}
    </div>
  );
}

interface Props {
  defaultProduct?: ProductId;
}

export function ProductDesigner({ defaultProduct = "hoodie" }: Props) {
  const [active, setActive] = useState<ProductId>(defaultProduct);
  const [ordered, setOrdered] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadedImg, setUploadedImg] = useState<string | null>(null);

  // Hoodie
  const [hoodieColor, setHoodieColor]   = useState("white");
  const [hoodieName,  setHoodieName]    = useState("");
  const [floralStyle, setFloralStyle]   = useState("roses");
  const [floralPos,   setFloralPos]     = useState("chest");
  const [nameStyle,   setNameStyle]     = useState("cursive");
  const [premFloral,  setPremFloral]    = useState(false);
  const [backDesign,  setBackDesign]    = useState(false);

  // Keychain
  const [kShape,    setKShape]     = useState("round");
  const [kInitials, setKInitials]  = useState("");
  const [kGold,     setKGold]      = useState(false);
  const [kPremium,  setKPremium]   = useState(false);
  const [kExtra,    setKExtra]     = useState(false);

  // Phone
  const [pModel,   setPModel]    = useState(PHONE_MODELS[0]);
  const [pShape,   setPShape]    = useState("round");
  const [pInit,    setPInit]     = useState("");
  const [pGold,    setPGold]     = useState(false);
  const [pPrem,    setPPrem]     = useState(false);

  // Phone case 2
  const [pc2Model,  setPc2Model]   = useState(PHONE_MODELS[0]);
  const [pc2Style,  setPc2Style]   = useState("roses");
  const [pc2Text,   setPc2Text]    = useState("");
  const [pc2Color,  setPc2Color]   = useState("#f9dde5");

  // Frame
  const [fName,     setFName]     = useState("");
  const [fDate,     setFDate]     = useState("");
  const [fSize,     setFSize]     = useState("a5");
  const [fFlowers,  setFFlowers]  = useState(false);
  const [fGold,     setFGold]     = useState(false);

  // Bouquet
  const [flowerCounts, setFlowerCounts] = useState<Record<string, number>>({});
  const [wrapping,     setWrapping]     = useState("kraft");
  const [ribbon,       setRibbon]       = useState(false);
  const [msgCard,      setMsgCard]      = useState(false);
  const [msgText,      setMsgText]      = useState("");

  function calcPrice() {
    const b = PRODUCTS[active].basePrice;
    if (active === "hoodie") {
      return b + (premFloral ? 500 : 0) + (backDesign ? 200 : 0) + (hoodieName ? 150 : 0);
    }
    if (active === "keychain") {
      return b + (kGold ? 200 : 0) + (kPremium ? 150 : 0) + (kExtra ? 100 : 0);
    }
    if (active === "phone") {
      return b + (pGold ? 200 : 0) + (pPrem ? 300 : 0) + (uploadedImg ? 100 : 0);
    }
    if (active === "phonecase2") {
      return b + (pc2Text ? 50 : 0) + (uploadedImg ? 100 : 0);
    }
    if (active === "frame") {
      const sz = FRAME_SIZES.find(s => s.id === fSize)?.price ?? 0;
      return b + sz + (fFlowers ? 150 : 0) + (fGold ? 200 : 0);
    }
    if (active === "bouquet") {
      const ft = FLOWERS.reduce((s, f) => s + (flowerCounts[f.id] || 0) * f.price, 0);
      const wt = WRAPPINGS.find(w => w.id === wrapping)?.price ?? 0;
      return ft + wt + (ribbon ? 50 : 0) + (msgCard ? 30 : 0);
    }
    return b;
  }

  const total = calcPrice();
  const hColor = HOODIE_COLORS.find(c => c.id === hoodieColor)?.hex ?? "#f5f0eb";

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedImg(URL.createObjectURL(file));
  }

  function reset() {
    setHoodieName(""); setFloralStyle("roses"); setFloralPos("chest"); setNameStyle("cursive"); setPremFloral(false); setBackDesign(false);
    setKInitials(""); setKGold(false); setKPremium(false); setKExtra(false);
    setPInit(""); setPGold(false); setPPrem(false);
    setPc2Text(""); setPc2Color("#f9dde5");
    setFName(""); setFDate(""); setFFlowers(false); setFGold(false);
    setFlowerCounts({}); setRibbon(false); setMsgCard(false); setMsgText("");
    setUploadedImg(null); setOrdered(false);
  }

  const productList = Object.entries(PRODUCTS) as [ProductId, typeof PRODUCTS[ProductId]][];

  return (
    <section id="designer" className="py-24 bg-[#fdf8f4]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase">
            <span className="w-8 h-px bg-[#c47e8c]" />
            Live Customizer
            <span className="w-8 h-px bg-[#c47e8c]" />
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }} className="text-4xl md:text-5xl text-[#3b2a2a] mt-4">
            Make it <em className="text-[#c47e8c] not-italic">yours</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] mt-3 max-w-md mx-auto text-sm">
            Every detail customized for you. Price updates live as you design.
          </p>
        </div>

        {/* Product tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {productList.map(([id, p]) => (
            <button key={id} onClick={() => { setActive(id); setOrdered(false); }}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm transition-all duration-200 ${
                active === id
                  ? "bg-[#c47e8c] text-white border-[#c47e8c] shadow-md"
                  : "bg-white text-[#9a7e7e] border-[rgba(180,140,140,0.2)] hover:border-[#c47e8c] hover:text-[#c47e8c]"
              }`}
            >
              {p.emoji} {p.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Options */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }} className="flex flex-col gap-6">

                {/* ── Hoodie ── */}
                {active === "hoodie" && (<>
                  <SectionCard title="🎨 Hoodie Color">
                    <div className="flex flex-wrap gap-4">
                      {HOODIE_COLORS.map(c => (
                        <button key={c.id} onClick={() => setHoodieColor(c.id)} className="flex flex-col items-center gap-1.5">
                          <span className={`w-10 h-10 rounded-full border-[3px] transition-all ${hoodieColor === c.id ? "border-[#c47e8c] scale-110" : "border-white shadow"}`} style={{ background: c.hex }} />
                          <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[10px] text-[#9a7e7e]">{c.label}</span>
                        </button>
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard title="✍️ Name Writing">
                    <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-xs mb-3">Hand-written name in floral style — +₹150</p>
                    <input value={hoodieName} onChange={e => setHoodieName(e.target.value.slice(0, 20))} placeholder="Enter name (e.g. Priya)" maxLength={20}
                      className="w-full bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-2xl px-4 py-3 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors mb-4"
                      style={{ fontFamily: nameStyle === "cursive" ? "cursive" : "'Playfair Display', serif" }} />
                    <div className="flex gap-2 mb-4">
                      {["cursive", "serif", "block"].map(s => (
                        <button key={s} onClick={() => setNameStyle(s)} className={`px-3 py-1.5 rounded-xl border text-xs capitalize transition-all ${nameStyle === s ? "border-[#c47e8c] text-[#c47e8c] bg-[#f9dde5]/40" : "border-[rgba(180,140,140,0.2)] text-[#9a7e7e]"}`}
                          style={{ fontFamily: s === "cursive" ? "cursive" : s === "serif" ? "'Playfair Display', serif" : "'DM Sans', sans-serif" }}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard title="🌸 Floral Pipe Cleaner Art">
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[{ id: "roses", label: "Roses", emoji: "🌹" }, { id: "mixed", label: "Mixed", emoji: "🌸" }, { id: "sunflower", label: "Sunflower", emoji: "🌻" }].map(f => (
                        <button key={f.id} onClick={() => setFloralStyle(f.id)} className={`flex flex-col items-center gap-1.5 py-4 rounded-2xl border-2 transition-all ${floralStyle === f.id ? "border-[#c47e8c] bg-[#f9dde5]/30" : "border-[rgba(180,140,140,0.15)] bg-[#fdf8f4]"}`}>
                          <span className="text-2xl">{f.emoji}</span>
                          <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-xs text-[#3b2a2a]">{f.label}</span>
                        </button>
                      ))}
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-xs mb-3">Placement</p>
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[{ id: "chest", label: "Chest" }, { id: "sleeve", label: "Sleeve" }, { id: "back", label: "Full Back" }].map(pos => (
                        <button key={pos.id} onClick={() => setFloralPos(pos.id)} className={`py-2 rounded-2xl border text-xs transition-all ${floralPos === pos.id ? "border-[#c47e8c] text-[#c47e8c] bg-[#f9dde5]/30" : "border-[rgba(180,140,140,0.15)] text-[#9a7e7e]"}`}
                          style={{ fontFamily: "'DM Sans', sans-serif" }}>
                          {pos.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col gap-2">
                      <Toggle value={premFloral} onChange={setPremFloral} label="💎 Premium Floral Arrangement" price="₹500" />
                      <Toggle value={backDesign} onChange={setBackDesign} label="🖨️ Back Design / Text" price="₹200" />
                    </div>
                  </SectionCard>
                </>)}

                {/* ── Keychain ── */}
                {active === "keychain" && (<>
                  <SectionCard title="🔑 Keychain Shape">
                    <div className="grid grid-cols-5 gap-2">
                      {RESIN_SHAPES.map(s => (
                        <button key={s.id} onClick={() => setKShape(s.id)} className={`flex flex-col items-center gap-2 py-4 rounded-2xl border-2 transition-all ${kShape === s.id ? "border-[#c47e8c] bg-[#f9dde5]/30" : "border-[rgba(180,140,140,0.15)] bg-[#fdf8f4]"}`}>
                          <span className="text-2xl">{s.emoji}</span>
                          <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[10px] text-[#3b2a2a]">{s.label}</span>
                        </button>
                      ))}
                    </div>
                  </SectionCard>
                  <SectionCard title="✨ Resin Details">
                    <input value={kInitials} onChange={e => setKInitials(e.target.value.slice(0, 5))} placeholder="Initials (e.g. A♥R)" maxLength={5}
                      className="w-full bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-2xl px-4 py-3 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors mb-4"
                      style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.2em" }} />
                    <button onClick={() => fileRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-dashed border-[#e8d5e0] text-[#9a7e7e] text-sm hover:border-[#c47e8c] hover:text-[#c47e8c] transition-colors mb-4"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {uploadedImg ? <><Check size={14} className="text-green-500" /> Dried flower photo uploaded</> : <><Upload size={14} /> Upload dried flower photo (optional)</>}
                    </button>
                    <div className="flex flex-col gap-2">
                      <Toggle value={kGold} onChange={setKGold} label="✨ Gold / Silver Flakes" price="₹200" />
                      <Toggle value={kPremium} onChange={setKPremium} label="🌸 Premium Dried Flowers" price="₹150" />
                      <Toggle value={kExtra} onChange={setKExtra} label="💎 Glitter Fill" price="₹100" />
                    </div>
                  </SectionCard>
                </>)}

                {/* ── Resin Phone ── */}
                {active === "phone" && (<>
                  <SectionCard title="📱 Phone Model">
                    <div className="grid grid-cols-2 gap-2">
                      {PHONE_MODELS.map(m => (
                        <button key={m} onClick={() => setPModel(m)} className={`py-2.5 px-4 rounded-2xl text-sm border text-left transition-all ${pModel === m ? "border-[#c47e8c] bg-[#f9dde5]/30 text-[#c47e8c]" : "border-[rgba(180,140,140,0.15)] text-[#9a7e7e]"}`}
                          style={{ fontFamily: "'DM Sans', sans-serif" }}>
                          {m}
                        </button>
                      ))}
                    </div>
                  </SectionCard>
                  <SectionCard title="🎨 Resin Design">
                    <div className="grid grid-cols-5 gap-2 mb-4">
                      {RESIN_SHAPES.map(s => (
                        <button key={s.id} onClick={() => setPShape(s.id)} className={`flex flex-col items-center gap-2 py-3 rounded-2xl border-2 transition-all ${pShape === s.id ? "border-[#c47e8c] bg-[#f9dde5]/30" : "border-[rgba(180,140,140,0.15)] bg-[#fdf8f4]"}`}>
                          <span className="text-lg">{s.emoji}</span>
                          <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[9px] text-[#3b2a2a]">{s.label}</span>
                        </button>
                      ))}
                    </div>
                    <input value={pInit} onChange={e => setPInit(e.target.value.slice(0, 5))} placeholder="Initials / letters (e.g. SR)" maxLength={5}
                      className="w-full bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-2xl px-4 py-3 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors mb-4"
                      style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.15em" }} />
                    <button onClick={() => fileRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-dashed border-[#e8d5e0] text-sm hover:border-[#c47e8c] hover:text-[#c47e8c] transition-colors mb-4"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: uploadedImg ? "#4a9e72" : "#9a7e7e" }}>
                      {uploadedImg ? <><Check size={14} /> Image uploaded (+₹100)</> : <><Upload size={14} /> Upload custom image (+₹100)</>}
                    </button>
                    <div className="flex flex-col gap-2">
                      <Toggle value={pGold} onChange={setPGold} label="✨ Gold Flakes in Resin" price="₹200" />
                      <Toggle value={pPrem} onChange={setPPrem} label="🌸 Premium Dried Flowers" price="₹300" />
                    </div>
                  </SectionCard>
                </>)}

                {/* ── Floral Phone Case ── */}
                {active === "phonecase2" && (<>
                  <SectionCard title="📱 Phone Model">
                    <div className="grid grid-cols-2 gap-2">
                      {PHONE_MODELS.map(m => (
                        <button key={m} onClick={() => setPc2Model(m)} className={`py-2.5 px-4 rounded-2xl text-sm border text-left transition-all ${pc2Model === m ? "border-[#c47e8c] bg-[#f9dde5]/30 text-[#c47e8c]" : "border-[rgba(180,140,140,0.15)] text-[#9a7e7e]"}`}
                          style={{ fontFamily: "'DM Sans', sans-serif" }}>
                          {m}
                        </button>
                      ))}
                    </div>
                  </SectionCard>
                  <SectionCard title="🌷 Floral Style & Color">
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[{ id: "roses", label: "Roses", emoji: "🌹" }, { id: "mixed", label: "Mixed", emoji: "🌸" }, { id: "sunflower", label: "Sunflower", emoji: "🌻" }, { id: "lavender", label: "Lavender", emoji: "💜" }, { id: "minimal", label: "Minimal", emoji: "✨" }, { id: "vintage", label: "Vintage", emoji: "🎨" }].map(f => (
                        <button key={f.id} onClick={() => setPc2Style(f.id)} className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 transition-all ${pc2Style === f.id ? "border-[#c47e8c] bg-[#f9dde5]/30" : "border-[rgba(180,140,140,0.15)] bg-[#fdf8f4]"}`}>
                          <span className="text-xl">{f.emoji}</span>
                          <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[10px] text-[#3b2a2a]">{f.label}</span>
                        </button>
                      ))}
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-xs mb-2">Base Color</p>
                    <div className="flex gap-3 mb-4">
                      {["#f9dde5", "#e8d5f0", "#fce8d5", "#d5eae0", "#ffffff", "#3b2a2a"].map(c => (
                        <button key={c} onClick={() => setPc2Color(c)} className={`w-8 h-8 rounded-full border-[3px] transition-all ${pc2Color === c ? "border-[#c47e8c] scale-110" : "border-white shadow"}`} style={{ background: c }} />
                      ))}
                    </div>
                    <input value={pc2Text} onChange={e => setPc2Text(e.target.value.slice(0, 20))} placeholder="Add your name (+₹50)" maxLength={20}
                      className="w-full bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-2xl px-4 py-3 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }} />
                  </SectionCard>
                </>)}

                {/* ── Frame ── */}
                {active === "frame" && (<>
                  <SectionCard title="🖼️ Frame Details">
                    <input value={fName} onChange={e => setFName(e.target.value.slice(0, 30))} placeholder="Name or message (e.g. Aarav & Riya)" maxLength={30}
                      className="w-full bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-2xl px-4 py-3 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors mb-3"
                      style={{ fontFamily: "'Playfair Display', serif" }} />
                    <input value={fDate} onChange={e => setFDate(e.target.value.slice(0, 20))} placeholder="Date (e.g. 14 Feb 2025)" maxLength={20}
                      className="w-full bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-2xl px-4 py-3 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors mb-4"
                      style={{ fontFamily: "'DM Sans', sans-serif" }} />
                    <button onClick={() => fileRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-dashed border-[#e8d5e0] text-sm hover:border-[#c47e8c] hover:text-[#c47e8c] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: uploadedImg ? "#4a9e72" : "#9a7e7e" }}>
                      {uploadedImg ? <><Check size={14} /> Photo uploaded</> : <><Upload size={14} /> Upload photo to preserve in frame</>}
                    </button>
                  </SectionCard>
                  <SectionCard title="📐 Size & Extras">
                    <div className="flex flex-col gap-2 mb-4">
                      {FRAME_SIZES.map(s => (
                        <button key={s.id} onClick={() => setFSize(s.id)} className={`flex items-center justify-between px-4 py-3 rounded-2xl border transition-all text-sm ${fSize === s.id ? "border-[#c47e8c] bg-[#f9dde5]/30 text-[#c47e8c]" : "border-[rgba(180,140,140,0.15)] text-[#9a7e7e]"}`}
                          style={{ fontFamily: "'DM Sans', sans-serif" }}>
                          <span>{s.label}</span>
                          <span>{s.price === 0 ? "Included" : `+₹${s.price}`}</span>
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col gap-2">
                      <Toggle value={fFlowers} onChange={setFFlowers} label="🌸 Pressed Flower Border in Resin" price="₹150" />
                      <Toggle value={fGold} onChange={setFGold} label="✨ Gold Flake Accents" price="₹200" />
                    </div>
                  </SectionCard>
                </>)}

                {/* ── Bouquet ── */}
                {active === "bouquet" && (<>
                  <SectionCard title="💐 Choose Flowers">
                    <div className="flex flex-col gap-2">
                      {FLOWERS.map(f => (
                        <div key={f.id} className="flex items-center justify-between py-2.5 px-4 rounded-2xl bg-[#fdf8f4]">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{f.emoji}</span>
                            <div>
                              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#3b2a2a] text-sm">{f.name}</p>
                              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c47e8c] text-xs">₹{f.price} each</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button onClick={() => setFlowerCounts(p => ({ ...p, [f.id]: Math.max(0, (p[f.id] || 0) - 1) }))} className="w-8 h-8 rounded-full border border-[#e8d5e0] flex items-center justify-center text-[#9a7e7e] hover:border-[#c47e8c] hover:text-[#c47e8c] transition-colors"><Minus size={14} /></button>
                            <span style={{ fontFamily: "'Playfair Display', serif" }} className="w-5 text-center text-[#3b2a2a]">{flowerCounts[f.id] || 0}</span>
                            <button onClick={() => setFlowerCounts(p => ({ ...p, [f.id]: (p[f.id] || 0) + 1 }))} className="w-8 h-8 rounded-full bg-[#c47e8c] flex items-center justify-center text-white hover:bg-[#b06a7a] transition-colors"><Plus size={14} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionCard>
                  <SectionCard title="🎁 Wrapping & Extras">
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {WRAPPINGS.map(w => (
                        <button key={w.id} onClick={() => setWrapping(w.id)} className={`rounded-2xl p-3 border-2 text-left transition-all ${wrapping === w.id ? "border-[#c47e8c]" : "border-transparent"}`} style={{ backgroundColor: w.bg + "50" }}>
                          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#3b2a2a] text-xs">{w.name}</p>
                          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-xs">{w.price === 0 ? "Free" : `+₹${w.price}`}</p>
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col gap-2">
                      <Toggle value={ribbon} onChange={setRibbon} label="🎀 Satin Ribbon" price="₹50" />
                      <Toggle value={msgCard} onChange={setMsgCard} label="💌 Message Card" price="₹30" />
                    </div>
                    {msgCard && (
                      <textarea value={msgText} onChange={e => setMsgText(e.target.value)} placeholder="Write your heartfelt message..." rows={2}
                        className="mt-3 w-full rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.15)] px-4 py-2.5 text-sm text-[#3b2a2a] placeholder:text-[#c9a8b0] resize-none outline-none focus:border-[#c47e8c] transition-colors"
                        style={{ fontFamily: "'DM Sans', sans-serif" }} />
                    )}
                  </SectionCard>
                </>)}

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Preview + Pricing sidebar */}
          <div className="flex flex-col gap-5">
            <div className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.1)]">
              <div className="flex items-center justify-between mb-4">
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a]">Live Preview</h3>
                <button onClick={reset} className="text-[#c9a8b0] hover:text-[#c47e8c] transition-colors text-xs flex items-center gap-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <Preview
                    active={active} hoodieColor={hoodieColor} hColor={hColor} hoodieName={hoodieName}
                    nameStyle={nameStyle} floralStyle={floralStyle} floralPos={floralPos} premFloral={premFloral} backDesign={backDesign}
                    kShape={kShape} kInitials={kInitials} kGold={kGold}
                    pShape={pShape} pInit={pInit} pGold={pGold} pPrem={pPrem}
                    pc2Color={pc2Color} pc2Style={pc2Style} pc2Text={pc2Text}
                    fName={fName} fDate={fDate} fFlowers={fFlowers} fGold={fGold} fSize={fSize}
                    flowerCounts={flowerCounts} wrapping={wrapping} ribbon={ribbon}
                    uploadedImg={uploadedImg}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.1)]">
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4">Price Breakdown</h3>
              <PriceSummary active={active} flowerCounts={flowerCounts} wrapping={wrapping} ribbon={ribbon} msgCard={msgCard}
                hoodieName={hoodieName} premFloral={premFloral} backDesign={backDesign}
                kGold={kGold} kPremium={kPremium} kExtra={kExtra}
                pGold={pGold} pPrem={pPrem} uploadedImg={uploadedImg}
                pc2Text={pc2Text}
                fSize={fSize} fFlowers={fFlowers} fGold={fGold} />

              <div className="border-t border-[rgba(180,140,140,0.12)] pt-4 mt-3 flex items-center justify-between mb-5">
                <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a]">Total</span>
                <motion.span key={total} initial={{ scale: 1.2, color: "#c47e8c" }} animate={{ scale: 1, color: "#3b2a2a" }} transition={{ duration: 0.3 }}
                  style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl">
                  ₹{total.toLocaleString("en-IN")}
                </motion.span>
              </div>

              <AnimatePresence mode="wait">
                {!ordered ? (
                  <motion.button key="btn" onClick={() => setOrdered(true)} disabled={total === 0}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-sm transition-all ${total === 0 ? "bg-[#e8d5e0] text-[#c9a8b0] cursor-not-allowed" : "bg-[#c47e8c] text-white hover:bg-[#b06a7a] shadow-lg shadow-[#c47e8c]/20"}`}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    <ShoppingCart size={16} /> Add to Cart — ₹{total.toLocaleString("en-IN")}
                  </motion.button>
                ) : (
                  <motion.div key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-full py-3.5 rounded-full bg-[#d5eae0] text-[#4a9e72] text-sm text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    ✓ Added! Your design is saved 🌸
                  </motion.div>
                )}
              </AnimatePresence>

              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[10px] text-[#c9a8b0] text-center mt-3">
                Secure checkout · Admin receives your design file · Handmade in India
              </p>
            </div>
          </div>
        </div>
      </div>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
    </section>
  );
}

// ── Preview canvas ──────────────────────────────────────────────────────────────
function Preview({ active, hoodieColor, hColor, hoodieName, nameStyle, floralStyle, floralPos, premFloral, backDesign,
  kShape, kInitials, kGold, pShape, pInit, pGold, pPrem,
  pc2Color, pc2Style, pc2Text, fName, fDate, fFlowers, fGold, fSize,
  flowerCounts, wrapping, ribbon, uploadedImg }: any) {

  const wBg = WRAPPINGS.find(w => w.id === wrapping)?.bg ?? "#d4b896";
  const floralEmojis: Record<string, string> = { roses: "🌹", mixed: "🌸", sunflower: "🌻" };
  const shapeEmoji: Record<string, string> = { round: "🔵", heart: "❤️", square: "⬜", star: "⭐", butterfly: "🦋" };
  const styleEmojis: Record<string, string> = { roses: "🌹", mixed: "🌸", sunflower: "🌻", lavender: "💜", minimal: "✨", vintage: "🎨" };
  const totalFlowers = Object.values(flowerCounts as Record<string, number>).reduce((a, b) => a + b, 0);

  const base = "w-full h-52 rounded-2xl flex items-center justify-center relative overflow-hidden";

  if (active === "hoodie") {
    const textCol = hoodieColor === "black" ? "#f9dde5" : "#3b2a2a";
    return (
      <div className={base} style={{ backgroundColor: hColor }}>
        <div className="flex flex-col items-center gap-2 px-4">
          {floralPos === "chest" && <span className="text-2xl">{floralEmojis[floralStyle] ?? "🌸"}</span>}
          {hoodieName ? (
            <p className="text-center" style={{ fontFamily: nameStyle === "cursive" ? "cursive" : nameStyle === "serif" ? "'Playfair Display', serif" : "'DM Sans', sans-serif", color: textCol, fontSize: "20px" }}>
              {hoodieName}
            </p>
          ) : <span className="text-4xl opacity-30">👕</span>}
          {floralPos === "sleeve" && <span className="text-sm" style={{ color: textCol }}>↖ sleeve</span>}
          {premFloral && <div className="flex gap-0.5 text-sm">🌹🌸🌷🌼</div>}
          {backDesign && <span className="text-xs opacity-60" style={{ color: textCol, fontFamily: "'DM Sans', sans-serif" }}>+ back design</span>}
        </div>
        <div className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full bg-white/60" style={{ fontFamily: "'DM Sans', sans-serif", color: "#9a7e7e" }}>
          {HOODIE_COLORS.find(c => c.id === hoodieColor)?.label}
        </div>
      </div>
    );
  }

  if (active === "keychain") {
    return (
      <div className={base} style={{ background: "linear-gradient(135deg, #f9dde5 0%, #e8d5f0 100%)" }}>
        <div className="flex flex-col items-center gap-2">
          <span className="text-6xl">{shapeEmoji[kShape] ?? "🔵"}</span>
          {kInitials && <span style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.2em" }} className="text-[#3b2a2a] text-lg">{kInitials}</span>}
          <div className="flex gap-1 text-sm">
            {kGold && <span>✨</span>}
            <span>🌸</span>
            <span>🌼</span>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 w-4 h-10 border-2 border-[#9a7e7e] rounded-full opacity-40" />
      </div>
    );
  }

  if (active === "phone") {
    return (
      <div className={base} style={{ background: "linear-gradient(135deg, #fdf8f4, #f9dde5)" }}>
        <div className="w-24 h-44 rounded-2xl border-4 border-[#3b2a2a] flex flex-col items-center justify-center gap-2 shadow-lg overflow-hidden" style={{ background: "linear-gradient(135deg, #f9dde5, #e8d5f0)" }}>
          <span className="text-3xl">{shapeEmoji[pShape] ?? "🔵"}</span>
          {pGold && <span className="text-sm">✨</span>}
          {pPrem && <div className="flex gap-0.5"><span>🌸</span><span>🌼</span></div>}
          {pInit && <span style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.15em" }} className="text-[#3b2a2a] text-sm">{pInit}</span>}
        </div>
      </div>
    );
  }

  if (active === "phonecase2") {
    return (
      <div className={base} style={{ background: "#fdf8f4" }}>
        <div className="w-24 h-44 rounded-2xl border-4 border-[#3b2a2a] flex flex-col items-center justify-center gap-2 shadow-lg" style={{ backgroundColor: pc2Color }}>
          <span className="text-3xl">{styleEmojis[pc2Style] ?? "🌸"}</span>
          {pc2Text && <span style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[9px] text-[#3b2a2a] text-center px-1">{pc2Text}</span>}
        </div>
      </div>
    );
  }

  if (active === "frame") {
    const sizeMap: Record<string, string> = { a5: "w-32 h-40", a4: "w-36 h-44", a3: "w-40 h-48" };
    return (
      <div className={base} style={{ background: "#fff9f6" }}>
        <div className={`${sizeMap[fSize] ?? "w-32 h-40"} border-4 border-[#d4b896] rounded-lg flex flex-col items-center justify-center gap-1.5 relative bg-white shadow-lg`}>
          {fFlowers && <div className="absolute -top-3 text-lg">🌸🌼🌷</div>}
          {uploadedImg
            ? <img src={uploadedImg} alt="frame" className="w-full h-full object-cover rounded" />
            : <span className="text-4xl opacity-20">📷</span>
          }
          {fName && <p style={{ fontFamily: "'Playfair Display', serif", color: "#3b2a2a", fontSize: fName.length > 15 ? "10px" : "14px" }} className="text-center px-2">{fName}</p>}
          {fDate && <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[9px] text-[#9a7e7e]">{fDate}</p>}
          {fGold && <span className="text-xs">✨</span>}
          {fFlowers && <div className="absolute -bottom-3 text-lg">🌹🌸🌻</div>}
        </div>
      </div>
    );
  }

  if (active === "bouquet") {
    return (
      <div className={base} style={{ backgroundColor: wBg + "50" }}>
        <div className="flex flex-wrap gap-1 justify-center max-w-36 px-4">
          {totalFlowers === 0
            ? <span className="text-5xl opacity-20">💐</span>
            : FLOWERS.flatMap(f => Array.from({ length: flowerCounts[f.id] || 0 }).map((_, i) => (
                <motion.span key={`${f.id}-${i}`} initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-2xl">{f.emoji}</motion.span>
              )))
          }
        </div>
        {ribbon && <span className="absolute bottom-3 text-2xl">🎀</span>}
      </div>
    );
  }

  return null;
}

// ── Price summary ──────────────────────────────────────────────────────────────
function PriceSummary({ active, flowerCounts, wrapping, ribbon, msgCard,
  hoodieName, premFloral, backDesign,
  kGold, kPremium, kExtra,
  pGold, pPrem, uploadedImg,
  pc2Text,
  fSize, fFlowers, fGold }: any) {

  const base = PRODUCTS[active as ProductId].basePrice;
  const lines: { label: string; amount: number }[] = [];

  if (active === "bouquet") {
    FLOWERS.forEach(f => { if ((flowerCounts[f.id] || 0) > 0) lines.push({ label: `${f.emoji} ${f.name} ×${flowerCounts[f.id]}`, amount: flowerCounts[f.id] * f.price }); });
    const w = WRAPPINGS.find(x => x.id === wrapping);
    if (w && w.price > 0) lines.push({ label: `🎁 ${w.name}`, amount: w.price });
    if (ribbon) lines.push({ label: "🎀 Satin Ribbon", amount: 50 });
    if (msgCard) lines.push({ label: "💌 Message Card", amount: 30 });
  } else {
    if (base > 0) lines.push({ label: `${PRODUCTS[active as ProductId].emoji} Base ${PRODUCTS[active as ProductId].label}`, amount: base });
    if (active === "hoodie") {
      if (hoodieName) lines.push({ label: "✍️ Name Writing", amount: 150 });
      if (premFloral) lines.push({ label: "💎 Premium Floral Art", amount: 500 });
      if (backDesign) lines.push({ label: "🖨️ Back Design", amount: 200 });
    }
    if (active === "keychain") {
      if (kGold) lines.push({ label: "✨ Gold/Silver Flakes", amount: 200 });
      if (kPremium) lines.push({ label: "🌸 Premium Dried Flowers", amount: 150 });
      if (kExtra) lines.push({ label: "💎 Glitter Fill", amount: 100 });
    }
    if (active === "phone") {
      if (pGold) lines.push({ label: "✨ Gold Flakes", amount: 200 });
      if (pPrem) lines.push({ label: "🌸 Premium Flowers", amount: 300 });
      if (uploadedImg) lines.push({ label: "🖼️ Custom Image", amount: 100 });
    }
    if (active === "phonecase2") {
      if (pc2Text) lines.push({ label: "✍️ Name Text", amount: 50 });
      if (uploadedImg) lines.push({ label: "🖼️ Custom Image", amount: 100 });
    }
    if (active === "frame") {
      const s = FRAME_SIZES.find(x => x.id === fSize);
      if (s && s.price > 0) lines.push({ label: `📐 ${s.label}`, amount: s.price });
      if (fFlowers) lines.push({ label: "🌸 Pressed Flower Border", amount: 150 });
      if (fGold) lines.push({ label: "✨ Gold Accents", amount: 200 });
    }
  }

  if (lines.length === 0) return (
    <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c9a8b0] text-sm text-center py-3">
      Start customizing to see breakdown
    </p>
  );

  return (
    <div className="flex flex-col gap-2 mb-2">
      {lines.map((l, i) => (
        <div key={i} className="flex justify-between text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          <span className="text-[#9a7e7e]">{l.label}</span>
          <span className="text-[#3b2a2a]">₹{l.amount.toLocaleString("en-IN")}</span>
        </div>
      ))}
    </div>
  );
}
