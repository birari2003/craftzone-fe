import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ProductCard3D, type Product3D } from "./ProductCard3D";
import { fetchProducts, type Product } from "../../service/productService";
import { fetchCategories, type Category } from "../../service/categoryService";

interface Props {
  onCustomize: (id: string) => void;
  onViewAll: () => void;
}

// Categories/subcategories don't always have a slug in seed data — fall back
// to the numeric id so every entry still has a stable, URL-safe key. Mirrors
// the same helper in Shop.tsx, whose useSearchParams contract this must match.
function categoryKey(c: { id: number; slug: string | null }): string {
  return c.slug || String(c.id);
}

function categoryEmoji(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("resin")) return "🧿";
  if (n.includes("phone")) return "📱";
  if (n.includes("hoodie") || n.includes("apparel") || n.includes("cloth")) return "👕";
  if (n.includes("frame")) return "🖼️";
  if (n.includes("bouquet") || n.includes("floral") || n.includes("flower")) return "💐";
  if (n.includes("pottery") || n.includes("ceramic") || n.includes("mug")) return "🏺";
  if (n.includes("jewel")) return "💍";
  if (n.includes("candle")) return "🕯️";
  if (n.includes("keychain")) return "🔑";
  if (n.includes("crochet") || n.includes("knit")) return "🧶";
  return "🎁";
}

function placeholderImage(name: string) {
  return `https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80&sig=${encodeURIComponent(name)}`;
}

function primaryImageUrl(p: Product): string {
  if (!p.images || p.images.length === 0) return placeholderImage(p.name);
  const primary = p.images.find((img) => img.isPrimary) || p.images[0];
  return primary.imageUrl;
}

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function toCard(product: Product, tag: string): Product3D {
  const price = product.isOnOffer && product.discountedPrice ? product.discountedPrice : product.basePrice;
  const chips = [product.category?.name, product.subCategory?.name, product.freeShipping ? "Free Shipping" : null].filter(
    (v): v is string => Boolean(v)
  );
  return {
    id: product.slug,
    name: product.name,
    emoji: "✨",
    price: `From ${formatPrice(price)}`,
    tag,
    tagColor: "#f9dde5",
    tagText: "#c47e8c",
    img: primaryImageUrl(product),
    desc: product.description || "Handcrafted with care by an independent Craftzone seller.",
    options: chips.length > 0 ? chips.slice(0, 3) : ["Handmade"],
    category: product.category?.name || "Handmade Crafts",
  };
}

// Try progressively broader tiers so the section is never empty just
// because sellers haven't flagged anything as featured yet.
const PRODUCT_TIERS: { filters: Record<string, boolean>; tag: string }[] = [
  { filters: { isFeatured: true }, tag: "Featured" },
  { filters: { isTrending: true }, tag: "Trending 🔥" },
  { filters: { isBestSeller: true }, tag: "Best Seller" },
  { filters: {}, tag: "New" },
];

export function Products({ onViewAll }: Props) {
  const [cards, setCards] = useState<Product3D[] | null>(null);
  const [productsFailed, setProductsFailed] = useState(false);

  const [categories, setCategories] = useState<Category[] | null>(null);
  const [categoriesFailed, setCategoriesFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      for (const tier of PRODUCT_TIERS) {
        try {
          const data = await fetchProducts({ ...tier.filters, limit: 3 });
          if (cancelled) return;
          if (data.products.length > 0) {
            setCards(data.products.map((p) => toCard(p, tier.tag)));
            return;
          }
        } catch (err) {
          console.error("Failed to fetch featured products:", err);
          if (!cancelled) setProductsFailed(true);
          return;
        }
      }
      if (!cancelled) setCards([]);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchCategories()
      .then((data) => {
        if (cancelled) return;
        setCategories(data.filter((c) => c.status === "active"));
      })
      .catch((err) => {
        console.error("Failed to fetch categories:", err);
        if (!cancelled) setCategoriesFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const quickLinkCategories = useMemo(() => (categories || []).slice(0, 6), [categories]);

  const productsLoading = cards === null && !productsFailed;
  const categoriesLoading = categories === null && !categoriesFailed;

  return (
    <section id="products" className="py-24 bg-[#fff9f6]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-2 text-[#c47e8c] text-sm tracking-widest uppercase"
            >
              <span className="w-8 h-px bg-[#c47e8c]" />
              Featured Products
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
              className="text-4xl md:text-5xl text-[#3b2a2a] mt-4"
            >
              Trending handmade
              <br />
              <em className="text-[#c47e8c] not-italic">right now 🔥</em>
            </h2>
          </div>
          <button
            onClick={onViewAll}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="flex-shrink-0 px-6 py-3 border border-[#c47e8c] text-[#c47e8c] rounded-full text-sm hover:bg-[#c47e8c] hover:text-white transition-all duration-200"
          >
            View All Products →
          </button>
        </div>

        {/* Real product cards, pulled from the live catalog */}
        {productsLoading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[420px] rounded-3xl bg-white border border-[rgba(180,140,140,0.1)] animate-pulse" />
            ))}
          </div>
        )}

        {!productsLoading && productsFailed && (
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm mb-8">
            Couldn't load featured products right now — check back soon, or browse the full shop.
          </p>
        )}

        {!productsLoading && !productsFailed && cards && cards.length === 0 && (
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm mb-8">
            New handmade pieces are on their way — check back soon!
          </p>
        )}

        {!productsLoading && cards && cards.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {cards.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <ProductCard3D product={product} to={`/product/${product.id}`} ctaLabel="View Product →" />
              </motion.div>
            ))}
          </div>
        )}

        {/* Category quick-links, pulled from the live catalog */}
        {/* {categoriesLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-[92px] rounded-2xl bg-white border border-[rgba(180,140,140,0.1)] animate-pulse" />
            ))}
          </div>
        )} */}

        {/* {!categoriesLoading && !categoriesFailed && quickLinkCategories.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickLinkCategories.map((c) => (
              <motion.div key={c.id} whileHover={{ y: -4 }}>
                <Link
                  to={`/shop?category=${encodeURIComponent(categoryKey(c))}`}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="bg-white rounded-2xl py-5 flex flex-col items-center gap-2 border border-[rgba(180,140,140,0.1)] hover:border-[#c47e8c] hover:shadow-lg hover:shadow-[#c47e8c]/10 transition-all duration-300"
                >
                  <span className="text-3xl">{categoryEmoji(c.name)}</span>
                  <span className="text-[#9a7e7e] text-sm text-center px-2">{c.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        )} */}
      </div>
    </section>
  );
}
