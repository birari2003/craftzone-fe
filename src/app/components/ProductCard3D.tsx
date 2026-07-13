import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

interface Product3D {
  id: string;
  name: string;
  emoji: string;
  price: string;
  tag: string;
  tagColor: string;
  tagText: string;
  img: string;
  desc: string;
  options: string[];
  category: string;
}

interface Props {
  product: Product3D;
  onCustomize: (id: string) => void;
}

export function ProductCard3D({ product: p, onCustomize }: Props) {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [flipped, setFlipped] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: -dy * 12, y: dx * 12 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "900px" }}
      className="cursor-pointer h-[420px]"
    >
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: isHovered ? 1.03 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        style={{ transformStyle: "preserve-3d", height: "100%" }}
        className="relative rounded-3xl"
      >
        {/* Glow shadow */}
        <motion.div
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            boxShadow: `0 30px 60px -10px ${p.tagColor}`,
            filter: "blur(4px)",
          }}
        />

        {/* Card face */}
        <div
          className="absolute inset-0 bg-white rounded-3xl overflow-hidden border border-[rgba(180,140,140,0.12)] flex flex-col"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Image */}
          <div className="relative h-56 overflow-hidden flex-shrink-0">
            <img
              src={p.img}
              alt={p.name}
              className="w-full h-full object-cover transition-transform duration-700"
              style={{ transform: isHovered ? "scale(1.08)" : "scale(1)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

            {/* 3D badge */}
            <motion.span
              animate={{ y: isHovered ? -2 : 0 }}
              className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px]"
              style={{ backgroundColor: p.tagColor, color: p.tagText, fontFamily: "'DM Sans', sans-serif" }}
            >
              {p.tag}
            </motion.span>

            {/* 3D depth element */}
            <motion.div
              animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 8 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5"
              style={{ transform: "translateZ(20px)", fontFamily: "'DM Sans', sans-serif" }}
            >
              <p className="text-[10px] text-[#9a7e7e]">Starting from</p>
              <p className="text-sm text-[#c47e8c]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {p.price}
              </p>
            </motion.div>
          </div>

          {/* Info */}
          <div className="flex flex-col flex-1 p-5">
            <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-1.5">
              {p.emoji} {p.name}
            </h3>
            <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-xs leading-relaxed mb-3 flex-1">
              {p.desc}
            </p>

            {/* Option chips */}
            <div className="flex flex-wrap gap-1 mb-4">
              {p.options.map((opt) => (
                <span
                  key={opt}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-[10px] px-2 py-0.5 bg-[#fdf8f4] text-[#9a7e7e] rounded-full border border-[rgba(180,140,140,0.15)]"
                >
                  {opt}
                </span>
              ))}
            </div>

            <button
              onClick={() => onCustomize(p.id)}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="w-full py-2.5 bg-[#c47e8c] text-white rounded-2xl text-sm hover:bg-[#b06a7a] transition-colors duration-200"
            >
              Customize Now →
            </button>
            <button
              onClick={() => navigate(`/product/${p.id}`)}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="w-full py-2 text-[#9a7e7e] text-xs hover:text-[#c47e8c] transition-colors duration-200 mt-1"
            >
              View Details
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export type { Product3D };
