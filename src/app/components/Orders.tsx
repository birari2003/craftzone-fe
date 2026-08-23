import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Package, ChevronRight, ArrowLeft, MapPin, Upload, Loader2, X } from "lucide-react";
import {
  fetchOrders,
  fetchOrderById,
  cancelOrder,
  submitPaymentScreenshot,
  type Order,
  type OrderStatus,
} from "../../service/orderService";
import { isAuthenticated } from "../../service/authService";
import { Seo } from "./Seo";

function formatPrice(value: string | number) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  placed: "Placed",
  payment_confirmed: "Payment Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const STATUS_STYLES: Record<OrderStatus, string> = {
  placed: "bg-blue-100 text-blue-700",
  payment_confirmed: "bg-indigo-100 text-indigo-700",
  processing: "bg-orange-100 text-orange-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

const CANCELLABLE: OrderStatus[] = ["placed", "payment_confirmed"];

export function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    let cancelled = false;
    fetchOrders()
      .then((data) => {
        if (!cancelled) setOrders(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Could not load your orders");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-5xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <p className="text-lg text-[#9a7e7e] animate-pulse">Loading your orders…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-5xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <p className="text-[#9a7e7e]">{error}</p>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-5xl mx-auto min-h-screen bg-[#fdf8f4]">
      <Seo title="My Orders | Craftzone" noindex />
      <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-[#3b2a2a] tracking-tight mb-10">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-32 bg-white rounded-3xl shadow-sm border border-[rgba(180,140,140,0.15)]">
          <div className="w-24 h-24 bg-[#fdf8f4] text-[#c47e8c] rounded-full flex items-center justify-center mx-auto mb-6">
            <Package size={36} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-3">
            No orders yet
          </h2>
          <p className="text-[#9a7e7e] text-lg mb-8">Your placed orders will show up here.</p>
          <Link to="/shop" className="inline-block px-10 py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all shadow-lg font-medium text-lg">
            Shop Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const itemCount = order.items.reduce((acc, i) => acc + i.quantity, 0);
            return (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="block bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm hover:shadow-md transition-all p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-5">
                    <div className="p-4 rounded-2xl bg-[#fdf8f4] text-[#c47e8c]">
                      <Package size={26} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <h3 className="text-lg font-bold text-[#3b2a2a]">{order.orderNumber}</h3>
                        <StatusBadge status={order.orderStatus} />
                      </div>
                      <p className="text-sm text-[#9a7e7e]">
                        Sold by {order.seller.name} • {itemCount} item{itemCount !== 1 ? "s" : ""} • {formatDate(order.placedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between md:justify-end gap-8 border-t md:border-t-0 border-[rgba(180,140,140,0.15)] pt-4 md:pt-0 w-full md:w-auto">
                    <div className="text-left md:text-right">
                      <p className="text-xs text-[#9a7e7e] mb-1 uppercase tracking-wider font-semibold">Total</p>
                      <p className="text-xl font-serif text-[#c47e8c] font-bold">{formatPrice(order.totalAmount)}</p>
                    </div>
                    <ChevronRight size={20} className="text-[#c47e8c]" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [showCancelForm, setShowCancelForm] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  function load() {
    if (!id) return;
    setLoading(true);
    fetchOrderById(Number(id))
      .then((data) => setOrder(data))
      .catch((err) => setError(err.message || "Could not load this order"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, navigate]);

  async function handleCancel() {
    if (!order) return;
    setCancelling(true);
    try {
      const updated = await cancelOrder(order.id, cancelReason || undefined);
      setOrder(updated);
      setShowCancelForm(false);
      toast.success("Order cancelled");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not cancel order");
    } finally {
      setCancelling(false);
    }
  }

  async function handleUpload() {
    if (!order || !screenshotFile) return;
    setUploading(true);
    try {
      await submitPaymentScreenshot(order.id, screenshotFile);
      toast.success("Payment screenshot submitted");
      setScreenshotFile(null);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not upload screenshot");
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-4xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <p className="text-lg text-[#9a7e7e] animate-pulse">Loading order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-4xl mx-auto min-h-screen bg-[#fdf8f4] text-center">
        <p className="text-[#9a7e7e] mb-6">{error || "Order not found"}</p>
        <Link to="/orders" className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors font-medium">
          Back to Orders
        </Link>
      </div>
    );
  }

  const canCancel = CANCELLABLE.includes(order.orderStatus);
  const needsScreenshot = order.paymentMethod === "online" && order.payment.status === "pending";

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-4xl mx-auto min-h-screen bg-[#fdf8f4]">
      <Seo title={`Order ${order.orderNumber} | Craftzone`} noindex />
      <Link to="/orders" className="inline-flex items-center gap-2 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors mb-6 text-sm">
        <ArrowLeft size={16} /> Back to Orders
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#3b2a2a]">
            {order.orderNumber}
          </h1>
          <p className="text-[#9a7e7e] text-sm mt-1">Placed on {formatDate(order.placedAt)} • Sold by {order.seller.name}</p>
        </div>
        <StatusBadge status={order.orderStatus} />
      </div>

      {order.orderStatus === "cancelled" && order.cancelReason && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
          Cancelled: {order.cancelReason}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Items */}
          <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6 md:p-8">
            <h2 className="text-lg font-bold text-[#3b2a2a] mb-5">Items</h2>
            <div className="divide-y divide-[rgba(180,140,140,0.08)]">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                  <span className="text-[#3b2a2a]">
                    <span className="text-[#9a7e7e] mr-2">{item.quantity}x</span>
                    {item.productNameSnapshot}
                    {item.variantValueSnapshot && <span className="text-[#9a7e7e]"> ({item.variantValueSnapshot})</span>}
                  </span>
                  <span className="font-medium text-[#3b2a2a]">{formatPrice(item.lineTotal)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[rgba(180,140,140,0.1)] mt-4 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[#9a7e7e]">
                <span>Subtotal</span>
                <span className="text-[#3b2a2a] font-medium">{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#9a7e7e]">
                <span>Shipping</span>
                <span className="text-[#3b2a2a] font-medium">{formatPrice(order.shippingCharge)}</span>
              </div>
              {Number(order.discountAmount) > 0 && (
                <div className="flex justify-between text-[#9a7e7e]">
                  <span>Discount</span>
                  <span className="text-[#3b2a2a] font-medium">-{formatPrice(order.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#3b2a2a] pt-2 border-t border-[rgba(180,140,140,0.1)]">
                <span>Total</span>
                <span className="text-[#c47e8c]">{formatPrice(order.totalAmount)}</span>
              </div>
            </div>
          </div>

          {/* Shipping address snapshot */}
          <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6 md:p-8">
            <h2 className="text-lg font-bold text-[#3b2a2a] mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-[#c47e8c]" /> Shipping Address
            </h2>
            <p className="text-sm font-bold text-[#3b2a2a]">{order.shipFullName}</p>
            <p className="text-sm text-[#5a4848] mt-1">{order.shipLine1}{order.shipLine2 ? `, ${order.shipLine2}` : ""}</p>
            <p className="text-sm text-[#5a4848]">{order.shipCity}, {order.shipState} {order.shipPincode}</p>
            <p className="text-sm text-[#9a7e7e] mt-1">{order.shipPhone}</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Payment */}
          <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6">
            <h2 className="text-sm font-bold text-[#9a7e7e] uppercase tracking-wider mb-4">Payment</h2>
            <p className="text-[#3b2a2a] font-medium mb-1">
              {order.paymentMethod === "cod" ? "Cash on Delivery" : "Online (UPI)"}
            </p>
            <p className="text-sm text-[#9a7e7e] capitalize mb-4">Status: {order.payment.status}</p>

            {needsScreenshot && (
              <div className="border-t border-[rgba(180,140,140,0.1)] pt-4 mt-2">
                <p className="text-xs text-[#9a7e7e] mb-3">
                  We haven't received your payment screenshot yet. Upload it now so the seller can confirm your payment.
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-[#3b2a2a] file:mr-3 file:py-2 file:px-3 file:rounded-full file:border-0 file:bg-[#c47e8c] file:text-white file:text-xs file:font-medium hover:file:bg-[#b06a7a] mb-3"
                />
                <button
                  onClick={handleUpload}
                  disabled={uploading || !screenshotFile}
                  className="w-full py-3 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
                >
                  {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                  {uploading ? "Uploading…" : "Upload Screenshot"}
                </button>
              </div>
            )}

            {order.payment.status === "submitted" && (
              <p className="text-xs text-[#9a7e7e] border-t border-[rgba(180,140,140,0.1)] pt-4 mt-2">
                Screenshot submitted — waiting for the seller to confirm your payment.
              </p>
            )}
            {order.payment.status === "confirmed" && (
              <p className="text-xs text-green-600 border-t border-[rgba(180,140,140,0.1)] pt-4 mt-2">Payment confirmed by seller.</p>
            )}
            {order.payment.status === "rejected" && (
              <div className="border-t border-[rgba(180,140,140,0.1)] pt-4 mt-2">
                <p className="text-xs text-red-500 mb-3">
                  Payment was rejected{order.payment.sellerNote ? `: ${order.payment.sellerNote}` : "."} Please upload a new screenshot.
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-[#3b2a2a] file:mr-3 file:py-2 file:px-3 file:rounded-full file:border-0 file:bg-[#c47e8c] file:text-white file:text-xs file:font-medium hover:file:bg-[#b06a7a] mb-3"
                />
                <button
                  onClick={handleUpload}
                  disabled={uploading || !screenshotFile}
                  className="w-full py-3 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
                >
                  {uploading ? "Uploading…" : "Re-upload Screenshot"}
                </button>
              </div>
            )}
          </div>

          {/* Cancel */}
          {canCancel && (
            <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm p-6">
              {!showCancelForm ? (
                <button
                  onClick={() => setShowCancelForm(true)}
                  className="w-full py-3 border border-red-300 text-red-500 rounded-full text-sm font-medium hover:bg-red-50 transition-colors"
                >
                  Cancel Order
                </button>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-bold text-[#3b2a2a]">Cancel this order?</p>
                    <button onClick={() => setShowCancelForm(false)} className="text-[#9a7e7e] hover:text-[#3b2a2a]">
                      <X size={16} />
                    </button>
                  </div>
                  <textarea
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    placeholder="Reason (optional)"
                    rows={3}
                    className="w-full px-3 py-2 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-sm text-[#3b2a2a] mb-3"
                  />
                  <button
                    onClick={handleCancel}
                    disabled={cancelling}
                    className="w-full py-3 bg-red-500 text-white rounded-full text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-50"
                  >
                    {cancelling ? "Cancelling…" : "Confirm Cancellation"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
