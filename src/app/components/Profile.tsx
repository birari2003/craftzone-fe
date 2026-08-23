import { useEffect, useState } from "react";
import { User, Package, Heart, Settings, LogOut, MapPin, CreditCard, ChevronRight, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { fetchAddresses, addAddress, updateAddress, deleteAddress, type Address, type AddressInput } from "../../service/addressService";
import { fetchOrders, type Order, type OrderStatus } from "../../service/orderService";
import { fetchWishlist } from "../../service/wishlistService";
import { logout, getUser, updateProfile, changePassword, type AuthUser } from "../../service/authService";
import { Seo } from "./Seo";

const paymentStatusLabel: Record<Order["payment"]["status"], string> = {
  pending: "Awaiting payment",
  submitted: "Under review",
  confirmed: "Confirmed",
  rejected: "Rejected — re-upload needed",
};

const paymentStatusColor: Record<Order["payment"]["status"], string> = {
  pending: "bg-amber-50 text-amber-700",
  submitted: "bg-blue-50 text-blue-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-700",
};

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

export function Profile({ onNavigate }: { onNavigate: (page: string) => void }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"dashboard" | "addresses" | "payments" | "settings">("dashboard");
  const [user, setUser] = useState<AuthUser | null>(getUser());

  const [profileForm, setProfileForm] = useState({ name: user?.name || "", email: user?.email || "", phone: user?.phone || "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordFormOpen, setPasswordFormOpen] = useState(false);

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [addressForm, setAddressForm] = useState<AddressInput>(emptyAddressForm);
  const [savingAddress, setSavingAddress] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  const [wishlistCount, setWishlistCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchOrders()
      .then((data) => {
        if (!cancelled) setOrders(data);
      })
      .catch((err) => {
        if (!cancelled) toast.error(err.message || "Could not load orders");
      })
      .finally(() => {
        if (!cancelled) setOrdersLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchWishlist()
      .then((items) => {
        if (!cancelled) setWishlistCount(items.length);
      })
      .catch(() => {
        if (!cancelled) setWishlistCount(0);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchAddresses()
      .then((data) => {
        if (!cancelled) setAddresses(data);
      })
      .catch((err) => {
        if (!cancelled) toast.error(err.message || "Could not load addresses");
      })
      .finally(() => {
        if (!cancelled) setAddressesLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function openAddModal() {
    setEditingAddress(null);
    setAddressForm(emptyAddressForm);
    setAddressModalOpen(true);
  }

  function openEditModal(addr: Address) {
    setEditingAddress(addr);
    setAddressForm({
      fullName: addr.fullName,
      phone: addr.phone,
      line1: addr.line1,
      line2: addr.line2 || "",
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      isDefault: addr.isDefault,
    });
    setAddressModalOpen(true);
  }

  async function handleSaveAddress() {
    if (!addressForm.fullName || !addressForm.phone || !addressForm.line1 || !addressForm.city || !addressForm.state || !addressForm.pincode) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSavingAddress(true);
    try {
      if (editingAddress) {
        const updated = await updateAddress(editingAddress.id, addressForm);
        setAddresses((prev) => {
          const next = prev.map((a) => (a.id === updated.id ? updated : a));
          // If this address just became default, unset default on all others locally.
          return updated.isDefault ? next.map((a) => (a.id === updated.id ? a : { ...a, isDefault: false })) : next;
        });
        toast.success("Address updated");
      } else {
        const created = await addAddress(addressForm);
        setAddresses((prev) => {
          const next = [...prev, created];
          return created.isDefault ? next.map((a) => (a.id === created.id ? a : { ...a, isDefault: false })) : next;
        });
        toast.success("Address added");
      }
      setAddressModalOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save address");
    } finally {
      setSavingAddress(false);
    }
  }

  async function handleDeleteAddress(id: number) {
    setDeletingId(id);
    try {
      await deleteAddress(id);
      const remaining = addresses.filter((a) => a.id !== id);
      // Backend reassigns default automatically when the default address is deleted;
      // re-fetch so the client reflects whichever address became the new default.
      const wasDefault = addresses.find((a) => a.id === id)?.isDefault;
      if (wasDefault && remaining.length > 0) {
        try {
          setAddresses(await fetchAddresses());
        } catch {
          setAddresses(remaining);
        }
      } else {
        setAddresses(remaining);
      }
      toast.success("Address removed");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete address");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSaveProfile() {
    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    setSavingProfile(true);
    try {
      const updated = await updateProfile({
        name: profileForm.name.trim(),
        email: profileForm.email.trim(),
        phone: profileForm.phone.trim() || null,
      });
      setUser(updated);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update profile");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword() {
    if (!passwordForm.current || !passwordForm.next) {
      toast.error("Please fill in both password fields.");
      return;
    }
    if (passwordForm.next.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      toast.error("New password and confirmation don't match.");
      return;
    }
    setChangingPassword(true);
    try {
      await changePassword(passwordForm.current, passwordForm.next);
      toast.success("Password updated");
      setPasswordForm({ current: "", next: "", confirm: "" });
      setPasswordFormOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not change password");
    } finally {
      setChangingPassword(false);
    }
  }

  const activeOrders = orders.filter((o) => o.orderStatus !== "delivered" && o.orderStatus !== "cancelled");
  const mostRecentOrder = [...orders].sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime())[0] || null;

  const ORDER_STAGES: OrderStatus[] = ["placed", "processing", "shipped", "delivered"];
  const ORDER_STAGE_LABEL: Record<OrderStatus, string> = {
    placed: "Placed",
    payment_confirmed: "Payment Confirmed",
    processing: "Processing",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
  };
  function orderStageIndex(status: OrderStatus): number {
    if (status === "payment_confirmed") return 0;
    const i = ORDER_STAGES.indexOf(status);
    return i === -1 ? 0 : i;
  }

  const NavItem = ({ id, icon: Icon, label }: { id: typeof activeTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-medium transition-all duration-300 ${activeTab === id ? "bg-[#3b2a2a] text-[#fdf8f4] shadow-lg shadow-[#3b2a2a]/20 translate-x-2" : "text-[#9a7e7e] hover:bg-[#fdf8f4] hover:text-[#3b2a2a]"}`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} className={activeTab === id ? "text-[#c47e8c]" : ""} />
        {label}
      </div>
      {activeTab === id && <ChevronRight size={16} className="text-[#c47e8c]" />}
    </button>
  );

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen bg-[#fdf8f4]">
      <Seo title="Your Profile | Craftzone" noindex />
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Sidebar Navigation */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-[2rem] p-6 border border-[rgba(180,140,140,0.15)] shadow-xl shadow-[rgba(180,140,140,0.05)] sticky top-24">
            
            <div className="flex items-center gap-5 mb-8 p-2">
              <div className="w-16 h-16 bg-[#fdf8f4] rounded-full border border-[#c47e8c] flex items-center justify-center overflow-hidden flex-shrink-0">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "Craftzone")}&background=fdf8f4&color=c47e8c`} alt="User Profile" />
              </div>
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold text-[#3b2a2a]">{user?.name || "Your Account"}</h2>
                <p className="text-sm text-[#c47e8c] font-medium">Craftzone Member</p>
              </div>
            </div>

            <nav className="space-y-1">
              <NavItem id="dashboard" icon={User} label="Dashboard Overview" />
              <button
                onClick={() => navigate("/orders")}
                className="w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-medium transition-all duration-300 text-[#9a7e7e] hover:bg-[#fdf8f4] hover:text-[#3b2a2a]"
              >
                <div className="flex items-center gap-3">
                  <Package size={20} />
                  Order History
                </div>
                <ChevronRight size={16} />
              </button>
              <NavItem id="addresses" icon={MapPin} label="Address Book" />
              <NavItem id="payments" icon={CreditCard} label="Payment History" />
              <NavItem id="settings" icon={Settings} label="Account Settings" />
            </nav>

            <div className="mt-8 pt-6 border-t border-[rgba(180,140,140,0.15)]">
              <button
                onClick={() => { logout(); onNavigate("login"); }}
                className="w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <LogOut size={20} /> Sign Out
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              
              {/* Dashboard */}
              {activeTab === "dashboard" && (
                <div className="space-y-8">
                  <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl text-[#3b2a2a]">
                    Welcome back, {user?.name?.split(" ")[0] || "there"}! ✨
                  </h2>

                  {/* Status Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.15)] flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#fdf8f4] text-[#c47e8c] flex items-center justify-center">
                          <Package size={24} />
                        </div>
                        <div>
                          <p className="text-[#9a7e7e] text-sm">Active Orders</p>
                          <h3 className="text-2xl font-bold text-[#3b2a2a] font-serif">{ordersLoading ? "…" : activeOrders.length}</h3>
                        </div>
                      </div>
                      <button onClick={() => navigate("/orders")} className="text-sm text-[#c47e8c] font-medium hover:underline text-left">View Orders →</button>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.15)] flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#fdf8f4] text-[#c47e8c] flex items-center justify-center">
                          <Heart size={24} />
                        </div>
                        <div>
                          <p className="text-[#9a7e7e] text-sm">Saved Designs</p>
                          <h3 className="text-2xl font-bold text-[#3b2a2a] font-serif">{wishlistCount === null ? "…" : wishlistCount}</h3>
                        </div>
                      </div>
                      <button onClick={() => navigate("/wishlist")} className="text-sm text-[#c47e8c] font-medium hover:underline text-left">View Wishlist →</button>
                    </div>
                  </div>

                  {/* Recent Order Quick View */}
                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-6">Recent Order Activity</h3>
                    {ordersLoading ? (
                      <div className="bg-white rounded-3xl p-8 border border-[rgba(180,140,140,0.15)] text-[#9a7e7e] text-sm">Loading…</div>
                    ) : !mostRecentOrder ? (
                      <div className="bg-white rounded-3xl p-8 border border-[rgba(180,140,140,0.15)] text-center">
                        <Package className="mx-auto mb-3 text-[#c47e8c]" size={28} />
                        <p className="text-[#3b2a2a] font-medium mb-1">No orders yet</p>
                        <p className="text-[#9a7e7e] text-sm">Your recent order activity will show up here.</p>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl p-8 border border-[rgba(180,140,140,0.15)] flex flex-col md:flex-row gap-8 items-center">
                        <div className="flex-1 w-full">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-bold text-[#3b2a2a]">{mostRecentOrder.orderNumber}</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                              mostRecentOrder.orderStatus === "cancelled" ? "bg-red-100 text-red-700" :
                              mostRecentOrder.orderStatus === "delivered" ? "bg-emerald-100 text-emerald-700" :
                              "bg-orange-100 text-orange-700"
                            }`}>
                              {ORDER_STAGE_LABEL[mostRecentOrder.orderStatus]}
                            </span>
                          </div>
                          <p className="text-[#9a7e7e] text-sm mb-6">
                            Placed {new Date(mostRecentOrder.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                          </p>

                          {mostRecentOrder.orderStatus !== "cancelled" && (
                            <div className="relative pt-2">
                              <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-1 bg-[#fdf8f4] rounded-full"></div>
                              <div
                                className="absolute top-1/2 -translate-y-1/2 left-0 h-1 bg-[#c47e8c] rounded-full transition-all"
                                style={{ width: `${(orderStageIndex(mostRecentOrder.orderStatus) / (ORDER_STAGES.length - 1)) * 100}%` }}
                              ></div>
                              <div className="relative flex justify-between">
                                {ORDER_STAGES.map((stage, i) => (
                                  <div
                                    key={stage}
                                    className={`w-4 h-4 rounded-full shadow-[0_0_0_4px_white] ${
                                      i <= orderStageIndex(mostRecentOrder.orderStatus) ? "bg-[#c47e8c]" : "bg-[#fdf8f4]"
                                    }`}
                                  ></div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        <button onClick={() => navigate(`/orders/${mostRecentOrder.id}`)} className="px-8 py-3 bg-[#fdf8f4] text-[#c47e8c] font-medium rounded-full hover:bg-[#f6ede6] transition-colors border border-[rgba(180,140,140,0.2)] flex-shrink-0">
                          Track Details
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Addresses */}
              {activeTab === "addresses" && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a]">Address Book</h2>
                    <button
                      onClick={openAddModal}
                      className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm font-medium hover:bg-[#b06a7a] transition-colors shadow-lg shadow-[#c47e8c]/20 flex items-center gap-2"
                    >
                      <Plus size={16} /> Add New Address
                    </button>
                  </div>

                  {addressesLoading ? (
                    <p className="text-[#9a7e7e] text-sm">Loading addresses…</p>
                  ) : addresses.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 border border-[rgba(180,140,140,0.15)] text-center">
                      <MapPin className="mx-auto mb-4 text-[#c47e8c]" size={32} />
                      <p className="text-[#3b2a2a] font-medium mb-1">No saved addresses yet</p>
                      <p className="text-[#9a7e7e] text-sm">Add an address to speed up checkout.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {addresses.map((addr) => (
                        <div key={addr.id} className={`bg-white rounded-3xl p-6 border transition-all ${addr.isDefault ? 'border-[#c47e8c] shadow-md' : 'border-[rgba(180,140,140,0.15)] shadow-sm'}`}>
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-[#fdf8f4] text-[#c47e8c] flex items-center justify-center">
                                <MapPin size={18} />
                              </div>
                              <h3 className="font-bold text-[#3b2a2a]">{addr.fullName}</h3>
                            </div>
                            {addr.isDefault && <span className="px-3 py-1 bg-[#c47e8c]/10 text-[#c47e8c] rounded-full text-xs font-bold uppercase tracking-wider">Default</span>}
                          </div>
                          <div className="space-y-1 text-[#5a4848] text-sm mb-6">
                            <p>{addr.line1}</p>
                            {addr.line2 && <p>{addr.line2}</p>}
                            <p>{addr.city}, {addr.state} {addr.pincode}</p>
                            <p>{addr.phone}</p>
                          </div>
                          <div className="flex gap-3 border-t border-[rgba(180,140,140,0.1)] pt-4">
                            <button onClick={() => openEditModal(addr)} className="flex-1 py-2 text-sm font-medium text-[#3b2a2a] hover:bg-[#fdf8f4] rounded-xl transition-colors">
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteAddress(addr.id)}
                              disabled={deletingId === addr.id}
                              className="flex-1 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50"
                            >
                              {deletingId === addr.id ? "Deleting…" : "Delete"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Payment history — Craftzone has no saved cards; every order pays either
                  via UPI/QR (with a screenshot the seller reviews) or COD, so this tab
                  shows each order's payment method + status rather than fake card data. */}
              {activeTab === "payments" && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a]">Payment History</h2>
                  </div>

                  {ordersLoading ? (
                    <p className="text-[#9a7e7e] text-sm">Loading payment history…</p>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-16 bg-[#fdf8f4] rounded-3xl">
                      <CreditCard size={40} className="mx-auto text-[#c47e8c] mb-4 opacity-60" />
                      <p className="text-[#9a7e7e]">No payments yet — place an order to see it here.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <button
                          key={order.id}
                          onClick={() => navigate(`/orders/${order.id}`)}
                          className="w-full text-left bg-white border border-[rgba(180,140,140,0.15)] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:border-[#c47e8c] transition-colors"
                        >
                          <div>
                            <p className="font-medium text-[#3b2a2a]">{order.orderNumber}</p>
                            <p className="text-sm text-[#9a7e7e]">{order.seller.name} · ₹{Number(order.totalAmount).toFixed(2)}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#fdf8f4] text-[#3b2a2a] uppercase tracking-wide">
                              {order.paymentMethod === "online" ? "Online (UPI)" : "Cash on Delivery"}
                            </span>
                            <span
                              className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                                order.orderStatus === "cancelled" ? "bg-red-50 text-red-700" : paymentStatusColor[order.payment.status]
                              }`}
                            >
                              {order.orderStatus === "cancelled"
                                ? "Cancelled"
                                : order.paymentMethod === "cod" && order.payment.status === "pending"
                                ? "Pay on delivery"
                                : paymentStatusLabel[order.payment.status]}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Settings */}
              {activeTab === "settings" && (
                <div className="space-y-8">
                  <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a] mb-8">Account Settings</h2>
                  
                  <div className="bg-white rounded-3xl p-8 border border-[rgba(180,140,140,0.15)] shadow-sm">
                    <h3 className="text-lg font-bold text-[#3b2a2a] mb-6 border-b border-[rgba(180,140,140,0.1)] pb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Full Name</label>
                        <input
                          type="text"
                          value={profileForm.name}
                          onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))}
                          className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a] transition-all font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Email Address</label>
                        <input
                          type="email"
                          value={profileForm.email}
                          onChange={(e) => setProfileForm((f) => ({ ...f, email: e.target.value }))}
                          className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a] transition-all font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Phone Number</label>
                        <input
                          type="tel"
                          value={profileForm.phone}
                          onChange={(e) => setProfileForm((f) => ({ ...f, phone: e.target.value }))}
                          className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a] transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div className="pt-8 mt-8 border-t border-[rgba(180,140,140,0.15)] flex justify-end">
                      <button
                        onClick={handleSaveProfile}
                        disabled={savingProfile}
                        className="px-10 py-4 bg-[#3b2a2a] text-white rounded-full hover:bg-[#2a1e1e] transition-colors font-bold text-lg shadow-xl shadow-[#3b2a2a]/20 disabled:opacity-50"
                      >
                        {savingProfile ? "Saving…" : "Save Changes"}
                      </button>
                    </div>

                    <h3 className="text-lg font-bold text-[#3b2a2a] mb-6 border-b border-[rgba(180,140,140,0.1)] pb-4 mt-12">Security</h3>

                    {!passwordFormOpen ? (
                      <button
                        onClick={() => setPasswordFormOpen(true)}
                        className="px-6 py-3 border border-[#c47e8c] text-[#c47e8c] font-medium rounded-full hover:bg-[#c47e8c] hover:text-white transition-colors"
                      >
                        Change Password
                      </button>
                    ) : (
                      <div className="max-w-md space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Current Password</label>
                          <input
                            type="password"
                            value={passwordForm.current}
                            onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))}
                            className="w-full px-5 py-3.5 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">New Password</label>
                          <input
                            type="password"
                            value={passwordForm.next}
                            onChange={(e) => setPasswordForm((f) => ({ ...f, next: e.target.value }))}
                            className="w-full px-5 py-3.5 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Confirm New Password</label>
                          <input
                            type="password"
                            value={passwordForm.confirm}
                            onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))}
                            className="w-full px-5 py-3.5 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a]"
                          />
                        </div>
                        <div className="flex gap-3 pt-2">
                          <button
                            onClick={() => { setPasswordFormOpen(false); setPasswordForm({ current: "", next: "", confirm: "" }); }}
                            className="px-6 py-3 rounded-full border border-[rgba(180,140,140,0.3)] text-[#3b2a2a] font-medium hover:bg-[#fdf8f4] transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleChangePassword}
                            disabled={changingPassword}
                            className="px-6 py-3 rounded-full bg-[#c47e8c] text-white font-medium hover:bg-[#b06a7a] transition-colors disabled:opacity-50"
                          >
                            {changingPassword ? "Updating…" : "Update Password"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Add / Edit Address Modal */}
      <AnimatePresence>
        {addressModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setAddressModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a]">
                  {editingAddress ? "Edit Address" : "Add New Address"}
                </h3>
                <button onClick={() => setAddressModalOpen(false)} className="text-[#9a7e7e] hover:text-[#3b2a2a]">
                  <X size={22} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    value={addressForm.fullName}
                    onChange={(e) => setAddressForm((f) => ({ ...f, fullName: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Phone</label>
                  <input
                    type="tel"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Address Line 1</label>
                  <input
                    type="text"
                    value={addressForm.line1}
                    onChange={(e) => setAddressForm((f) => ({ ...f, line1: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Address Line 2 (optional)</label>
                  <input
                    type="text"
                    value={addressForm.line2 || ""}
                    onChange={(e) => setAddressForm((f) => ({ ...f, line2: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">City</label>
                  <input
                    type="text"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm((f) => ({ ...f, city: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">State</label>
                  <input
                    type="text"
                    value={addressForm.state}
                    onChange={(e) => setAddressForm((f) => ({ ...f, state: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Pincode</label>
                  <input
                    type="text"
                    value={addressForm.pincode}
                    onChange={(e) => setAddressForm((f) => ({ ...f, pincode: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] text-[#3b2a2a]"
                  />
                </div>
                <div className="md:col-span-2 flex items-center gap-2 mt-2">
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={!!addressForm.isDefault}
                    onChange={(e) => setAddressForm((f) => ({ ...f, isDefault: e.target.checked }))}
                    className="w-4 h-4 accent-[#c47e8c]"
                  />
                  <label htmlFor="isDefault" className="text-sm text-[#3b2a2a]">Set as default address</label>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setAddressModalOpen(false)}
                  className="flex-1 py-3 rounded-full border border-[rgba(180,140,140,0.3)] text-[#3b2a2a] font-medium hover:bg-[#fdf8f4] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAddress}
                  disabled={savingAddress}
                  className="flex-1 py-3 rounded-full bg-[#c47e8c] text-white font-medium hover:bg-[#b06a7a] transition-colors disabled:opacity-50"
                >
                  {savingAddress ? "Saving…" : editingAddress ? "Save Changes" : "Add Address"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
