import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, ChevronDown, X, ChevronLeft, ChevronRight, Heart, Sparkles, Trophy, Flame, Star, BadgePercent, Truck, PackageCheck, Check, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { fetchProducts, type Product } from "../../service/productService";
import { fetchCategories, type Category } from "../../service/categoryService";
import { fetchWishlist, addToWishlist, removeFromWishlist } from "../../service/wishlistService";
import { isAuthenticated } from "../../service/authService";
import { handleImageError, handleImageLoad } from "../../utils/imageFallback";
import { Seo } from "./Seo";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Props {
  onCustomize: (id: string) => void;
}

const PAGE_SIZE = 12;

const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const TAG_FILTERS = [
  { key: "newarrival", label: "New Arrivals", icon: Sparkles },
  { key: "bestseller", label: "Best Sellers", icon: Trophy },
  { key: "trending", label: "Trending", icon: Flame },
  { key: "featured", label: "Featured", icon: Star },
];

function FilterToggle({ icon: Icon, label, active, onClick }: { icon: typeof Sparkles; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-colors duration-200 ${
        active
          ? "bg-[#f9dde5] border-[#c47e8c] text-[#3b2a2a]"
          : "bg-white border-[rgba(180,140,140,0.15)] text-[#9a7e7e] hover:border-[#c47e8c] hover:text-[#3b2a2a]"
      }`}
    >
      <span className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center transition-colors duration-200 ${active ? "bg-[#c47e8c] text-white" : "bg-[#fdf8f4] text-[#c47e8c]"}`}>
        <Icon size={15} />
      </span>
      <span className="flex-1 text-left text-sm font-medium">{label}</span>
      {active && <Check size={16} className="text-[#c47e8c] flex-shrink-0" />}
    </button>
  );
}

function placeholderImage(name: string) {
  return `https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80&sig=${encodeURIComponent(name)}`;
}

function primaryImageUrl(p: Product): string {
  if (!p.images || p.images.length === 0) return placeholderImage(p.name);
  const primary = p.images.find((img) => img.isPrimary) || p.images[0];
  return primary.imageUrl;
}

function sortedImageUrls(p: Product): string[] {
  if (!p.images || p.images.length === 0) return [placeholderImage(p.name)];
  return [...p.images]
    .sort((a, b) => (a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1))
    .map((img) => img.imageUrl);
}

