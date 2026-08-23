import { useState } from "react";
import { Link } from "react-router-dom";
import { handleImageError, handleImageLoad } from "../../utils/imageFallback";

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
  /** Real-catalog cards: link straight to the PDP instead of the designer flow. */
  to?: string;
  ctaLabel?: string;
  onCustomize?: (id: string) => void;
}

export function ProductCard3D({ product: p, to, ctaLabel, onCustomize }: Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-[420px] bg-white rounded-3xl overflow-hidden border border-[rgba(180,140,140,0.12)] flex flex-col transition-shadow duration-300"
      style={{ boxShadow: isHovered ? "0 20px 40px -14px rgba(59,42,42,0.16)" : "0 1px 2px rgba(59,42,42,0.04)" }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden flex-shrink-0">
        <img
          src={p.img}
          alt={p.name}
          onError={handleImageError}
          onLoad={handleImageLoad}
          className="w-full h-full object-cover transition-transform duration-500 ease-out"
          style={{ transform: isHovered ? "scale(1.04)" : "scale(1)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px]"
          style={{ backgroundColor: p.tagColor, color: p.tagText, fontFamily: "'DM Sans', sans-serif" }}
        >
          {p.tag}
        </span>

        <div
          className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <p className="text-[10px] text-[#9a7e7e]">Starting from</p>
          <p className="text-sm text-[#c47e8c]" style={{ fontFamily: "'Playfair Display', serif" }}>
            {p.price}
          </p>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-5">
        <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-1.5">
          {p.name}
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

        {to ? (
          <Link
            to={to}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="w-full py-2.5 bg-[#c47e8c] text-white rounded-2xl text-sm hover:bg-[#b06a7a] transition-colors duration-200 text-center block"
          >
            {ctaLabel ?? "View Product →"}
          </Link>
        ) : (
          <button
            onClick={() => onCustomize?.(p.id)}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="w-full py-2.5 bg-[#c47e8c] text-white rounded-2xl text-sm hover:bg-[#b06a7a] transition-colors duration-200"
          >
            {ctaLabel ?? "Customize Now →"}
          </button>
        )}
      </div>
    </div>
  );
}

export type { Product3D };
