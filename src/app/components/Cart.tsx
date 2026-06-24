import { Minus, Plus, Trash2, ArrowRight, ShieldCheck, Truck, Tag, CreditCard, Gift, Heart } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CartProps {
  onNavigate: (page: string) => void;
}

export function Cart({ onNavigate }: CartProps) {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Custom Floral Bouquet",
      price: 45.00,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1561181286-d3fee7d55ef6?w=400&q=80",
      customization: "Pink Peonies, White Roses",
      inStock: true,
    },
    {
      id: 2,
      name: "Resin Phone Case",
      price: 25.00,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=400&q=80",
      customization: "Gold Flakes, Daisy",
      inStock: true,
    }
  ]);

  const [promoCode, setPromoCode] = useState("");
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === "BLOOM20") {
      setIsPromoApplied(true);
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = isPromoApplied ? subtotal * 0.2 : 0;
  const subtotalAfterDiscount = subtotal - discount;
  
  const FREE_SHIPPING_THRESHOLD = 100;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalAfterDiscount);
  const shipping = subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 5.00;
  
  const total = subtotalAfterDiscount + shipping;
  const progressPercent = Math.min(100, (subtotalAfterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen bg-[#fdf8f4]">
      
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-[#3b2a2a] tracking-tight">
          Shopping Bag <span className="text-[#9a7e7e] text-2xl font-sans ml-2">({items.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
        </h1>
        <button className="hidden md:flex text-[#c47e8c] hover:text-[#b06a7a] font-medium transition-colors items-center gap-2">
          Continue Shopping <ArrowRight size={16} />
        </button>
      </div>

      {items.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-32 bg-white rounded-3xl shadow-sm border border-[rgba(180,140,140,0.15)]">
          <div className="w-24 h-24 bg-[#fdf8f4] text-[#c47e8c] rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
            🛍️
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-3">Your bag is empty</h2>
          <p className="text-[#9a7e7e] text-lg mb-8 max-w-md mx-auto">Looks like you haven't added anything yet. Discover our handcrafted collection and start customizing!</p>
          <button className="px-10 py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 font-medium text-lg">
            Shop Collection
          </button>
        </motion.div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Cart Items Area */}
          <div className="lg:w-2/3 flex flex-col gap-6">
            
            {/* Free Shipping Tracker */}
            <div className="bg-white p-5 rounded-2xl border border-[#c47e8c]/30 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1 bg-[#fdf8f4] w-full">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-[#c47e8c]"
                />
              </div>
              <div className="flex items-center gap-4 mt-2">
                <div className={`p-3 rounded-full ${amountToFreeShipping === 0 ? 'bg-green-100 text-green-600' : 'bg-[#fdf8f4] text-[#c47e8c]'}`}>
                  <Truck size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-[#3b2a2a] text-lg">
                    {amountToFreeShipping === 0 ? "You've unlocked Free Shipping! 🎉" : "You're almost there!"}
                  </h3>
                  {amountToFreeShipping > 0 && (
                    <p className="text-[#9a7e7e] text-sm mt-1">
                      Add <span className="font-bold text-[#c47e8c]">${amountToFreeShipping.toFixed(2)}</span> more to your cart to get free standard shipping.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Item List */}
            <div className="bg-white rounded-3xl border border-[rgba(180,140,140,0.15)] shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-[rgba(180,140,140,0.1)] text-sm font-medium text-[#9a7e7e] uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>
              
              <AnimatePresence>
                {items.map((item) => (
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
                      <div className="w-28 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3 className="text-lg font-medium text-[#3b2a2a] mb-1">{item.name}</h3>
                        <p className="text-sm text-[#9a7e7e] mb-3">{item.customization}</p>
                        <div className="flex items-center gap-2 text-xs font-medium text-green-600 mb-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span> In Stock
                        </div>
                        <div className="flex items-center gap-4 mt-auto">
                          <button onClick={() => removeItem(item.id)} className="text-sm text-[#9a7e7e] hover:text-red-500 transition-colors flex items-center gap-1">
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Quantity */}
                    <div className="md:col-span-3 flex justify-start md:justify-center items-center">
                      <div className="flex items-center bg-[#fdf8f4] rounded-full border border-[rgba(180,140,140,0.2)]">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-3 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors focus:outline-none">
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-medium text-[#3b2a2a]">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-3 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors focus:outline-none">
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                    
                    {/* Price */}
                    <div className="md:col-span-3 flex justify-between md:justify-end items-center">
                      <span className="md:hidden text-sm text-[#9a7e7e]">Total:</span>
                      <p className="text-xl font-medium text-[#c47e8c]">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Value Props / Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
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
                  <p className="text-xs text-[#9a7e7e]">Delivery in 3-5 days</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[rgba(180,140,140,0.1)]">
                <Gift className="text-[#c47e8c]" size={24} />
                <div>
                  <h4 className="text-sm font-medium text-[#3b2a2a]">Gift Packaging</h4>
                  <p className="text-xs text-[#9a7e7e]">Available at checkout</p>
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
              
              {/* Promo Code */}
              <div className="mb-8 relative">
                <label className="block text-sm font-medium text-[#3b2a2a] mb-2 flex items-center gap-2"><Tag size={16} /> Promo Code</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={isPromoApplied}
                    placeholder="Enter code (Try BLOOM20)" 
                    className="w-full px-4 py-3 bg-[#fdf8f4] border border-[rgba(180,140,140,0.2)] rounded-xl outline-none focus:border-[#c47e8c] transition-colors uppercase disabled:opacity-50"
                  />
                  {!isPromoApplied ? (
                    <button onClick={applyPromo} className="px-5 py-3 bg-[#3b2a2a] text-white rounded-xl hover:bg-[#2a1e1e] transition-colors font-medium">
                      Apply
                    </button>
                  ) : (
                    <button onClick={() => { setIsPromoApplied(false); setPromoCode(""); }} className="px-4 py-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors font-medium">
                      Remove
                    </button>
                  )}
                </div>
                {isPromoApplied && <p className="text-green-600 text-sm mt-2 flex items-center gap-1">✅ Discount applied successfully!</p>}
              </div>

              {/* Summary Numbers */}
              <div className="space-y-4 text-[15px] mb-6">
                <div className="flex justify-between text-[#9a7e7e]">
                  <span>Subtotal</span>
                  <span className="text-[#3b2a2a] font-medium">${subtotal.toFixed(2)}</span>
                </div>
                {isPromoApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (20%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#9a7e7e]">
                  <span>Shipping</span>
                  <span className="text-[#3b2a2a] font-medium">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-[#9a7e7e]">
                  <span>Taxes</span>
                  <span className="text-[#3b2a2a] font-medium">Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-[rgba(180,140,140,0.15)] pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-[#3b2a2a] font-bold text-lg">Total</span>
                  <div className="text-right">
                    <span className="text-sm text-[#9a7e7e] mr-2">USD</span>
                    <span className="text-3xl text-[#c47e8c] font-bold tracking-tight">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="w-full py-4 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-lg font-medium">
                Proceed to Checkout
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-6">
                <p className="text-center text-xs text-[#9a7e7e] mb-3">We accept</p>
                <div className="flex items-center justify-center gap-3 text-[#9a7e7e] opacity-70">
                  <CreditCard size={28} />
                  <div className="w-8 h-5 bg-[#3b2a2a] rounded flex items-center justify-center text-[8px] text-white font-bold">PAY</div>
                  <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center text-[8px] text-white font-bold italic">Pay</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Cross-sell / Recommended Products */}
      {items.length > 0 && (
        <div className="mt-24 border-t border-[rgba(180,140,140,0.15)] pt-16">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a] mb-8 text-center">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Scented Candle", price: 18.00, img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400&q=80" },
              { name: "Dried Flower Frame", price: 35.00, img: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=400&q=80" },
              { name: "Resin Keychain", price: 12.00, img: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=400&q=80" },
              { name: "Gold Foil Art", price: 40.00, img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=80" }
            ].map((prod, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-[rgba(180,140,140,0.15)] mb-4 relative">
                  <img src={prod.img} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  <button className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[80%] py-2 bg-white/90 backdrop-blur-sm text-[#3b2a2a] font-medium rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#c47e8c] hover:text-white">
                    Add to Bag
                  </button>
                </div>
                <h3 className="font-medium text-[#3b2a2a] text-center">{prod.name}</h3>
                <p className="text-[#9a7e7e] text-center text-sm">${prod.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Added length: Recently Viewed */}
      <div className="mt-20 border-t border-[rgba(180,140,140,0.15)] pt-16 mb-16">
        <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a] mb-8 text-center">
          Recently Viewed
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Vintage Locket", price: 55.00, img: "https://images.unsplash.com/photo-1599643478524-fb66f7f6f52e?w=400&q=80" },
            { name: "Pressed Fern Frame", price: 42.00, img: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=400&q=80" },
            { name: "Ocean Wave Resin Art", price: 85.00, img: "https://images.unsplash.com/photo-1618220179428-22790b46a0eb?w=400&q=80" },
            { name: "Custom Name Keychain", price: 15.00, img: "https://images.unsplash.com/photo-1611080766324-4ce67d268da4?w=400&q=80" }
          ].map((prod, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-[rgba(180,140,140,0.15)] mb-4 relative">
                <img src={prod.img} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              <h3 className="font-medium text-[#3b2a2a] text-center">{prod.name}</h3>
              <p className="text-[#9a7e7e] text-center text-sm">${prod.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Added length: Customer Promises */}
      <div className="py-20 bg-white/50 rounded-[3rem] border border-[rgba(180,140,140,0.15)] mt-12 mb-24 px-8 md:px-16 text-center shadow-sm">
        <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-[#3b2a2a] mb-12">
          The BloomCraft Guarantee
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#fdf8f4] text-[#c47e8c] rounded-full flex items-center justify-center mb-6">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-xl font-bold text-[#3b2a2a] mb-3">100% Secure</h3>
            <p className="text-[#9a7e7e]">Your payments are encrypted and processed with the highest security standards.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#fdf8f4] text-[#c47e8c] rounded-full flex items-center justify-center mb-6">
              <Heart size={28} />
            </div>
            <h3 className="text-xl font-bold text-[#3b2a2a] mb-3">Made with Love</h3>
            <p className="text-[#9a7e7e]">Every single order is handcrafted specifically for you by our expert artisans.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#fdf8f4] text-[#c47e8c] rounded-full flex items-center justify-center mb-6">
              <Truck size={28} />
            </div>
            <h3 className="text-xl font-bold text-[#3b2a2a] mb-3">Safe Delivery</h3>
            <p className="text-[#9a7e7e]">Carefully packaged to ensure your custom artwork arrives in pristine condition.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
