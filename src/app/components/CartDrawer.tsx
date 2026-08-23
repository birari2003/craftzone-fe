import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import type { Cart } from "../../service/cartService";
import { handleImageError, handleImageLoad } from "../../utils/imageFallback";

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function placeholderImage(name: string) {
  return `https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200&q=80&sig=${encodeURIComponent(name)}`;
}

interface Props {
  open: boolean;
  onClose: () => void;
  cart: Cart | null;
  /** Item id just added, so it can be visually highlighted in the list. */
  justAddedItemId?: number | null;
}

export function CartDrawer({ open, onClose, cart, justAddedItemId }: Props) {
  const navigate = useNavigate();

  function goToCheckout() {
    onClose();
    navigate("/checkout");
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="cart-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#3b2a2a]/40 z-[60]"
            onClick={onClose}
          />
          <motion.aside
            key="cart-drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#fdf8f4] z-[70] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(180,140,140,0.15)]">
              <div className="flex items-center gap-2 text-[#3b2a2a]">
                <ShoppingBag size={18} className="text-[#c47e8c]" />
                <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-lg">
                  Added to Cart
                </span>
              </div>
              <button onClick={onClose} className="p-1.5 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors" aria-label="Close cart">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {!cart || cart.items.length === 0 ? (
                <p className="text-sm text-[#9a7e7e] text-center py-16">Your cart is empty.</p>
              ) : (
                <div className="flex flex-col gap-4">
                  {cart.items.map((item) => {
                    const img =
                      item.product.images && item.product.images.length > 0
                        ? (item.product.images.find((i) => i.isPrimary) || item.product.images[0]).imageUrl
                        : placeholderImage(item.product.name);
                    const isNew = item.id === justAddedItemId;
                    return (
                      <div
                        key={item.id}
                        className={`flex gap-3 p-2.5 rounded-2xl transition-colors ${isNew ? "bg-white border border-[#c47e8c]/30" : ""}`}
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-white border border-[rgba(180,140,140,0.12)]">
                          <img
                            src={img}
                            alt={item.product.name}
                            onError={handleImageError}
                            onLoad={handleImageLoad}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#3b2a2a] font-medium truncate">{item.product.name}</p>
                          {item.variant && (
                            <p className="text-xs text-[#9a7e7e] mt-0.5">{item.variant.variantValue}</p>
                          )}
                          <div className="flex items-center justify-between mt-1.5">
                            <span className="text-xs text-[#9a7e7e]">Qty {item.quantity}</span>
                            <span className="text-sm text-[#c47e8c] font-medium">{formatPrice(item.lineTotal)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart && cart.items.length > 0 && (
              <div className="px-6 py-5 border-t border-[rgba(180,140,140,0.15)] flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#9a7e7e]">Subtotal</span>
                  <span className="text-[#3b2a2a] font-medium text-lg">{formatPrice(cart.subtotal)}</span>
                </div>
                <button
                  onClick={goToCheckout}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#c47e8c] text-white rounded-full text-sm font-medium hover:bg-[#b06a7a] transition-colors duration-200"
                >
                  Checkout <ArrowRight size={16} />
                </button>
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="w-full text-center py-3 border border-[#d9bfc7] text-[#9a7e7e] rounded-full text-sm hover:border-[#c47e8c] hover:text-[#c47e8c] transition-colors duration-200"
                >
                  View Cart
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
