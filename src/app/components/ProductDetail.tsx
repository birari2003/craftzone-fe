import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingCart,
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  Share2,
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  Package,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { fetchProductById } from "../../service/productService";

interface ProductDetailProps {
  productId: string;
  onCustomize: (id: string) => void;
}

interface ApiProduct {
  id: string | number;
  name: string;
  description?: string;
  basePrice?: string | number;
  price?: string | number;
  images?: string[];
  image?: string;
  category?: { name: string } | null;
  categories?: string[];
  trending?: boolean;
  rating?: number;
  reviewCount?: number;
  stock?: number;
}

const REVIEWS = [
  {
    name: "Priya S.",
    rating: 5,
    date: "2 weeks ago",
    text: "Absolutely stunning! The quality exceeded my expectations. Will definitely order again.",
    avatar: "PS",
    color: "#c47e8c",
  },
  {
    name: "Aryan M.",
    rating: 5,
    date: "1 month ago",
    text: "Perfect gift for my girlfriend. She loved every detail. Super fast delivery too!",
    avatar: "AM",
    color: "#9b72bc",
  },
  {
    name: "Sneha R.",
    rating: 4,
    date: "3 weeks ago",
    text: "Beautiful handcraft work. The customization options are amazing. Highly recommend.",
    avatar: "SR",
    color: "#d4845e",
  },
];