// Categories/subcategories don't always have a slug in seed data — fall back
// to the numeric id so every entry still has a stable, URL-safe key.
function categoryKey(c: { id: number; slug: string | null }): string {
  return c.slug || String(c.id);
}

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export function Shop({ onCustomize }: Props) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const categorySlug = searchParams.get("category") || "";
  const subCategorySlug = searchParams.get("subcategory") || "";
  const searchQuery = searchParams.get("q") || "";
  const sortBy = searchParams.get("sort") || "default";
  const page = Number(searchParams.get("page") || "1");
  const activeTags = TAG_FILTERS.filter((t) => searchParams.get(t.key) === "true").map((t) => t.key);
  const onOffer = searchParams.get("offer") === "true";
  const freeShipping = searchParams.get("shipping") === "true";
  const inStock = searchParams.get("instock") === "true";

  const [search, setSearch] = useState(searchQuery);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState({ page: 1, limit: PAGE_SIZE, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  // Maps productId -> wishlist row id, so a card can call removeFromWishlist(rowId).
  const [wishlistMap, setWishlistMap] = useState<Record<number, number>>({});

  // Debounce the free-text search box into the URL param that drives fetching.
  useEffect(() => {
    const handle = setTimeout(() => {
      if (search !== searchQuery) {
        updateParams({ q: search || null, page: null });
      }
    }, 400);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch((err) => console.error("Failed to fetch categories:", err));
  }, []);

  useEffect(() => {
    if (!isAuthenticated()) return;
    fetchWishlist()
      .then((items) => {
        const map: Record<number, number> = {};
        items.forEach((i) => {
          map[i.productId] = i.id;
        });
        setWishlistMap(map);
      })
      .catch(() => {});
  }, []);

  async function toggleWishlist(product: Product) {
    if (!isAuthenticated()) {
      toast("Please sign in", { description: "Log in to save items to your wishlist." });
      navigate("/login");
      return;
    }
    const existingId = wishlistMap[product.id];
    try {
      if (existingId) {
        await removeFromWishlist(existingId);
        setWishlistMap((prev) => {
          const next = { ...prev };
          delete next[product.id];
          return next;
        });
      } else {
        const created = await addToWishlist(product.id);
        setWishlistMap((prev) => ({ ...prev, [product.id]: created.id }));
        toast.success("Added to wishlist");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update wishlist");
    }
  }

  const selectedCategory = useMemo(
    () => categories.find((c) => categoryKey(c) === categorySlug) || null,
    [categories, categorySlug]
  );

  const selectedSubCategory = useMemo(
    () => (selectedCategory?.subCategories || []).find((s) => categoryKey(s) === subCategorySlug) || null,
    [selectedCategory, subCategorySlug]
  );

  const seoTitle = useMemo(() => {
    if (searchQuery) return `Search results for "${searchQuery}" | Craftzone`;
    if (selectedSubCategory) return `${selectedSubCategory.name} | Craftzone`;
    if (selectedCategory) return `${selectedCategory.name} | Craftzone`;
    return "Shop All Crafts | Craftzone";
  }, [searchQuery, selectedCategory, selectedSubCategory]);

  const seoDescription = useMemo(() => {
    if (searchQuery) return `Browse Craftzone products matching "${searchQuery}" — handmade crafts from independent Indian sellers.`;
    if (selectedSubCategory) return `Shop handmade ${selectedSubCategory.name.toLowerCase()} from independent Indian craft sellers on Craftzone.`;
    if (selectedCategory) return `Shop handmade ${selectedCategory.name.toLowerCase()} from independent Indian craft sellers on Craftzone.`;
    return "Browse the full Craftzone collection of handmade crafts — floral hoodies, resin keychains, phone covers, crochet bouquets and more — from independent sellers across India.";
  }, [searchQuery, selectedCategory, selectedSubCategory]);

  // Canonical URL keeps only the filters that define a distinct, crawlable page
  // (category/subcategory) — search/sort/page are left out to avoid indexing
  // near-duplicate variations of the same listing.
  const canonicalPath = useMemo(() => {
    const params = new URLSearchParams();
    if (categorySlug) params.set("category", categorySlug);
    if (subCategorySlug) params.set("subcategory", subCategorySlug);
    const qs = params.toString();
    return qs ? `/shop?${qs}` : "/shop";
  }, [categorySlug, subCategorySlug]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const filters: Record<string, any> = {
      page,
      limit: PAGE_SIZE,
    };
    if (selectedCategory) filters.categoryId = selectedCategory.id;
    if (subCategorySlug && selectedCategory) {
      const sub = (selectedCategory.subCategories || []).find((s) => categoryKey(s) === subCategorySlug);
      if (sub) filters.subCategoryId = sub.id;
    }
    if (searchQuery) filters.search = searchQuery;
    if (priceRange[0] > 0) filters.minPrice = priceRange[0];
    if (priceRange[1] < 50000) filters.maxPrice = priceRange[1];
    if (activeTags.includes("newarrival")) filters.isNewArrival = true;
    if (activeTags.includes("bestseller")) filters.isBestSeller = true;
    if (activeTags.includes("trending")) filters.isTrending = true;
    if (activeTags.includes("featured")) filters.isFeatured = true;
    if (onOffer) filters.isOnOffer = true;
    if (freeShipping) filters.freeShipping = true;
    if (inStock) filters.inStock = true;

    fetchProducts(filters)
      .then((data) => {
        if (cancelled) return;
        let list = data.products;
        if (sortBy === "price-asc") list = [...list].sort((a, b) => Number(a.basePrice) - Number(b.basePrice));
        if (sortBy === "price-desc") list = [...list].sort((a, b) => Number(b.basePrice) - Number(a.basePrice));
        setProducts(list);
        setPagination(data.pagination);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to fetch products:", err);
        setError(err.message || "Failed to load products");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, subCategorySlug, searchQuery, sortBy, page, priceRange, activeTags.join(","), onOffer, freeShipping, inStock]);

  function updateParams(patch: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    });
    setSearchParams(next);
  }

  function selectCategory(slug: string | null) {
    updateParams({ category: slug, subcategory: null, page: null });
  }

  function selectSubCategory(slug: string | null) {
    updateParams({ subcategory: slug, page: null });
  }

  function toggleFlag(key: string, value: boolean) {
    updateParams({ [key]: value ? "true" : null, page: null });
  }

  function clearFilters() {
    setSearch("");
    setPriceRange([0, 50000]);
    setSearchParams({});
  }

  const hasFilters = !!(
    categorySlug || subCategorySlug || searchQuery || sortBy !== "default" ||
    priceRange[0] > 0 || priceRange[1] < 50000 ||
    activeTags.length > 0 || onOffer || freeShipping || inStock
  );

  return (
    <div className="min-h-screen bg-[#fdf8f4] pt-16">
      <Seo title={seoTitle} description={seoDescription} path={canonicalPath} />
      {/* Shop hero banner */}
      <div className="relative bg-[#3b2a2a] py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#c47e8c] blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#9b72bc] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c47e8c] text-sm tracking-widest uppercase mb-2 font-bold">
                ✦ Handmade with love
              </p>
              <h1 style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }} className="text-4xl md:text-5xl text-white mb-2">
                The Collection
              </h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e]">
                {pagination.total} curated handcrafted pieces from Craftzone sellers
              </p>
            </div>

            {/* Search Top Bar */}
            <div className="relative w-full md:w-80">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c9a8b0]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search collection..."
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="w-full pl-12 pr-4 py-3.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white text-sm placeholder:text-[#c9a8b0] outline-none focus:bg-white/20 transition-all"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c9a8b0] hover:text-white">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-10">

        {/* Left Sidebar: refine filters (category/subcategory is picked from the Shop nav dropdown) */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-10">
          <div className="flex items-center justify-between">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl text-[#3b2a2a]">
              Filters
            </h2>
            <button
              onClick={clearFilters}
              disabled={!hasFilters}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#c47e8c] hover:text-[#b06a7a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-[#c47e8c]"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>

          {(selectedCategory || selectedSubCategory) && (
            <div>
              <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-3">
                Browsing
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 bg-[#f9dde5] text-[#c47e8c] rounded-full text-xs font-medium">
                    {selectedCategory.name}
                    <button onClick={() => selectCategory(null)} className="hover:text-[#3b2a2a]">
                      <X size={12} />
                    </button>
                  </span>
                )}
                {selectedSubCategory && (
                  <span className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 bg-[#f9dde5] text-[#c47e8c] rounded-full text-xs font-medium">
                    {selectedSubCategory.name}
                    <button onClick={() => selectSubCategory(null)} className="hover:text-[#3b2a2a]">
                      <X size={12} />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Highlights */}
          <div>
            <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-4">
              Highlights
            </h3>
            <div className="space-y-2">
              {TAG_FILTERS.map((tag) => (
                <FilterToggle
                  key={tag.key}
                  icon={tag.icon}
                  label={tag.label}
                  active={activeTags.includes(tag.key)}
                  onClick={() => toggleFlag(tag.key, !activeTags.includes(tag.key))}
                />
              ))}
            </div>
          </div>

          <div className="w-full h-px bg-[rgba(180,140,140,0.15)]"></div>

          {/* Offers & Shipping */}
          <div>
            <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-4">
              Offers & Shipping
            </h3>
            <div className="space-y-2">
              <FilterToggle icon={BadgePercent} label="On Offer" active={onOffer} onClick={() => toggleFlag("offer", !onOffer)} />
              <FilterToggle icon={Truck} label="Free Shipping" active={freeShipping} onClick={() => toggleFlag("shipping", !freeShipping)} />
              <FilterToggle icon={PackageCheck} label="In Stock Only" active={inStock} onClick={() => toggleFlag("instock", !inStock)} />
            </div>
          </div>

          <div className="w-full h-px bg-[rgba(180,140,140,0.15)]"></div>

          {/* Price Range */}
          <div>
            <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-5 flex items-center justify-between">
              Price Range <ChevronDown size={16} className="text-[#9a7e7e]" />
            </h3>
            <div className="px-2">
              <input
                type="range"
                min="0"
                max={50000}
                step={100}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value, 10)])}
                className="w-full h-1 bg-[rgba(180,140,140,0.2)] rounded-lg appearance-none cursor-pointer accent-[#c47e8c]"
              />
              <div className="flex justify-between text-xs text-[#9a7e7e] mt-4 font-medium">
                <span>₹0</span>
                <span>₹{priceRange[1].toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Product Grid */}
        <div className="flex-1">

          <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
            <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm font-medium">
              Showing <span className="text-[#3b2a2a] font-bold">{products.length}</span> of{" "}
              <span className="text-[#3b2a2a] font-bold">{pagination.total}</span> results
            </p>

            <div className="flex items-center gap-3">
              <span className="text-sm text-[#9a7e7e] hidden sm:block">Sort by:</span>
              <Select value={sortBy} onValueChange={(v) => updateParams({ sort: v === "default" ? null : v, page: null })}>
                <SelectTrigger className="w-[190px] rounded-full bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
              {error}
            </div>
          )}

          <AnimatePresence mode="wait">
            {loading ? (
              <div className="text-center py-32">
                <p className="text-lg text-[#9a7e7e] animate-pulse">Loading amazing crafts…</p>
              </div>
            ) : products.length > 0 ? (
              <motion.div
                key={categorySlug + subCategorySlug + searchQuery + sortBy + page}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {products.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <ProductGridCard
                      product={product}
                      isWishlisted={!!wishlistMap[product.id]}
                      onToggleWishlist={() => toggleWishlist(product)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-32 bg-white rounded-3xl border border-[rgba(180,140,140,0.15)]"
              >
                <span className="text-6xl block mb-6">🌸</span>
                <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] text-2xl mb-3">
                  No products found
                </p>
                <p className="text-[#9a7e7e] text-sm mb-8 max-w-sm mx-auto">
                  We couldn't find anything matching your current filters. Try adjusting them.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-[#fdf8f4] text-[#c47e8c] border border-[#c47e8c] rounded-full text-sm hover:bg-[#f6ede6] transition-colors font-medium"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pagination */}
          {!loading && pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                onClick={() => updateParams({ page: String(Math.max(1, page - 1)) })}
                disabled={page <= 1}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(180,140,140,0.25)] text-[#9a7e7e] hover:border-[#c47e8c] hover:text-[#c47e8c] disabled:opacity-30 disabled:hover:border-[rgba(180,140,140,0.25)] disabled:hover:text-[#9a7e7e] transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => updateParams({ page: String(p) })}
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    p === page
                      ? "bg-[#c47e8c] text-white"
                      : "border border-[rgba(180,140,140,0.25)] text-[#9a7e7e] hover:border-[#c47e8c] hover:text-[#c47e8c]"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => updateParams({ page: String(Math.min(pagination.totalPages, page + 1)) })}
                disabled={page >= pagination.totalPages}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(180,140,140,0.25)] text-[#9a7e7e] hover:border-[#c47e8c] hover:text-[#c47e8c] disabled:opacity-30 disabled:hover:border-[rgba(180,140,140,0.25)] disabled:hover:text-[#9a7e7e] transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* Bottom Custom CTA */}
          <div className="mt-20 p-10 bg-gradient-to-br from-[#3b2a2a] to-[#2a1e1e] rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-[#3b2a2a]/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#c47e8c] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>

            <div className="relative z-10 text-left">
              <span className="inline-block px-3 py-1 bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">Bespoke Service</span>
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-3xl md:text-4xl mb-4">
                Bring your vision to life.
              </h3>
              <p className="text-[#9a7e7e] text-sm max-w-md leading-relaxed">
                Can't find exactly what you're looking for? Open our interactive 3D studio and design your own masterpiece from scratch.
              </p>
            </div>

            <div className="relative z-10 shrink-0 w-full md:w-auto">
              <button
                onClick={() => onCustomize("hoodie")}
                className="w-full md:w-auto px-8 py-4 bg-white text-[#3b2a2a] rounded-full font-bold hover:bg-[#fdf8f4] transition-colors shadow-xl"
              >
                Open Studio →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductGridCard({
  product,
  isWishlisted,
  onToggleWishlist,
}: {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}) {
  const images = sortedImageUrls(product);
  const [activeImage, setActiveImage] = useState(0);
  const price = product.isOnOffer && product.discountedPrice ? product.discountedPrice : product.basePrice;
  const tag = product.isTrending
    ? "Trending"
    : product.isBestSeller
    ? "Best Seller"
    : product.isNewArrival
    ? "New"
    : product.isFeatured
    ? "Featured"
    : null;
  const outOfStock = product.stockQuantity <= 0;

  return (
    <Link to={`/product/${product.slug}`} className="block group">
      <div className="h-full bg-white rounded-3xl overflow-hidden border border-[rgba(180,140,140,0.12)] flex flex-col hover:shadow-xl hover:shadow-[#c47e8c]/10 transition-shadow duration-300">
        <div className="relative h-56 overflow-hidden flex-shrink-0">
          <img
            src={images[activeImage]}
            alt={product.name}
            onError={handleImageError}
            onLoad={handleImageLoad}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveImage((i) => (i === 0 ? images.length - 1 : i - 1));
                }}
                title="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/80 text-[#3b2a2a] opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveImage((i) => (i === images.length - 1 ? 0 : i + 1));
                }}
                title="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/80 text-[#3b2a2a] opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
              >
                <ChevronRight size={15} />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1">
                {images.map((_, i) => (
                  <span
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${i === activeImage ? "bg-white" : "bg-white/50"}`}
                  />
                ))}
              </div>
            </>
          )}
          {tag && (
            <Badge className="absolute top-3 left-3 bg-[#c47e8c] text-white border-transparent">
              {tag}
            </Badge>
          )}
          {outOfStock && (
            <Badge variant="secondary" className="absolute top-3 right-3">
              Out of stock
            </Badge>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist();
            }}
            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`absolute ${outOfStock ? "top-12" : "top-3"} right-3 w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
              isWishlisted ? "bg-[#c47e8c] text-white" : "bg-white/90 text-[#9a7e7e] hover:text-[#c47e8c]"
            }`}
          >
            <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="flex flex-col flex-1 p-5">
          <p className="text-[10px] uppercase tracking-wider text-[#c9a8b0] mb-1">
            {product.category?.name || "Handmade Crafts"}
          </p>
          <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-2">
            {product.name}
          </h3>
          <p className="mb-4 flex-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-lg text-[#c47e8c]">{formatPrice(price)}</span>
            {product.isOnOffer && product.discountedPrice && (
              <span className="ml-2 text-xs text-[#9a7e7e] line-through">{formatPrice(product.basePrice)}</span>
            )}
          </p>
          <span className="w-full text-center py-2.5 bg-[#c47e8c] text-white rounded-2xl text-sm group-hover:bg-[#b06a7a] transition-colors duration-200">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
