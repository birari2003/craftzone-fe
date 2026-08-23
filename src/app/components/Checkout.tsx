import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { CheckCircle2, ChevronRight, MapPin, Plus, Upload, Wallet, QrCode, Loader2, Tag, X } from "lucide-react";
import { fetchCart, type Cart as CartType, type CartItem } from "../../service/cartService";
import { fetchAddresses, addAddress, type Address, type AddressInput } from "../../service/addressService";
import { placeOrder, submitPaymentScreenshot, type Order } from "../../service/orderService";
import { fetchSellerProfile, type SellerProfile } from "../../service/sellerProfileService";
import { isAuthenticated } from "../../service/authService";
import { validateCoupon } from "../../service/couponService";
import { Seo } from "./Seo";

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

const emptyAddressForm: AddressInput = {
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  isDefault: false,
};

type Step = "form" | "payment" | "done";

export function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState<CartType | null>(null);
  const [cartLoading, setCartLoading] = useState(true);
  const [cartError, setCartError] = useState<string | null>(null);

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState<AddressInput>(emptyAddressForm);
  const [savingAddress, setSavingAddress] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("cod");
  const [placing, setPlacing] = useState(false);
  const [placeError, setPlaceError] = useState<string | null>(null);

  const [couponCode, setCouponCode] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [couponResults, setCouponResults] = useState<
    Record<number, { valid: boolean; discountAmount?: number; error?: string }>
  >({});
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const [step, setStep] = useState<Step>("form");
  const [createdOrders, setCreatedOrders] = useState<Order[]>([]);
  const [onlineQueue, setOnlineQueue] = useState<Order[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [sellerProfile, setSellerProfile] = useState<SellerProfile | null>(null);
  const [sellerProfileLoading, setSellerProfileLoading] = useState(false);
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    let cancelled = false;
    Promise.all([fetchCart(), fetchAddresses()])
      .then(([cartData, addrData]) => {
        if (cancelled) return;
        setCart(cartData);
        setAddresses(addrData);
        const def = addrData.find((a) => a.isDefault) || addrData[0];
        if (def) setSelectedAddressId(def.id);
        if (addrData.length === 0) setShowAddressForm(true);
      })
      .catch((err) => {
        if (!cancelled) setCartError(err.message || "Could not load checkout details");
      })
      .finally(() => {
        if (!cancelled) {
          setCartLoading(false);
          setAddressesLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  // Once we enter the payment step, load the current seller's profile.
  useEffect(() => {
    if (step !== "payment") return;
    const order = onlineQueue[queueIndex];
    if (!order) return;
    let cancelled = false;
    setSellerProfileLoading(true);
    setSellerProfile(null);
    setScreenshotFile(null);
    fetchSellerProfile(order.sellerId)
      .then((profile) => {
        if (!cancelled) setSellerProfile(profile);
      })
      .catch((err) => {
        if (!cancelled) toast.error(err.message || "Could not load seller payment details");
      })
      .finally(() => {
        if (!cancelled) setSellerProfileLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [step, queueIndex, onlineQueue]);

  const groupedBySeller = useMemo(() => {
    if (!cart) return [];
    const groups = new Map<number, { sellerName: string; items: CartItem[]; subtotal: number }>();
    for (const item of cart.items) {
      const sellerId = item.product.sellerId;
      const sellerName = item.product.seller?.name || "Seller";
      if (!groups.has(sellerId)) groups.set(sellerId, { sellerName, items: [], subtotal: 0 });
      const g = groups.get(sellerId)!;
      g.items.push(item);
      g.subtotal += Number(item.lineTotal);
    }
    return Array.from(groups.entries()).map(([sellerId, g]) => ({ sellerId, ...g }));
  }, [cart]);

  // Sum of per-seller-group discount previews from the last coupon validation — an
  // estimate only; the backend recomputes and applies the real per-order discount.
  const estimatedDiscount = useMemo(() => {
    return Object.values(couponResults).reduce((sum, r) => sum + (r.valid ? r.discountAmount || 0 : 0), 0);
  }, [couponResults]);

  async function handleApplyCoupon() {
    const code = couponCode.trim();
    if (!code) {
      toast.error("Please enter a coupon code.");
      return;
    }
    if (groupedBySeller.length === 0) return;
    setValidatingCoupon(true);
    try {
      const entries = await Promise.all(
        groupedBySeller.map(async (group) => {
          try {
            const result = await validateCoupon(code, group.sellerId, group.subtotal);
            return [group.sellerId, { valid: result.valid, discountAmount: result.discountAmount }] as const;
          } catch (err) {
            return [group.sellerId, { valid: false, error: err instanceof Error ? err.message : "Not valid for this seller" }] as const;
          }
        })
      );
      const next: Record<number, { valid: boolean; discountAmount?: number; error?: string }> = {};
      entries.forEach(([sellerId, res]) => {
        next[sellerId] = res;
      });
      setCouponResults(next);
      setAppliedCode(code);
      const anyValid = entries.some(([, res]) => res.valid);
      if (anyValid) {
        toast.success("Coupon applied");
      } else {
        toast.error("This coupon isn't valid for your order.");
      }
    } finally {
      setValidatingCoupon(false);
    }
  }

  function handleRemoveCoupon() {
    setCouponCode("");
    setAppliedCode(null);
    setCouponResults({});
  }

  async function handleSaveAddress() {
    if (!addressForm.fullName || !addressForm.phone || !addressForm.line1 || !addressForm.city || !addressForm.state || !addressForm.pincode) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSavingAddress(true);
    try {
      const created = await addAddress(addressForm);
      setAddresses((prev) => {
        const next = [...prev, created];
        return created.isDefault ? next.map((a) => (a.id === created.id ? a : { ...a, isDefault: false })) : next;
      });
      setSelectedAddressId(created.id);
      setShowAddressForm(false);
      setAddressForm(emptyAddressForm);
      toast.success("Address added");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save address");
    } finally {
      setSavingAddress(false);
    }
  }

  async function handlePlaceOrder() {
    if (!selectedAddressId) {
      toast.error("Please select a shipping address.");
      return;
    }
    setPlaceError(null);
    setPlacing(true);
    try {
      const orders = await placeOrder(selectedAddressId, paymentMethod, appliedCode || undefined);
      setCreatedOrders(orders);
      // The server clears the cart as part of order creation; let the navbar know
      // since we stay on /checkout (no route change) through the remaining steps.
      window.dispatchEvent(new Event("cart:updated"));
      const pendingOnline = orders.filter((o) => o.paymentMethod === "online" && o.payment.status === "pending");
      if (pendingOnline.length > 0) {
        setOnlineQueue(pendingOnline);
        setQueueIndex(0);
        setStep("payment");
      } else {
        setStep("done");
      }
    } catch (err) {
      setPlaceError(err instanceof Error ? err.message : "Could not place your order. Please try again.");
    } finally {
      setPlacing(false);
    }
  }

  async function handleUploadScreenshot() {
    const order = onlineQueue[queueIndex];
    if (!order || !screenshotFile) {
      toast.error("Please choose a payment screenshot to upload.");
      return;
    }
    setUploading(true);
    try {
      await submitPaymentScreenshot(order.id, screenshotFile);
      toast.success(`Payment screenshot submitted for order ${order.orderNumber}`);
      if (queueIndex + 1 < onlineQueue.length) {
        setQueueIndex((i) => i + 1);
      } else {
        setStep("done");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not upload screenshot");
    } finally {
      setUploading(false);
    }
  }

  if (cartLoading || addressesLoading) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-4xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <p className="text-lg text-[#9a7e7e] animate-pulse">Loading checkout…</p>
      </div>
    );
  }

  if (cartError) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-4xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <p className="text-[#9a7e7e] mb-6">{cartError}</p>
        <Link to="/cart" className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors font-medium">
          Back to Bag
        </Link>
      </div>
    );
  }

  if (cart && cart.items.length === 0 && step === "form") {
    return (
      <div className="pt-32 pb-24 px-4 max-w-4xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <span className="text-6xl block mb-6">🛍️</span>
        <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] text-2xl mb-3">
          Your bag is empty
        </p>
        <Link to="/shop" className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors font-medium">
          Shop Collection
        </Link>
      </div>
    );
  }

  // ---------- STEP: PAYMENT (sequential per-seller) ----------
  if (step === "payment") {
    const order = onlineQueue[queueIndex];
    return (
      <div className="pt-24 pb-20 px-4 md:px-8 max-w-2xl mx-auto min-h-screen bg-[#fdf8f4]">
        <Seo title="Complete Payment | Craftzone" noindex />
        <div className="mb-8">
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#3b2a2a] mb-2">
            Complete Payment
          </h1>
          <p className="text-[#9a7e7e] text-sm">
            Seller {queueIndex + 1} of {onlineQueue.length} — pay each seller separately using their own UPI/QR code.
          </p>
        </div>

        {order && (
          <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#9a7e7e] font-semibold mb-1">Order {order.orderNumber}</p>
                <h2 className="text-xl font-bold text-[#3b2a2a]">{sellerProfile?.storeName || order.seller.name}</h2>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-wider text-[#9a7e7e] font-semibold mb-1">Amount to pay</p>
                <p className="text-2xl font-bold text-[#c47e8c]">{formatPrice(order.totalAmount)}</p>
              </div>
            </div>

            {sellerProfileLoading ? (
              <p className="text-[#9a7e7e] text-sm py-8 text-center">Loading payment details…</p>
            ) : sellerProfile ? (
              <div className="bg-[#fdf8f4] rounded-2xl p-6 mb-6 flex flex-col items-center text-center">
                {sellerProfile.qrImageUrl ? (
                  <img src={sellerProfile.qrImageUrl} alt={`${sellerProfile.storeName} UPI QR code`} className="w-48 h-48 object-contain rounded-xl bg-white border border-[rgba(180,140,140,0.15)] mb-4" />
                ) : (
                  <div className="w-48 h-48 flex items-center justify-center rounded-xl bg-white border border-[rgba(180,140,140,0.15)] mb-4 text-[#9a7e7e]">
                    <QrCode size={48} />
                  </div>
                )}
                {sellerProfile.upiId && (
                  <p className="text-sm text-[#3b2a2a]">
                    UPI ID: <span className="font-semibold">{sellerProfile.upiId}</span>
                  </p>
                )}
                <p className="text-xs text-[#9a7e7e] mt-2">
                  Pay exactly {formatPrice(order.totalAmount)} to this seller, then upload your payment screenshot below.
                </p>
              </div>
            ) : (
              <p className="text-red-500 text-sm py-4 text-center">Could not load this seller's payment details. Try again shortly.</p>
            )}

            <div className="border-t border-[rgba(180,140,140,0.1)] pt-6">
              <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Upload payment screenshot</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-[#3b2a2a] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#c47e8c] file:text-white file:text-sm file:font-medium hover:file:bg-[#b06a7a]"
              />
              <button
                onClick={handleUploadScreenshot}
                disabled={uploading || !screenshotFile}
                className="w-full mt-5 py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all flex items-center justify-center gap-2 shadow-lg font-medium disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Uploading…
                  </>
                ) : (
                  <>
                    <Upload size={18} /> Submit Screenshot &amp; {queueIndex + 1 < onlineQueue.length ? "Continue" : "Finish"}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // ---------- STEP: DONE (confirmation) ----------
  if (step === "done") {
    return (
      <div className="pt-32 pb-24 px-4 max-w-2xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <Seo title="Order Confirmed | Craftzone" noindex />
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#3b2a2a] mb-3">
            Order Placed!
          </h1>
          <p className="text-[#9a7e7e] mb-10">
            {createdOrders.length > 1
              ? `Your order was split into ${createdOrders.length} seller orders since items came from different sellers.`
              : "Thank you for your order."}
          </p>

          <div className="space-y-3 mb-10 text-left">
            {createdOrders.map((o) => (
              <div key={o.id} className="bg-white rounded-2xl border border-[rgba(180,140,140,0.15)] p-5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#3b2a2a]">{o.orderNumber}</p>
                  <p className="text-sm text-[#9a7e7e]">{o.seller.name} • {formatPrice(o.totalAmount)}</p>
                </div>
                <span className="px-3 py-1 bg-[#c47e8c]/10 text-[#c47e8c] rounded-full text-xs font-bold uppercase tracking-wider">
                  {o.paymentMethod === "cod" ? "Cash on Delivery" : o.payment.status === "submitted" ? "Payment Submitted" : "Payment Pending"}
                </span>
              </div>
            ))}
          </div>

          <Link to="/orders" className="inline-flex items-center gap-2 px-8 py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all font-medium text-lg shadow-lg">
            View My Orders <ChevronRight size={18} />
          </Link>
        </motion.div>
      </div>
    );
  }

  // ---------- STEP: FORM (address + payment method + review) ----------
  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-6xl mx-auto min-h-screen bg-[#fdf8f4]">
      <Seo title="Checkout | Craftzone" noindex />
      <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-[#3b2a2a] tracking-tight mb-10">
        Checkout
      </h1>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-2/3 flex flex-col gap-8">
          {/* Address selection */}
          <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#3b2a2a] flex items-center gap-2">
                <MapPin size={20} className="text-[#c47e8c]" /> Shipping Address
              </h2>
              {addresses.length > 0 && (
                <button onClick={() => setShowAddressForm((s) => !s)} className="text-sm text-[#c47e8c] font-medium hover:underline flex items-center gap-1">
                  <Plus size={14} /> Add New
                </button>
              )}
            </div>

            {addresses.length === 0 && !showAddressForm && (
              <p className="text-[#9a7e7e] text-sm mb-4">You don't have any saved addresses yet. Add one to continue.</p>
            )}

            {addresses.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`cursor-pointer rounded-2xl p-5 border transition-all ${selectedAddressId === addr.id ? "border-[#c47e8c] bg-[#c47e8c]/5 shadow-md" : "border-[rgba(180,140,140,0.15)] hover:border-[#c47e8c]/50"}`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="mt-1 accent-[#c47e8c]"
                      />
                      <div>
                        <p className="font-bold text-[#3b2a2a]">{addr.fullName}{addr.isDefault && <span className="ml-2 text-[10px] uppercase text-[#c47e8c] font-bold">Default</span>}</p>
                        <p className="text-sm text-[#5a4848] mt-1">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}</p>
                        <p className="text-sm text-[#5a4848]">{addr.city}, {addr.state} {addr.pincode}</p>
                        <p className="text-sm text-[#9a7e7e] mt-1">{addr.phone}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}

            <AnimatePresence>
              {showAddressForm && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="border-t border-[rgba(180,140,140,0.1)] pt-6 mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Full Name</label>
                      <input type="text" value={addressForm.fullName} onChange={(e) => setAddressForm((f) => ({ ...f, fullName: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Phone</label>
                      <input type="tel" value={addressForm.phone} onChange={(e) => setAddressForm((f) => ({ ...f, phone: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Address Line 1</label>
                      <input type="text" value={addressForm.line1} onChange={(e) => setAddressForm((f) => ({ ...f, line1: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Address Line 2 (optional)</label>
                      <input type="text" value={addressForm.line2 || ""} onChange={(e) => setAddressForm((f) => ({ ...f, line2: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">City</label>
                      <input type="text" value={addressForm.city} onChange={(e) => setAddressForm((f) => ({ ...f, city: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">State</label>
                      <input type="text" value={addressForm.state} onChange={(e) => setAddressForm((f) => ({ ...f, state: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Pincode</label>
                      <input type="text" value={addressForm.pincode} onChange={(e) => setAddressForm((f) => ({ ...f, pincode: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]" />
                    </div>
                    <div className="md:col-span-2 flex items-center gap-2">
                      <input type="checkbox" id="co-isDefault" checked={!!addressForm.isDefault} onChange={(e) => setAddressForm((f) => ({ ...f, isDefault: e.target.checked }))} className="w-4 h-4 accent-[#c47e8c]" />
                      <label htmlFor="co-isDefault" className="text-sm text-[#3b2a2a]">Set as default address</label>
                    </div>
                    <div className="md:col-span-2 flex gap-3 mt-2">
                      {addresses.length > 0 && (
                        <button onClick={() => setShowAddressForm(false)} className="flex-1 py-3 rounded-full border border-[rgba(180,140,140,0.3)] text-[#3b2a2a] font-medium hover:bg-[#fdf8f4] transition-colors">
                          Cancel
                        </button>
                      )}
                      <button onClick={handleSaveAddress} disabled={savingAddress} className="flex-1 py-3 rounded-full bg-[#c47e8c] text-white font-medium hover:bg-[#b06a7a] transition-colors disabled:opacity-50">
                        {savingAddress ? "Saving…" : "Save Address"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {addresses.length === 0 && !showAddressForm && (
              <button onClick={() => setShowAddressForm(true)} className="mt-2 px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm font-medium hover:bg-[#b06a7a] transition-colors flex items-center gap-2">
                <Plus size={16} /> Add Address
              </button>
            )}
          </div>

          {/* Payment method */}
          <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6 md:p-8">
            <h2 className="text-xl font-bold text-[#3b2a2a] flex items-center gap-2 mb-6">
              <Wallet size={20} className="text-[#c47e8c]" /> Payment Method
            </h2>
            <p className="text-xs text-[#9a7e7e] mb-4">One payment method applies to your whole order, even if it's split across multiple sellers.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`cursor-pointer rounded-2xl p-5 border flex items-center gap-3 transition-all ${paymentMethod === "online" ? "border-[#c47e8c] bg-[#c47e8c]/5 shadow-md" : "border-[rgba(180,140,140,0.15)] hover:border-[#c47e8c]/50"}`}>
                <input type="radio" name="payment" checked={paymentMethod === "online"} onChange={() => setPaymentMethod("online")} className="accent-[#c47e8c]" />
                <div>
                  <p className="font-bold text-[#3b2a2a]">Online (UPI)</p>
                  <p className="text-xs text-[#9a7e7e] mt-1">Pay each seller via UPI/QR and upload a screenshot.</p>
                </div>
              </label>
              <label className={`cursor-pointer rounded-2xl p-5 border flex items-center gap-3 transition-all ${paymentMethod === "cod" ? "border-[#c47e8c] bg-[#c47e8c]/5 shadow-md" : "border-[rgba(180,140,140,0.15)] hover:border-[#c47e8c]/50"}`}>
                <input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="accent-[#c47e8c]" />
                <div>
                  <p className="font-bold text-[#3b2a2a]">Cash on Delivery</p>
                  <p className="text-xs text-[#9a7e7e] mt-1">Pay in cash when your order arrives.</p>
                </div>
              </label>
            </div>
          </div>

          {/* Order review, grouped by seller */}
          <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6 md:p-8">
            <h2 className="text-xl font-bold text-[#3b2a2a] mb-6">Order Review</h2>
            <div className="space-y-6">
              {groupedBySeller.map((group) => {
                const result = couponResults[group.sellerId];
                return (
                  <div key={group.sellerId} className="border border-[rgba(180,140,140,0.1)] rounded-2xl overflow-hidden">
                    <div className="bg-[#fdf8f4] px-5 py-3 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#3b2a2a]">Sold by {group.sellerName}</span>
                      <span className="text-sm text-[#c47e8c] font-medium">{formatPrice(group.subtotal)}</span>
                    </div>
                    <div className="divide-y divide-[rgba(180,140,140,0.08)]">
                      {group.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between px-5 py-3 text-sm">
                          <span className="text-[#3b2a2a]">
                            <span className="text-[#9a7e7e] mr-2">{item.quantity}x</span>
                            {item.product.name}
                            {item.variant && <span className="text-[#9a7e7e]"> ({item.variant.variantValue})</span>}
                          </span>
                          <span className="font-medium text-[#3b2a2a]">{formatPrice(item.lineTotal)}</span>
                        </div>
                      ))}
                    </div>
                    {appliedCode && result && (
                      <div className={`px-5 py-2.5 text-xs font-medium ${result.valid ? "bg-green-50 text-green-700" : "bg-[#fdf8f4] text-[#9a7e7e]"}`}>
                        {result.valid
                          ? `Coupon "${appliedCode}" applies here: -${formatPrice(result.discountAmount || 0)}`
                          : `Coupon "${appliedCode}" doesn't apply to this seller${result.error ? ` (${result.error})` : ""}.`}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-[#9a7e7e] mt-4">
              {groupedBySeller.length > 1
                ? `Items are from ${groupedBySeller.length} different sellers, so this will create ${groupedBySeller.length} separate orders. Shipping is calculated per seller.`
                : "Shipping is calculated per seller and shown on your order confirmation."}
            </p>
          </div>

          {/* Coupon */}
          <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6 md:p-8">
            <h2 className="text-xl font-bold text-[#3b2a2a] flex items-center gap-2 mb-4">
              <Tag size={20} className="text-[#c47e8c]" /> Coupon Code
            </h2>
            {appliedCode ? (
              <div className="flex items-center justify-between bg-[#fdf8f4] rounded-xl px-4 py-3">
                <span className="text-sm font-semibold text-[#3b2a2a]">{appliedCode}</span>
                <button onClick={handleRemoveCoupon} className="text-[#9a7e7e] hover:text-red-500 transition-colors">
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-sm text-[#3b2a2a] uppercase"
                />
                <button
                  onClick={handleApplyCoupon}
                  disabled={validatingCoupon || !couponCode.trim()}
                  className="px-6 py-3 rounded-xl bg-[#c47e8c] text-white text-sm font-medium hover:bg-[#b06a7a] transition-colors disabled:opacity-50"
                >
                  {validatingCoupon ? "Checking…" : "Apply"}
                </button>
              </div>
            )}
            <p className="text-xs text-[#9a7e7e] mt-3">
              Coupons may be scoped to a specific seller — if your cart has items from multiple sellers, it will only discount the matching seller's order.
            </p>
          </div>
        </div>

        {/* Summary sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white p-8 rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-xl sticky top-24">
            <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-6">
              Order Total
            </h3>
            <div className="flex justify-between items-center border-t border-[rgba(180,140,140,0.15)] pt-6 mb-2">
              <span className="text-[#3b2a2a] font-medium">Subtotal</span>
              <span className="text-[#3b2a2a] font-medium">{cart && formatPrice(cart.subtotal)}</span>
            </div>
            {estimatedDiscount > 0 && (
              <div className="flex justify-between items-center mb-2 text-sm">
                <span className="text-green-700">Coupon discount (est.)</span>
                <span className="text-green-700 font-medium">-{formatPrice(estimatedDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between items-end pt-4 mb-8">
              <span className="text-[#3b2a2a] font-bold text-lg">Estimated Total</span>
              <span className="text-3xl text-[#c47e8c] font-bold tracking-tight">
                {cart && formatPrice(Math.max(0, cart.subtotal - estimatedDiscount))}
              </span>
            </div>
            <p className="text-xs text-[#9a7e7e] -mt-6 mb-6">Final total (incl. shipping) is shown on your order confirmation.</p>

            {placeError && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">{placeError}</div>
            )}

            <button
              onClick={handlePlaceOrder}
              disabled={placing || !selectedAddressId}
              className="w-full py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all flex items-center justify-center gap-2 shadow-lg font-medium text-lg disabled:opacity-50"
            >
              {placing ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Placing Order…
                </>
              ) : (
                <>Place Order</>
              )}
            </button>
            <Link to="/cart" className="w-full mt-4 py-3 text-sm text-[#9a7e7e] hover:text-[#c47e8c] transition-colors flex items-center justify-center gap-2">
              Back to Bag
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
