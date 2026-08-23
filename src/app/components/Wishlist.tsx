import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { fetchWishlist, removeFromWishlist, type WishlistItem } from "../../service/wishlistService";
import { addCartItem } from "../../service/cartService";
import { isAuthenticated } from "../../service/authService";
import { handleImageError, handleImageLoad } from "../../utils/imageFallback";
import { Seo } from "./Seo";

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function placeholderImage(name: string) {
  return `https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80&sig=${encodeURIComponent(name)}`;
}

export function Wishlist() {
  const navigate = useNavigate();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<number | null>(null);
  const [addingId, setAddingId] = useState<number | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      toast("Please sign in", { description: "Log in to view your wishlist." });
      navigate("/login");
      return;
    }
    let cancelled = false;
    fetchWishlist()
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Could not load your wishlist");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  async function handleRemove(id: number) {
    setRemovingId(id);
    try {
      await removeFromWishlist(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Removed from wishlist");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not remove item");
    } finally {
      setRemovingId(null);
    }
  }

  async function handleAddToCart(item: WishlistItem) {
    setAddingId(item.id);
    try {
      await addCartItem({ productId: item.product.id, quantity: 1 });
      window.dispatchEvent(new Event("cart:updated"));
      toast.success("Added to cart");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add to cart");
    } finally {
      setAddingId(null);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] pt-32 pb-24 text-center">
        <p className="text-lg text-[#9a7e7e] animate-pulse">Loading your wishlist…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] pt-32 pb-24 text-center px-6">
        <p className="text-[#9a7e7e] mb-6">{error}</p>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="min-h-screen bg-[#fdf8f4] pt-24 pb-24">
      <Seo title="My Wishlist | Craftzone" noindex />
      <div className="max-w-6xl mx-auto px-6">
        <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#3b2a2a] mb-2">
          My Wishlist
        </h1>
        <p className="text-[#9a7e7e] text-sm mb-10">
          {items.length > 0 ? `${items.length} saved item${items.length === 1 ? "" : "s"}` : "Save items you love to find them here later."}
        </p>

        {items.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-[rgba(180,140,140,0.15)]">
            <Heart size={48} className="mx-auto mb-6 text-[#c9a8b0]" />
            <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] text-2xl mb-3">
              Your wishlist is empty
            </p>
            <p className="text-[#9a7e7e] text-sm mb-8 max-w-sm mx-auto">
              Browse the collection and tap the heart icon on anything you'd like to save.
            </p>
            <Link to="/shop" className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors font-medium">
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => {
              const p = item.product;
              const img = p.images && p.images.length > 0
                ? (p.images.find((i) => i.isPrimary) || p.images[0]).imageUrl
                : placeholderImage(p.name);
              const price = p.isOnOffer && p.discountedPrice ? p.discountedPrice : p.basePrice;
              const outOfStock = p.stockQuantity <= 0;

              return (
                <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-[rgba(180,140,140,0.12)] flex flex-col">
                  <Link to={`/product/${p.slug}`} className="relative h-56 overflow-hidden block flex-shrink-0 group">
                    <img
                      src={img}
                      alt={p.name}
                      onError={handleImageError}
                      onLoad={handleImageLoad}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {outOfStock && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#9a7e7e]">
                        Out of Stock
                      </span>
                    )}
                  </Link>
                  <div className="flex flex-col flex-1 p-5">
                    <Link to={`/product/${p.slug}`}>
                      <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-1.5 hover:text-[#c47e8c] transition-colors">
                        {p.name}
                      </h3>
                    </Link>
                    <p className="text-[#c47e8c] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {formatPrice(price)}
                    </p>
                    <div className="mt-auto flex gap-2">
                      <button
                        onClick={() => handleAddToCart(item)}
                        disabled={outOfStock || addingId === item.id}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#c47e8c] text-white rounded-2xl text-sm hover:bg-[#b06a7a] transition-colors disabled:opacity-50"
                      >
                        <ShoppingBag size={14} />
                        {addingId === item.id ? "Adding…" : "Add to Cart"}
                      </button>
                      <button
                        onClick={() => handleRemove(item.id)}
                        disabled={removingId === item.id}
                        title="Remove from wishlist"
                        className="w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-2xl border border-[rgba(180,140,140,0.25)] text-[#9a7e7e] hover:text-red-500 hover:border-red-200 transition-colors disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
