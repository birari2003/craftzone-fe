import { Minus, Plus, Trash2, ArrowRight, ShieldCheck, Truck, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { fetchCart, updateCartItem, removeCartItem, type Cart as CartType, type CartItem } from "../../service/cartService";
import { isAuthenticated } from "../../service/authService";
import { handleImageError, handleImageLoad } from "../../utils/imageFallback";
import { Seo } from "./Seo";

interface CartProps {
  onNavigate: (page: string) => void;
}

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function placeholderImage(name: string) {
  return `https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80&sig=${encodeURIComponent(name)}`;
}

export function Cart({ onNavigate }: CartProps) {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Track which item ids currently have a request in flight so their controls can be disabled.
  const [pendingIds, setPendingIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchCart()
      .then((data) => {
        if (!cancelled) setCart(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Could not load your cart");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  function withPending<T>(id: number, fn: () => Promise<T>): Promise<T> {
    setPendingIds((prev) => new Set(prev).add(id));
    return fn().finally(() => {
      setPendingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    });
  }

  async function handleQuantityChange(item: CartItem, delta: number) {
    const nextQty = item.quantity + delta;
    if (nextQty < 1) return;
    try {
      const updated = await withPending(item.id, () => updateCartItem(item.id, nextQty));
      setCart(updated);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update quantity");
    }
  }

  async function handleRemove(item: CartItem) {
    try {
      const updated = await withPending(item.id, () => removeCartItem(item.id));
      setCart(updated);
      toast.success("Item removed from cart");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not remove item");
    }
  }

  function handleCheckout() {
    navigate("/checkout");
  }

  if (loading) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <p className="text-lg text-[#9a7e7e] animate-pulse">Loading your bag…</p>
      </div>
    );
  }

  if (error || !cart) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <span className="text-6xl block mb-6">🛍️</span>
        <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] text-2xl mb-3">
          Something went wrong
        </p>
        <p className="text-[#9a7e7e] text-sm mb-8">{error || "Could not load your cart."}</p>
        <Link to="/shop" className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors font-medium">
          Back to Shop
        </Link>
      </div>
    );
  }

  const items = cart.items;
  const itemCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen bg-[#fdf8f4]">
      <Seo title="Your Cart | Craftzone" noindex />
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-[#3b2a2a] tracking-tight">
          Shopping Bag {items.length > 0 && <span className="text-[#9a7e7e] text-2xl font-sans ml-2">({itemCount} items)</span>}
        </h1>
        <Link to="/shop" className="hidden md:flex text-[#c47e8c] hover:text-[#b06a7a] font-medium transition-colors items-center gap-2">
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </div>

      {items.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-32 bg-white rounded-3xl shadow-sm border border-[rgba(180,140,140,0.15)]">
          <div className="w-24 h-24 bg-[#fdf8f4] text-[#c47e8c] rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
            🛍️
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-3">Your bag is empty</h2>
          <p className="text-[#9a7e7e] text-lg mb-8 max-w-md mx-auto">Looks like you haven't added anything yet. Discover our handcrafted collection and start shopping!</p>
          <Link to="/shop" className="inline-block px-10 py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 font-medium text-lg">
            Shop Collection
          </Link>
        </motion.div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Cart Items Area */}
          <div className="lg:w-2/3 flex flex-col gap-6">
            <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-[rgba(180,140,140,0.1)] text-sm font-medium text-[#9a7e7e] uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <AnimatePresence>
                {items.map((item) => {
                  const isPending = pendingIds.has(item.id);
                  const image =
                    item.product.images?.find((img) => img.isPrimary)?.imageUrl ||
                    item.product.images?.[0]?.imageUrl ||
                    placeholderImage(item.product.name);
                  const maxStock = item.variant ? item.variant.stockQuantity : item.product.stockQuantity;
                  const atMax = item.quantity >= maxStock;

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, height: 0 }}
                      key={item.id}
                      className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 border-b border-[rgba(180,140,140,0.05)] hover:bg-[#fdf8f4]/50 transition-colors items-center"
                    >
                      {/* Product Details */}
                      <div className="md:col-span-6 flex gap-5">
                        <Link to={`/product/${item.product.slug}`} className="w-28 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                          <img
                            src={image}
                            alt={item.product.name}
                            onError={handleImageError}
                            onLoad={handleImageLoad}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex flex-col justify-center">
                          <Link to={`/product/${item.product.slug}`} className="text-lg font-medium text-[#3b2a2a] mb-1 hover:text-[#c47e8c] transition-colors">
                            {item.product.name}
                          </Link>
                          {item.variant && (
                            <p className="text-sm text-[#9a7e7e] mb-1">
                              {item.variant.variantType}: {item.variant.variantValue}
                            </p>
                          )}
                          <p className="text-sm text-[#9a7e7e] mb-3">{formatPrice(item.priceSnapshot)} each</p>
                          <div className="flex items-center gap-4 mt-auto">
                            <button
                              onClick={() => handleRemove(item)}
                              disabled={isPending}
                              className="text-sm text-[#9a7e7e] hover:text-red-500 transition-colors flex items-center gap-1 disabled:opacity-50"
                            >
                              <Trash2 size={14} /> Remove
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Quantity */}
                      <div className="md:col-span-3 flex justify-start md:justify-center items-center">
                        <div className="flex items-center bg-[#fdf8f4] rounded-full border border-[rgba(180,140,140,0.2)]">
                          <button
                            onClick={() => handleQuantityChange(item, -1)}
                            disabled={isPending || item.quantity <= 1}
                            className="p-3 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors focus:outline-none disabled:opacity-40"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-medium text-[#3b2a2a]">{item.quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(item, 1)}
                            disabled={isPending || atMax}
                            className="p-3 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors focus:outline-none disabled:opacity-40"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="md:col-span-3 flex justify-between md:justify-end items-center">
                        <span className="md:hidden text-sm text-[#9a7e7e]">Total:</span>
                        <p className="text-xl font-medium text-[#c47e8c]">{formatPrice(item.lineTotal)}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Value Props / Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[rgba(180,140,140,0.1)]">
                <ShieldCheck className="text-[#c47e8c]" size={24} />
                <div>
                  <h4 className="text-sm font-medium text-[#3b2a2a]">Secure Checkout</h4>
                  <p className="text-xs text-[#9a7e7e]">256-bit encryption</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[rgba(180,140,140,0.1)]">
                <Truck className="text-[#c47e8c]" size={24} />
                <div>
                  <h4 className="text-sm font-medium text-[#3b2a2a]">Fast Shipping</h4>
                  <p className="text-xs text-[#9a7e7e]">Delivery times vary by seller</p>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-xl sticky top-24">
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-6">
                Order Summary
              </h3>

              {/* Summary Numbers */}
              <div className="space-y-4 text-[15px] mb-6">
                <div className="flex justify-between text-[#9a7e7e]">
                  <span>Subtotal</span>
                  <span className="text-[#3b2a2a] font-medium">{formatPrice(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#9a7e7e]">
                  <span>Shipping</span>
                  <span className="text-[#3b2a2a] font-medium">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-[#9a7e7e]">
                  <span>Taxes</span>
                  <span className="text-[#3b2a2a] font-medium">Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-[rgba(180,140,140,0.15)] pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-[#3b2a2a] font-bold text-lg">Subtotal</span>
                  <div className="text-right">
                    <span className="text-3xl text-[#c47e8c] font-bold tracking-tight">{formatPrice(cart.subtotal)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-lg font-medium"
              >
                Proceed to Checkout
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate("shop")}
                className="w-full mt-4 py-3 text-sm text-[#9a7e7e] hover:text-[#c47e8c] transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} /> Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
