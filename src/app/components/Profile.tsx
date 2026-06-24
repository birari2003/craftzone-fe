import { useState } from "react";
import { User, Package, Heart, Settings, LogOut, MapPin, CreditCard, ChevronRight, CheckCircle2, Circle, Truck, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Profile({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "orders" | "addresses" | "payments" | "settings">("dashboard");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const orders = [
    { 
      id: "#ORD-1045", 
      date: "June 20, 2026", 
      status: "In Transit", 
      total: 50.00, 
      items: [{ name: "Resin Phone Case", qty: 2, price: 25.0 }],
      tracking: [
        { status: "Order Placed", date: "June 20, 10:00 AM", done: true },
        { status: "Processing", date: "June 21, 09:30 AM", done: true },
        { status: "Shipped", date: "June 22, 08:15 AM", done: true },
        { status: "Out for Delivery", date: "Expected June 23", done: false },
        { status: "Delivered", date: "Pending", done: false },
      ]
    },
    { 
      id: "#ORD-1029", 
      date: "June 15, 2026", 
      status: "Delivered", 
      total: 45.00, 
      items: [{ name: "Custom Floral Bouquet", qty: 1, price: 45.0 }],
      tracking: [
        { status: "Order Placed", date: "June 15, 02:00 PM", done: true },
        { status: "Processing", date: "June 16, 11:00 AM", done: true },
        { status: "Shipped", date: "June 17, 09:00 AM", done: true },
        { status: "Out for Delivery", date: "June 18, 08:30 AM", done: true },
        { status: "Delivered", date: "June 18, 04:45 PM", done: true },
      ]
    },
  ];

  const addresses = [
    { id: 1, type: "Home", name: "Zoe Smith", street: "123 Cherry Blossom Ln", city: "San Francisco", state: "CA", zip: "94110", isDefault: true },
    { id: 2, type: "Office", name: "Zoe Smith", street: "456 Tech Boulevard, Suite 300", city: "San Francisco", state: "CA", zip: "94105", isDefault: false },
  ];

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
      
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Sidebar Navigation */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-[2rem] p-6 border border-[rgba(180,140,140,0.15)] shadow-xl shadow-[rgba(180,140,140,0.05)] sticky top-24">
            
            <div className="flex items-center gap-5 mb-8 p-2">
              <div className="w-16 h-16 bg-[#fdf8f4] rounded-full border border-[#c47e8c] flex items-center justify-center overflow-hidden flex-shrink-0">
                <img src="https://ui-avatars.com/api/?name=Zoe+Smith&background=fdf8f4&color=c47e8c" alt="User Profile" />
              </div>
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold text-[#3b2a2a]">Zoe Smith</h2>
                <p className="text-sm text-[#c47e8c] font-medium">BloomCraft Member</p>
              </div>
            </div>

            <nav className="space-y-1">
              <NavItem id="dashboard" icon={User} label="Dashboard Overview" />
              <NavItem id="orders" icon={Package} label="Order History" />
              <NavItem id="addresses" icon={MapPin} label="Address Book" />
              <NavItem id="payments" icon={CreditCard} label="Payment Methods" />
              <NavItem id="settings" icon={Settings} label="Account Settings" />
            </nav>

            <div className="mt-8 pt-6 border-t border-[rgba(180,140,140,0.15)]">
              <button 
                onClick={() => onNavigate("login")}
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
                    Welcome back, Zoe! ✨
                  </h2>
                  
                  {/* Status Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[#3b2a2a] rounded-3xl p-6 text-white relative overflow-hidden shadow-xl">
                      <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#c47e8c] rounded-full blur-2xl opacity-50"></div>
                      <div className="relative z-10">
                        <p className="text-white/70 text-sm font-medium mb-1">Rewards Points</p>
                        <h3 className="text-4xl font-bold font-serif mb-4">1,250</h3>
                        <button className="text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors backdrop-blur-md border border-white/10">
                          Redeem Points
                        </button>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.15)] flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#fdf8f4] text-[#c47e8c] flex items-center justify-center">
                          <Package size={24} />
                        </div>
                        <div>
                          <p className="text-[#9a7e7e] text-sm">Active Orders</p>
                          <h3 className="text-2xl font-bold text-[#3b2a2a] font-serif">1</h3>
                        </div>
                      </div>
                      <button onClick={() => setActiveTab("orders")} className="text-sm text-[#c47e8c] font-medium hover:underline text-left">Track Order →</button>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-[rgba(180,140,140,0.15)] flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#fdf8f4] text-[#c47e8c] flex items-center justify-center">
                          <Heart size={24} />
                        </div>
                        <div>
                          <p className="text-[#9a7e7e] text-sm">Saved Designs</p>
                          <h3 className="text-2xl font-bold text-[#3b2a2a] font-serif">4</h3>
                        </div>
                      </div>
                      <button className="text-sm text-[#c47e8c] font-medium hover:underline text-left">View Designs →</button>
                    </div>
                  </div>

                  {/* Recent Order Quick View */}
                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-6">Recent Order Activity</h3>
                    <div className="bg-white rounded-3xl p-8 border border-[rgba(180,140,140,0.15)] flex flex-col md:flex-row gap-8 items-center">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-bold text-[#3b2a2a]">#ORD-1045</span>
                          <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold uppercase tracking-wide">In Transit</span>
                        </div>
                        <p className="text-[#9a7e7e] text-sm mb-6">Arriving by June 23, 2026</p>
                        
                        {/* Mini tracking bar */}
                        <div className="relative pt-2">
                          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-1 bg-[#fdf8f4] rounded-full"></div>
                          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[60%] h-1 bg-[#c47e8c] rounded-full"></div>
                          <div className="relative flex justify-between">
                            <div className="w-4 h-4 rounded-full bg-[#c47e8c] shadow-[0_0_0_4px_white]"></div>
                            <div className="w-4 h-4 rounded-full bg-[#c47e8c] shadow-[0_0_0_4px_white]"></div>
                            <div className="w-4 h-4 rounded-full bg-[#c47e8c] shadow-[0_0_0_4px_white]"></div>
                            <div className="w-4 h-4 rounded-full bg-[#fdf8f4] shadow-[0_0_0_4px_white]"></div>
                          </div>
                        </div>
                      </div>
                      <button onClick={() => { setActiveTab("orders"); setExpandedOrder("#ORD-1045"); }} className="px-8 py-3 bg-[#fdf8f4] text-[#c47e8c] font-medium rounded-full hover:bg-[#f6ede6] transition-colors border border-[rgba(180,140,140,0.2)]">
                        Track Details
                      </button>
                    </div>
                  </div>

                  {/* Rewards Section */}
                  <div className="mt-12 bg-gradient-to-r from-[#fdf8f4] to-white rounded-3xl p-8 border border-[rgba(180,140,140,0.2)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[#c47e8c] opacity-5 rounded-full blur-2xl"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div>
                        <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-2">Bloom Rewards: Gold Tier</h3>
                        <p className="text-[#9a7e7e] text-sm mb-4 max-w-sm">You are just 250 points away from reaching the Platinum tier! Unlock exclusive access to limited edition items and free priority shipping.</p>
                        
                        <div className="relative pt-2 mb-4">
                          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-2 bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-full"></div>
                          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[75%] h-2 bg-[#c47e8c] rounded-full"></div>
                        </div>
                        <div className="flex justify-between text-xs text-[#9a7e7e] font-medium">
                          <span>Gold</span>
                          <span>Platinum</span>
                        </div>
                      </div>
                      
                      <div className="shrink-0 text-center">
                        <div className="w-24 h-24 rounded-full border-4 border-[#c47e8c] flex flex-col items-center justify-center bg-white shadow-lg mx-auto mb-3">
                          <span className="text-[#c47e8c] font-bold text-xl">1,250</span>
                          <span className="text-[10px] text-[#9a7e7e] uppercase tracking-wider font-bold">Points</span>
                        </div>
                        <button className="text-[#c47e8c] text-sm font-medium hover:underline">Ways to earn &rarr;</button>
                      </div>
                    </div>
                  </div>

                  {/* Recent Support Tickets */}
                  <div className="mt-12">
                    <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-6">Recent Support Inquiries</h3>
                    <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] overflow-hidden">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-5 border-b border-[rgba(180,140,140,0.1)] items-center">
                        <div className="md:col-span-8">
                          <h4 className="font-medium text-[#3b2a2a]">Custom Resin Color Request</h4>
                          <p className="text-sm text-[#9a7e7e] mt-1">Ticket #TK-8492 • June 12, 2026</p>
                        </div>
                        <div className="md:col-span-2 text-left md:text-center">
                          <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase tracking-wider">Closed</span>
                        </div>
                        <div className="md:col-span-2 text-left md:text-right mt-2 md:mt-0">
                          <button className="text-sm text-[#c47e8c] font-medium hover:text-[#b06a7a]">View details</button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-5 items-center bg-[#fdf8f4]/30">
                        <div className="md:col-span-8">
                          <h4 className="font-medium text-[#3b2a2a]">Change shipping address for #ORD-1045</h4>
                          <p className="text-sm text-[#9a7e7e] mt-1">Ticket #TK-9102 • June 21, 2026</p>
                        </div>
                        <div className="md:col-span-2 text-left md:text-center">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">Resolved</span>
                        </div>
                        <div className="md:col-span-2 text-left md:text-right mt-2 md:mt-0">
                          <button className="text-sm text-[#c47e8c] font-medium hover:text-[#b06a7a]">View details</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders */}
              {activeTab === "orders" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-8">
                    <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a]">Order History</h2>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-white rounded-full text-sm font-medium border border-[rgba(180,140,140,0.2)] text-[#3b2a2a]">All Orders</button>
                      <button className="px-4 py-2 bg-[#fdf8f4] rounded-full text-sm font-medium border border-transparent text-[#9a7e7e] hover:text-[#3b2a2a]">Processing</button>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] overflow-hidden shadow-sm transition-all duration-300">
                        {/* Order Header */}
                        <div 
                          className="p-6 md:p-8 cursor-pointer hover:bg-[#fdf8f4]/30 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6"
                          onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                        >
                          <div className="flex items-start gap-5">
                            <div className={`p-4 rounded-2xl ${order.status === 'Delivered' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-500'}`}>
                              {order.status === 'Delivered' ? <CheckCircle2 size={28} /> : <Truck size={28} />}
                            </div>
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <h3 className="text-xl font-bold text-[#3b2a2a]">{order.id}</h3>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                  {order.status}
                                </span>
                              </div>
                              <p className="text-sm text-[#9a7e7e]">Placed on {order.date} • {order.items.length} item(s)</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between md:justify-end gap-8 border-t md:border-t-0 border-[rgba(180,140,140,0.15)] pt-4 md:pt-0 w-full md:w-auto">
                            <div className="text-left md:text-right">
                              <p className="text-xs text-[#9a7e7e] mb-1 uppercase tracking-wider font-semibold">Order Total</p>
                              <p className="text-2xl font-serif text-[#c47e8c] font-bold">${order.total.toFixed(2)}</p>
                            </div>
                            <div className={`w-10 h-10 rounded-full bg-[#fdf8f4] flex items-center justify-center text-[#c47e8c] transition-transform duration-300 ${expandedOrder === order.id ? "rotate-90" : ""}`}>
                              <ChevronRight size={20} />
                            </div>
                          </div>
                        </div>

                        {/* Order Expanded Details (Tracking) */}
                        <AnimatePresence>
                          {expandedOrder === order.id && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="border-t border-[rgba(180,140,140,0.15)] bg-[#faf6f3]"
                            >
                              <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-12">
                                {/* Items list */}
                                <div className="lg:w-1/3">
                                  <h4 className="font-bold text-[#3b2a2a] mb-4 uppercase text-xs tracking-wider">Items in Order</h4>
                                  <div className="space-y-4">
                                    {order.items.map((item, idx) => (
                                      <div key={idx} className="flex justify-between items-center text-sm">
                                        <div className="text-[#3b2a2a]"><span className="text-[#9a7e7e] mr-2">{item.qty}x</span> {item.name}</div>
                                        <div className="font-medium text-[#3b2a2a]">${item.price.toFixed(2)}</div>
                                      </div>
                                    ))}
                                  </div>
                                  <button className="mt-8 px-6 py-2 border border-[#c47e8c] text-[#c47e8c] rounded-full text-sm font-medium hover:bg-[#c47e8c] hover:text-white transition-colors w-full">
                                    View Receipt
                                  </button>
                                </div>

                                {/* Tracking Timeline */}
                                <div className="lg:w-2/3 border-t lg:border-t-0 lg:border-l border-[rgba(180,140,140,0.2)] pt-8 lg:pt-0 lg:pl-12">
                                  <h4 className="font-bold text-[#3b2a2a] mb-6 uppercase text-xs tracking-wider">Tracking Updates</h4>
                                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[11px] before:w-0.5 before:bg-[rgba(180,140,140,0.2)]">
                                    {order.tracking.map((track, idx) => (
                                      <div key={idx} className="relative flex items-start gap-6">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ${track.done ? 'bg-[#c47e8c] text-white shadow-[0_0_0_4px_#faf6f3]' : 'bg-white border-2 border-[rgba(180,140,140,0.3)] shadow-[0_0_0_4px_#faf6f3]'}`}>
                                          {track.done ? <CheckCircle2 size={14} /> : <Circle size={8} className="text-[#9a7e7e]" fill="currentColor" />}
                                        </div>
                                        <div>
                                          <p className={`font-medium ${track.done ? 'text-[#3b2a2a]' : 'text-[#9a7e7e]'}`}>{track.status}</p>
                                          <p className="text-xs text-[#9a7e7e] mt-1 flex items-center gap-1">
                                            {track.done ? <Clock size={12} /> : null} {track.date}
                                          </p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Addresses */}
              {activeTab === "addresses" && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a]">Address Book</h2>
                    <button className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm font-medium hover:bg-[#b06a7a] transition-colors shadow-lg shadow-[#c47e8c]/20">
                      + Add New Address
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {addresses.map((addr) => (
                      <div key={addr.id} className={`bg-white rounded-3xl p-6 border transition-all ${addr.isDefault ? 'border-[#c47e8c] shadow-md' : 'border-[rgba(180,140,140,0.15)] shadow-sm'}`}>
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#fdf8f4] text-[#c47e8c] flex items-center justify-center">
                              <MapPin size={18} />
                            </div>
                            <h3 className="font-bold text-[#3b2a2a]">{addr.type}</h3>
                          </div>
                          {addr.isDefault && <span className="px-3 py-1 bg-[#c47e8c]/10 text-[#c47e8c] rounded-full text-xs font-bold uppercase tracking-wider">Default</span>}
                        </div>
                        <div className="space-y-1 text-[#5a4848] text-sm mb-6">
                          <p className="font-medium text-[#3b2a2a]">{addr.name}</p>
                          <p>{addr.street}</p>
                          <p>{addr.city}, {addr.state} {addr.zip}</p>
                          <p>United States</p>
                        </div>
                        <div className="flex gap-3 border-t border-[rgba(180,140,140,0.1)] pt-4">
                          <button className="flex-1 py-2 text-sm font-medium text-[#3b2a2a] hover:bg-[#fdf8f4] rounded-xl transition-colors">Edit</button>
                          <button className="flex-1 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-colors">Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Payments */}
              {activeTab === "payments" && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a]">Payment Methods</h2>
                    <button className="px-6 py-3 bg-[#c47e8c] text-white rounded-full text-sm font-medium hover:bg-[#b06a7a] transition-colors shadow-lg shadow-[#c47e8c]/20">
                      + Add Payment Method
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mock Credit Card */}
                    <div className="bg-gradient-to-br from-[#3b2a2a] to-[#2a1e1e] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                      <div className="absolute -right-20 -bottom-20 w-64 h-64 border-4 border-white/10 rounded-full"></div>
                      <div className="absolute -right-10 -bottom-10 w-48 h-48 border-4 border-white/5 rounded-full"></div>
                      <div className="relative z-10">
                        <div className="flex justify-between items-center mb-10">
                          <CreditCard size={28} className="opacity-80" />
                          <div className="font-bold italic text-xl tracking-wider">VISA</div>
                        </div>
                        <div className="text-2xl font-mono tracking-[0.2em] mb-6 opacity-90">
                          •••• •••• •••• 4242
                        </div>
                        <div className="flex justify-between items-end text-sm opacity-80 uppercase tracking-widest font-medium">
                          <div>
                            <p className="text-[10px] opacity-60 mb-1">Cardholder</p>
                            <p>Zoe Smith</p>
                          </div>
                          <div>
                            <p className="text-[10px] opacity-60 mb-1">Expires</p>
                            <p>12/28</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Settings */}
              {activeTab === "settings" && (
                <div className="space-y-8">
                  <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a] mb-8">Account Settings</h2>
                  
                  <div className="bg-white rounded-3xl p-8 border border-[rgba(180,140,140,0.15)] shadow-sm">
                    <h3 className="text-lg font-bold text-[#3b2a2a] mb-6 border-b border-[rgba(180,140,140,0.1)] pb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">First Name</label>
                        <input type="text" defaultValue="Zoe" className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a] transition-all font-medium" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Last Name</label>
                        <input type="text" defaultValue="Smith" className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a] transition-all font-medium" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-[#9a7e7e] uppercase tracking-wider mb-2">Email Address</label>
                        <input type="email" defaultValue="zoe.smith@example.com" className="w-full px-5 py-4 rounded-2xl bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] text-[#3b2a2a] transition-all font-medium" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#3b2a2a] mb-6 border-b border-[rgba(180,140,140,0.1)] pb-4 mt-12">Security</h3>
                    <div className="space-y-4">
                      <button className="px-6 py-3 border border-[#c47e8c] text-[#c47e8c] font-medium rounded-full hover:bg-[#c47e8c] hover:text-white transition-colors">
                        Change Password
                      </button>
                      <button className="px-6 py-3 border border-[rgba(180,140,140,0.3)] text-[#3b2a2a] font-medium rounded-full hover:bg-[#fdf8f4] transition-colors ml-4">
                        Enable Two-Factor Authentication
                      </button>
                    </div>

                    <div className="pt-10 mt-10 border-t border-[rgba(180,140,140,0.15)] flex justify-end">
                      <button className="px-10 py-4 bg-[#3b2a2a] text-white rounded-full hover:bg-[#2a1e1e] transition-colors font-bold text-lg shadow-xl shadow-[#3b2a2a]/20">
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
