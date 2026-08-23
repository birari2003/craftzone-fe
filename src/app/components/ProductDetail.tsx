import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Truck, RotateCcw, Wallet, ShoppingBag, Store, ChevronLeft, Heart, Star, Trash2, Mail, Phone, BadgeCheck } from "lucide-react";
import { fetchProductBySlug, type Product, type ProductVariant } from "../../service/productService";
import { addCartItem, type Cart } from "../../service/cartService";
import { CartDrawer } from "./CartDrawer";
import { isAuthenticated, getUser } from "../../service/authService";
import { fetchWishlist, addToWishlist, removeFromWishlist } from "../../service/wishlistService";
import { fetchProductReviews, addReview, deleteReview, type Review } from "../../service/reviewService";
import { Seo, SITE_URL } from "./Seo";
import { handleImageError, handleImageLoad } from "../../utils/imageFallback";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function placeholderImage(name: string) {
  return `https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=80&sig=${encodeURIComponent(name)}`;
}

function ZoomImage({ src, alt }: { src: string | undefined; alt: string }) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x, y });
  }

  return (
    <div
      className="rounded-3xl overflow-hidden bg-white border border-[rgba(180,140,140,0.15)] aspect-square mb-4 cursor-zoom-in"
      onMouseEnter={() => setZoomed(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setZoomed(false)}
    >
      <img
        src={src}
        alt={alt}
        onError={handleImageError}
        onLoad={handleImageLoad}
        className="w-full h-full object-cover"
        style={{
          transform: zoomed ? "scale(2.2)" : "scale(1)",
          transformOrigin: `${origin.x}% ${origin.y}%`,
          transition: zoomed ? "transform 0.1s ease-out" : "transform 0.3s ease-out",
        }}
      />
    </div>
  );
}

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [drawerCart, setDrawerCart] = useState<Cart | null>(null);
  const [justAddedItemId, setJustAddedItemId] = useState<number | null>(null);

  const [wishlistItemId, setWishlistItemId] = useState<number | null>(null);
  const [wishlistBusy, setWishlistBusy] = useState(false);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewCount, setReviewCount] = useState(0);
  const [averageRating, setAverageRating] = useState<number | null>(null);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewGateMessage, setReviewGateMessage] = useState<string | null>(null);
  const [deletingReview, setDeletingReview] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveImage(0);
    setSelectedVariants({});

    fetchProductBySlug(slug)
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        // Default-select the first active variant in each variant group.
        const defaults: Record<string, string> = {};
        (data.variants || []).forEach((v) => {
          if (!defaults[v.variantType] && v.isActive) {
            defaults[v.variantType] = v.variantValue;
          }
        });
        setSelectedVariants(defaults);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || "Product not found");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Reviews are keyed off the product id, and the wishlist membership check only
  // makes sense once we know it and the user is logged in.
  useEffect(() => {
    if (!product) return;
    let cancelled = false;
    setReviewsLoading(true);
    setReviewGateMessage(null);
    fetchProductReviews(product.id)
      .then((data) => {
        if (cancelled) return;
        setReviews(data.reviews);
        setReviewCount(data.count);
        setAverageRating(data.averageRating);
      })
      .catch((err) => {
        if (!cancelled) console.error("Failed to fetch reviews:", err);
      })
      .finally(() => {
        if (!cancelled) setReviewsLoading(false);
      });

    if (isAuthenticated()) {
      fetchWishlist()
        .then((items) => {
          if (cancelled) return;
          const existing = items.find((i) => i.productId === product.id);
          setWishlistItemId(existing ? existing.id : null);
        })
        .catch(() => {});
    } else {
      setWishlistItemId(null);
    }

    return () => {
      cancelled = true;
    };
  }, [product?.id]);

  const currentUser = getUser();
  const myReview = currentUser ? reviews.find((r) => r.customerId === currentUser.id) : undefined;

  async function handleToggleWishlist() {
    if (!product) return;
    if (!isAuthenticated()) {
      toast("Please sign in", { description: "Log in to save items to your wishlist." });
      navigate("/login");
      return;
    }
    setWishlistBusy(true);
    try {
      if (wishlistItemId) {
        await removeFromWishlist(wishlistItemId);
        setWishlistItemId(null);
      } else {
        const created = await addToWishlist(product.id);
        setWishlistItemId(created.id);
        toast.success("Added to wishlist");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update wishlist");
    } finally {
      setWishlistBusy(false);
    }
  }

  async function handleSubmitReview() {
    if (!product) return;
    if (!isAuthenticated()) {
      toast("Please sign in", { description: "Log in to write a review." });
      navigate("/login");
      return;
    }
    if (reviewRating < 1) {
      toast.error("Please select a star rating.");
      return;
    }
    setSubmittingReview(true);
    setReviewGateMessage(null);
    try {
      const created = await addReview(product.id, reviewRating, reviewComment.trim() || undefined);
      setReviews((prev) => {
        const updated = [created, ...prev];
        setAverageRating(updated.reduce((sum, r) => sum + r.rating, 0) / updated.length);
        return updated;
      });
      setReviewCount((c) => c + 1);
      setReviewRating(0);
      setReviewComment("");
      toast.success("Thanks for your review!");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not submit your review";
      if (message.toLowerCase().includes("delivered") || message.toLowerCase().includes("order")) {
        setReviewGateMessage("You can review this product after it's delivered to you.");
      } else {
        toast.error(message);
      }
    } finally {
      setSubmittingReview(false);
    }
  }

  async function handleDeleteReview() {
    if (!myReview) return;
    setDeletingReview(true);
    try {
      await deleteReview(myReview.id);
      setReviews((prev) => {
        const updated = prev.filter((r) => r.id !== myReview.id);
        setAverageRating(updated.length > 0 ? updated.reduce((sum, r) => sum + r.rating, 0) / updated.length : null);
        return updated;
      });
      setReviewCount((c) => Math.max(0, c - 1));
      toast.success("Review removed");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not remove your review");
    } finally {
      setDeletingReview(false);
    }
  }

  const seoDescription = useMemo(() => {
    if (!product) return undefined;
    const source =
      product.description?.trim() ||
      (product.highlights && product.highlights.length > 0 ? product.highlights.join(". ") : "") ||
      `${product.name} — handmade by ${product.seller?.name || "an independent Craftzone seller"}.`;
    if (source.length <= 157) return source;
    return `${source.slice(0, 157).trimEnd()}...`;
  }, [product]);

  const productJsonLd = useMemo(() => {
    if (!product) return null;
    const images = (product.images && product.images.length > 0 ? product.images : []).map((img) => img.imageUrl);
    const price = product.isOnOffer && product.discountedPrice ? product.discountedPrice : product.basePrice;
    const availability =
      product.stockQuantity > 0 && product.productStatus !== "out_of_stock"
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock";

    const jsonLd: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description || undefined,
      image: images.length > 0 ? images : undefined,
      sku: product.sku || undefined,
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/product/${product.slug}`,
        price,
        priceCurrency: "INR",
        availability,
      },
    };
    if (reviewCount > 0 && averageRating != null) {
      jsonLd.aggregateRating = {
        "@type": "AggregateRating",
        ratingValue: averageRating,
        reviewCount,
      };
    }
    return jsonLd;
  }, [product, reviewCount, averageRating]);

  const variantGroups = useMemo(() => {
    if (!product) return [] as { type: string; options: ProductVariant[] }[];
    const groups = new Map<string, ProductVariant[]>();
    for (const v of product.variants || []) {
      if (!groups.has(v.variantType)) groups.set(v.variantType, []);
      groups.get(v.variantType)!.push(v);
    }
    return Array.from(groups.entries()).map(([type, options]) => ({ type, options }));
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] pt-32 pb-24 text-center">
        <p className="text-lg text-[#9a7e7e] animate-pulse">Loading product…</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] pt-32 pb-24 text-center px-6">
        <span className="text-6xl block mb-6">🌸</span>
        <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] text-2xl mb-3">
          Product not found
        </p>
        <p className="text-[#9a7e7e] text-sm mb-8">{error || "This product may have been removed."}</p>
        <Link to="/shop" className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors font-medium">
          Back to Shop
        </Link>
      </div>
    );
  }

  const images = product.images && product.images.length > 0
    ? [...product.images].sort((a, b) => (a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1))
    : [{ id: 0, imageUrl: placeholderImage(product.name), isPrimary: true, sortOrder: 0 }];

  const inStock = product.stockQuantity > 0;
  const hasDiscount = product.isOnOffer && !!product.discountedPrice;

  function selectVariant(type: string, value: string) {
    setSelectedVariants((prev) => ({ ...prev, [type]: value }));
  }

  const allVariantsSelected = variantGroups.every((g) => !!selectedVariants[g.type]);
  // Each variant row is a single type/value pair (not a multi-attribute combo), so the
  // "selected" variant is whichever row matches the value currently chosen for its own type.
  const selectedVariant: ProductVariant | undefined = (product.variants || []).find(
    (v) => selectedVariants[v.variantType] === v.variantValue
  );

  async function handleAddToCart() {
    if (!isAuthenticated()) {
      toast("Please sign in", { description: "Log in to add items to your cart." });
      navigate("/login");
      return;
    }
    if (variantGroups.length > 0 && (!allVariantsSelected || !selectedVariant)) {
      toast.error("Please select an option before adding to cart.");
      return;
    }
    setAddingToCart(true);
    try {
      const cart = await addCartItem({
        productId: product.id,
        productVariantId: selectedVariant?.id,
        quantity: 1,
      });
      window.dispatchEvent(new Event("cart:updated"));
      const addedItem = cart.items.find(
        (i) => i.productId === product.id && i.productVariantId === (selectedVariant?.id ?? null)
      );
      setDrawerCart(cart);
      setJustAddedItemId(addedItem?.id ?? null);
      setCartDrawerOpen(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add to cart");
    } finally {
      setAddingToCart(false);
    }
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="min-h-screen bg-[#fdf8f4] pt-24 pb-24">
      <Seo
        title={`${product.name} | Craftzone`}
        description={seoDescription}
        path={`/product/${product.slug}`}
        ogType="product"
        ogImage={images[0]?.imageUrl}
        jsonLd={productJsonLd || undefined}
      />
      <div className="max-w-6xl mx-auto px-6">
        <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-[#9a7e7e] hover:text-[#c47e8c] transition-colors mb-8">
          <ChevronLeft size={16} /> Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            <ZoomImage src={images[activeImage]?.imageUrl} alt={product.name} />
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${
                      i === activeImage ? "border-[#c47e8c]" : "border-transparent hover:border-[rgba(180,140,140,0.3)]"
                    }`}
                  >
                    <img
                      src={img.imageUrl}
                      alt={`${product.name} ${i + 1}`}
                      onError={handleImageError}
                      onLoad={handleImageLoad}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            {product.category?.name && (
              <p className="text-xs uppercase tracking-wider text-[#c9a8b0] mb-2">
                {product.category.name}
                {product.subCategory?.name ? ` / ${product.subCategory.name}` : ""}
              </p>
            )}
            <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#3b2a2a] mb-4">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl text-[#c47e8c]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {formatPrice(hasDiscount ? product.discountedPrice! : product.basePrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-[#9a7e7e] line-through">{formatPrice(product.basePrice)}</span>
                  <Badge className="bg-green-100 text-green-800 border-transparent">{Math.round(Number(product.discountPercent))}% off</Badge>
                </>
              )}
            </div>

            <div className="mb-6">
              {inStock ? (
                <Badge className="bg-green-100 text-green-800 border-transparent">In Stock ({product.stockQuantity} available)</Badge>
              ) : (
                <Badge variant="secondary">Out of Stock</Badge>
              )}
            </div>

            {/* Variant selectors */}
            {variantGroups.length > 0 && (
              <div className="space-y-4 mb-6">
                {variantGroups.map((group) => (
                  <div key={group.type}>
                    <p className="text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-2">
                      {group.type}
                      {selectedVariants[group.type] ? `: ${selectedVariants[group.type]}` : ""}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.options.map((opt) => {
                        const disabled = !opt.isActive || opt.stockQuantity <= 0;
                        const active = selectedVariants[group.type] === opt.variantValue;
                        return (
                          <button
                            key={opt.id}
                            disabled={disabled}
                            onClick={() => selectVariant(group.type, opt.variantValue)}
                            className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                              disabled
                                ? "border-[rgba(180,140,140,0.15)] text-[#c9b8b8] bg-[#fdf8f4] cursor-not-allowed line-through"
                                : active
                                ? "border-[#c47e8c] bg-[#c47e8c] text-white"
                                : "border-[rgba(180,140,140,0.3)] text-[#3b2a2a] hover:border-[#c47e8c]"
                            }`}
                          >
                            {opt.variantValue}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add to cart + wishlist */}
            <div className="flex gap-3">
              {variantGroups.length > 0 && !allVariantsSelected ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-block flex-1">
                      <Button
                        disabled
                        className="w-full py-6 rounded-full bg-[#c47e8c] hover:bg-[#b06a7a] text-white text-sm font-medium"
                      >
                        <ShoppingBag size={16} className="mr-2" />
                        Add to Cart
                      </Button>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>Select an option to continue</TooltipContent>
                </Tooltip>
              ) : (
                <Button
                  onClick={handleAddToCart}
                  disabled={!inStock || addingToCart}
                  className="flex-1 py-6 rounded-full bg-[#c47e8c] hover:bg-[#b06a7a] text-white text-sm font-medium"
                >
                  <ShoppingBag size={16} className="mr-2" />
                  {!inStock ? "Out of Stock" : addingToCart ? "Adding…" : "Add to Cart"}
                </Button>
              )}
              <button
                onClick={handleToggleWishlist}
                disabled={wishlistBusy}
                title={wishlistItemId ? "Remove from wishlist" : "Add to wishlist"}
                className={`w-14 flex-shrink-0 rounded-full border flex items-center justify-center transition-colors disabled:opacity-50 ${
                  wishlistItemId
                    ? "bg-[#c47e8c] border-[#c47e8c] text-white"
                    : "border-[rgba(180,140,140,0.3)] text-[#9a7e7e] hover:border-[#c47e8c] hover:text-[#c47e8c]"
                }`}
              >
                <Heart size={18} fill={wishlistItemId ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Delivery / COD / Return badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
              <InfoPill icon={<Truck size={16} />} label={product.freeShipping ? "Free Shipping" : product.shippingCharge ? `Shipping ${formatPrice(product.shippingCharge)}` : "Shipping calculated at checkout"} />
              <InfoPill icon={<Wallet size={16} />} label={product.cashOnDeliveryAvailable ? "Cash on Delivery" : "COD not available"} muted={!product.cashOnDeliveryAvailable} />
              <InfoPill icon={<RotateCcw size={16} />} label={product.returnAvailable ? `${product.returnWindowDays ?? 7}-day returns` : "No returns"} muted={!product.returnAvailable} />
            </div>
            {product.deliveryTimeDays && (
              <p className="text-xs text-[#9a7e7e] mt-2">Estimated delivery in {product.deliveryTimeDays} day{product.deliveryTimeDays === 1 ? "" : "s"}.</p>
            )}

            <Separator className="my-8" />

            {product.highlights && product.highlights.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-3">Highlights</h3>
                <ul className="space-y-2">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#5c4646]">
                      <span className="text-[#c47e8c] mt-1">●</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.description && (
              <div>
                <h3 className="text-sm font-bold text-[#3b2a2a] uppercase tracking-wider mb-3">Description</h3>
                <p className="text-sm text-[#5c4646] leading-relaxed whitespace-pre-line">{product.description}</p>
              </div>
            )}

            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-[#9a7e7e]">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Seller info */}
        {product.seller?.name && (
          <div className="mt-12 max-w-3xl bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] p-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-14 h-14 rounded-full bg-[#f9dde5] text-[#c47e8c] flex items-center justify-center text-xl font-semibold shrink-0" style={{ fontFamily: "'Playfair Display', serif" }}>
                {product.seller.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-[#c9a8b0] mb-1">Sold by</p>
                <div className="flex items-center gap-1.5">
                  <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-lg text-[#3b2a2a] truncate">
                    {product.seller.name}
                  </h3>
                  <BadgeCheck size={16} className="text-[#4a9e72] shrink-0" />
                </div>
                <p className="text-sm text-[#9a7e7e] flex items-center gap-1.5 mt-0.5">
                  <Store size={13} /> Independent Craftzone artisan
                </p>
                {product.seller.phone && (
                  <p className="text-sm text-[#5c4646] flex items-center gap-1.5 mt-1">
                    <Phone size={13} className="text-[#c47e8c]" /> {product.seller.phone}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              {product.seller.phone && (
                <a
                  href={`tel:${product.seller.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#c47e8c] text-[#c47e8c] text-sm font-medium hover:bg-[#c47e8c] hover:text-white transition-colors"
                >
                  <Phone size={15} />
                  Call Seller
                </a>
              )}
              {product.seller.email && (
                <a
                  href={`mailto:${product.seller.email}?subject=${encodeURIComponent(`Question about "${product.name}"`)}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#c47e8c] text-white text-sm font-medium hover:bg-[#b06a7a] transition-colors"
                >
                  <Mail size={15} />
                  Contact Seller
                </a>
              )}
            </div>
          </div>
        )}

        {/* Reviews */}
        <div className="mt-16 max-w-3xl">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl md:text-3xl text-[#3b2a2a] mb-2">
            Reviews
          </h2>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center gap-1 text-[#c47e8c]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={18} fill={averageRating && n <= Math.round(averageRating) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-sm text-[#5c4646] font-medium">
              {averageRating ? averageRating.toFixed(1) : "No ratings yet"}
            </span>
            <span className="text-sm text-[#9a7e7e]">
              ({reviewCount} review{reviewCount === 1 ? "" : "s"})
            </span>
          </div>

          {/* Write / view own review */}
          {isAuthenticated() && !reviewsLoading && (
            myReview ? (
              <div className="bg-white rounded-2xl border border-[rgba(180,140,140,0.15)] p-5 mb-8">
                <p className="text-xs uppercase tracking-wider text-[#c47e8c] font-semibold mb-2">Your review</p>
                <ReviewCard review={myReview} />
                <button
                  onClick={handleDeleteReview}
                  disabled={deletingReview}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 disabled:opacity-50"
                >
                  <Trash2 size={13} /> {deletingReview ? "Removing…" : "Delete review"}
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[rgba(180,140,140,0.15)] p-5 mb-8">
                <p className="text-sm font-semibold text-[#3b2a2a] mb-3">Write a review</p>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} onClick={() => setReviewRating(n)} className="text-[#c47e8c]">
                      <Star size={22} fill={n <= reviewRating ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your thoughts about this product (optional)"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-sm text-[#3b2a2a] mb-3"
                />
                {reviewGateMessage && (
                  <p className="text-xs text-[#c47e8c] bg-[#c47e8c]/10 rounded-lg px-3 py-2 mb-3">{reviewGateMessage}</p>
                )}
                <Button
                  onClick={handleSubmitReview}
                  disabled={submittingReview}
                  className="rounded-full bg-[#c47e8c] hover:bg-[#b06a7a] text-white text-sm font-medium px-6"
                >
                  {submittingReview ? "Submitting…" : "Submit Review"}
                </Button>
              </div>
            )
          )}

          {/* Review list */}
          {reviewsLoading ? (
            <p className="text-sm text-[#9a7e7e]">Loading reviews…</p>
          ) : reviews.filter((r) => !myReview || r.id !== myReview.id).length === 0 ? (
            <p className="text-sm text-[#9a7e7e]">
              {reviewCount === 0 ? "No reviews yet — be the first to share your thoughts." : null}
            </p>
          ) : (
            <div className="space-y-5">
              {reviews
                .filter((r) => !myReview || r.id !== myReview.id)
                .map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
            </div>
          )}
        </div>
      </div>

      <CartDrawer
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cart={drawerCart}
        justAddedItemId={justAddedItemId}
      />
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-b border-[rgba(180,140,140,0.1)] pb-5 last:border-0">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-semibold text-[#3b2a2a]">{review.customer.name}</span>
        <span className="text-xs text-[#9a7e7e]">{new Date(review.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
      </div>
      <div className="flex items-center gap-0.5 text-[#c47e8c] mb-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={13} fill={n <= review.rating ? "currentColor" : "none"} />
        ))}
      </div>
      {review.comment && <p className="text-sm text-[#5c4646] leading-relaxed">{review.comment}</p>}
    </div>
  );
}

function InfoPill({ icon, label, muted }: { icon: ReactNode; label: string; muted?: boolean }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs ${muted ? "border-[rgba(180,140,140,0.15)] text-[#c9b8b8]" : "border-[rgba(180,140,140,0.25)] text-[#5c4646] bg-white"}`}>
      {icon}
      <span>{label}</span>
    </div>
  );
}