export function ProductDetail({ productId, onCustomize }: ProductDetailProps) {
  const navigate = useNavigate();
  const [product, setProduct] = useState<ApiProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetchProductById(productId)
      .then((data) => {
        if (data) setProduct(data as unknown as ApiProduct);
        else setError(true);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [productId]);

  function handleAddToCart() {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  }

  // Derive images list
  const images: string[] = product
    ? product.images && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [
          "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
        ]
    : [];

  const price = product
    ? typeof product.basePrice !== "undefined"
      ? `\u20B9${parseFloat(String(product.basePrice)).toFixed(0)}`
      : typeof product.price !== "undefined"
      ? String(product.price)
      : "\u20B9\u2014"
    : "\u20B9\u2014";

  const categoryName = product
    ? product.category
      ? product.category.name
      : product.categories && product.categories.length > 0
      ? product.categories[0]
      : "Handmade Crafts"
    : "";

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] pt-20 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
            className="w-12 h-12 border-4 border-[#c47e8c]/30 border-t-[#c47e8c] rounded-full mx-auto mb-6"
          />
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-[#9a7e7e] text-sm animate-pulse"
          >
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  // Error
  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] pt-20 flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <span className="text-7xl block mb-6">🌸</span>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl text-[#3b2a2a] mb-3"
          >
            Product not found
          </h2>
          <p className="text-[#9a7e7e] mb-8">
            This item may have been removed or doesn't exist yet.
          </p>
          <button
            onClick={() => navigate("/shop")}
            className="px-8 py-3 bg-[#c47e8c] text-white rounded-full font-medium hover:bg-[#b06a7a] transition-colors shadow-lg shadow-[#c47e8c]/25"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf8f4] pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-4">
        <button
          onClick={() => navigate("/shop")}
          className="inline-flex items-center gap-2 text-[#9a7e7e] hover:text-[#c47e8c] text-sm transition-colors group"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Shop
        </button>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Image Gallery */}
          <div className="sticky top-24">
            <div className="relative rounded-3xl overflow-hidden bg-white border border-[rgba(180,140,140,0.12)] aspect-square shadow-xl shadow-[#3b2a2a]/5">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={images[activeImage]}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImage((i) => (i - 1 + images.length) % images.length)
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white hover:scale-110 transition-all"
                  >
                    <ChevronLeft size={18} className="text-[#3b2a2a]" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImage((i) => (i + 1) % images.length)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white hover:scale-110 transition-all"
                  >
                    <ChevronRight size={18} className="text-[#3b2a2a]" />
                  </button>
                </>
              )}

              {product.trending && (
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#c47e8c] text-white rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5">
                  <Sparkles size={12} /> Trending
                </div>
              )}

              <button
                onClick={() => setWishlist((w) => !w)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <Heart
                  size={18}
                  className={
                    wishlist ? "fill-[#c47e8c] text-[#c47e8c]" : "text-[#9a7e7e]"
                  }
                />
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImage === idx
                        ? "border-[#c47e8c] scale-105 shadow-md"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-xs font-bold text-[#c47e8c] uppercase tracking-widest bg-[#f9dde5] px-3 py-1.5 rounded-full"
              >
                {categoryName}
              </span>
              <button className="w-9 h-9 rounded-full border border-[rgba(180,140,140,0.2)] flex items-center justify-center text-[#9a7e7e] hover:text-[#c47e8c] hover:border-[#c47e8c] transition-colors">
                <Share2 size={15} />
              </button>
            </div>

            <h1
              style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}
              className="text-4xl md:text-5xl text-[#3b2a2a] mb-4"
            >
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={16}
                    className={
                      s <= (product.rating ?? 4)
                        ? "fill-amber-400 text-amber-400"
                        : "text-[rgba(180,140,140,0.3)]"
                    }
                  />
                ))}
              </div>
              <span
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-sm text-[#9a7e7e]"
              >
                {product.rating ?? 4.8} · {product.reviewCount ?? REVIEWS.length} reviews
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-8">
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-4xl text-[#c47e8c]"
              >
                {price}
              </span>
              <span
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-sm text-[#9a7e7e] bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-full px-3 py-1"
              >
                Free shipping above ₹500
              </span>
            </div>

            {product.description && (
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-[#7a6060] leading-relaxed mb-8 text-sm"
              >
                {product.description}
              </p>
            )}

            <div className="mb-8">
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-xs font-bold text-[#3b2a2a] uppercase tracking-widest mb-3"
              >
                Customization Options
              </p>
              <div className="flex flex-wrap gap-2">
                {["Standard", "Custom Name", "Gift Wrap", "Express Delivery"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() =>
                      setSelectedOption(selectedOption === opt ? null : opt)
                    }
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className={`px-4 py-2 rounded-full text-sm border transition-all ${
                      selectedOption === opt
                        ? "bg-[#c47e8c] text-white border-[#c47e8c] shadow-md shadow-[#c47e8c]/20"
                        : "bg-white text-[#9a7e7e] border-[rgba(180,140,140,0.2)] hover:border-[#c47e8c] hover:text-[#c47e8c]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-5 mb-8">
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-xs font-bold text-[#3b2a2a] uppercase tracking-widest"
              >
                Quantity
              </p>
              <div className="flex items-center bg-white border border-[rgba(180,140,140,0.2)] rounded-full overflow-hidden shadow-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-[#9a7e7e] hover:text-[#c47e8c] hover:bg-[#fdf8f4] transition-colors text-lg font-bold"
                >
                  −
                </button>
                <span
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="w-10 text-center text-[#3b2a2a] font-semibold"
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-[#9a7e7e] hover:text-[#c47e8c] hover:bg-[#fdf8f4] transition-colors text-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-4 bg-[#3b2a2a] text-white rounded-2xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#2a1e1e] transition-colors shadow-lg shadow-[#3b2a2a]/20"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <AnimatePresence mode="wait">
                  {addedToCart ? (
                    <motion.span
                      key="done"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2 size={16} className="text-green-400" />
                      Added to Cart!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.button
                onClick={() => onCustomize(String(product.id))}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-4 bg-[#c47e8c] text-white rounded-2xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#b06a7a] transition-colors shadow-lg shadow-[#c47e8c]/25"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <Sparkles size={16} />
                Customize Now
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              {[
                { icon: Truck, label: "Free Delivery", sub: "On orders above ₹500" },
                { icon: ShieldCheck, label: "Secure Payment", sub: "100% protected" },
                { icon: RefreshCw, label: "Easy Returns", sub: "7-day policy" },
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="bg-white border border-[rgba(180,140,140,0.12)] rounded-2xl p-4 flex flex-col items-center text-center gap-2"
                >
                  <div className="w-9 h-9 bg-[#fdf8f4] rounded-xl flex items-center justify-center">
                    <Icon size={16} className="text-[#c47e8c]" />
                  </div>
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-[#3b2a2a] text-xs font-bold"
                  >
                    {label}
                  </p>
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-[#9a7e7e] text-[10px]"
                  >
                    {sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Product Details */}
            <div className="border-t border-[rgba(180,140,140,0.15)] pt-6 space-y-4">
              {[
                {
                  icon: Package,
                  title: "What's Included",
                  body: "Handcrafted product with premium materials. Gift-ready packaging. Personalization card included.",
                },
                {
                  icon: Sparkles,
                  title: "Handmade Quality",
                  body: "Each piece is individually crafted. Minor variations in color/design are part of the charm.",
                },
              ].map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-5 border border-[rgba(180,140,140,0.1)] flex gap-4"
                >
                  <div className="w-9 h-9 bg-[#fdf8f4] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={16} className="text-[#c47e8c]" />
                  </div>
                  <div>
                    <p
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-[#3b2a2a] text-sm font-bold mb-1"
                    >
                      {title}
                    </p>
                    <p
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-[#9a7e7e] text-xs leading-relaxed"
                    >
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-24 border-t border-[rgba(180,140,140,0.15)] pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase mb-3"
              >
                <span className="w-8 h-px bg-[#c47e8c]" />
                Customer Reviews
              </span>
              <h2
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-3xl md:text-4xl text-[#3b2a2a]"
              >
                What people are saying
              </h2>
            </div>
            <div className="flex items-center gap-3 bg-white border border-[rgba(180,140,140,0.15)] rounded-2xl px-5 py-4">
              <div>
                <p
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-4xl text-[#3b2a2a]"
                >
                  4.8
                </p>
                <div className="flex mt-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={12} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-[#9a7e7e] text-xs mt-1"
                >
                  {REVIEWS.length} reviews
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.12)] hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: r.color }}
                    >
                      {r.avatar}
                    </div>
                    <div>
                      <p
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="text-[#3b2a2a] font-bold text-sm"
                      >
                        {r.name}
                      </p>
                      <p
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="text-[#9a7e7e] text-xs"
                      >
                        {r.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={12}
                        className={
                          s <= r.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-[rgba(180,140,140,0.3)]"
                        }
                      />
                    ))}
                  </div>
                </div>
                <p
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-[#7a6060] text-sm leading-relaxed"
                >
                  "{r.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
