import { useEffect, useRef, useState } from "react";
import {
  ShoppingBag, Menu, X, Package, Heart, ChevronDown, Store,
  Droplet, Flower2, Scissors, Home, Gem, Gift, Palette, ArrowRight,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { fetchCart } from "../../service/cartService";
import { isAuthenticated } from "../../service/authService";
import { fetchCategories, type Category } from "../../service/categoryService";
import { SELLER_PANEL_REGISTER_URL } from "../../utils/urls";

// Categories/subcategories don't always have a slug in seed data — fall back
// to the numeric id so every entry still has a stable, URL-safe key.
function categoryKey(c: { id: number; slug: string | null }): string {
  return c.slug || String(c.id);
}

// Category names are admin-defined, so match by keyword and fall back to a
// cycling generic style rather than requiring an exact name match.
const CATEGORY_ICON_RULES: { match: RegExp; Icon: typeof Package }[] = [
  { match: /resin/i, Icon: Droplet },
  { match: /floral|flower/i, Icon: Flower2 },
  { match: /crochet/i, Icon: Scissors },
  { match: /home|decor/i, Icon: Home },
  { match: /accessor|jewel/i, Icon: Gem },
  { match: /gift/i, Icon: Gift },
  { match: /art|craft/i, Icon: Palette },
];

const CATEGORY_PALETTE = [
  { bg: "#f9dde5", color: "#c47e8c" },
  { bg: "#e8d5f0", color: "#9b72bc" },
  { bg: "#fce8d5", color: "#d4845e" },
  { bg: "#d5eae0", color: "#4a9e72" },
  { bg: "#dce8f5", color: "#5e88c4" },
  { bg: "#f5e8d5", color: "#c49b5e" },
];

function categoryVisual(name: string, index: number) {
  const rule = CATEGORY_ICON_RULES.find((r) => r.match.test(name));
  return { Icon: rule?.Icon ?? Package, ...CATEGORY_PALETTE[index % CATEGORY_PALETTE.length] };
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [loggedIn, setLoggedIn] = useState(isAuthenticated());
  const [refreshKey, setRefreshKey] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  useEffect(() => {
    setShopMenuOpen(false);
    setOpen(false);
  }, [location.pathname, location.search]);

  function openShopMenu() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setShopMenuOpen(true);
  }

  function scheduleCloseShopMenu() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setShopMenuOpen(false), 150);
  }

  useEffect(() => {
    setLoggedIn(isAuthenticated());
    if (!isAuthenticated()) {
      setCartCount(0);
      return;
    }
    let cancelled = false;
    fetchCart()
      .then((cart) => {
        if (!cancelled) setCartCount(cart.items.reduce((acc, i) => acc + i.quantity, 0));
      })
      .catch(() => {
        if (!cancelled) setCartCount(0);
      });
    return () => {
      cancelled = true;
    };
  }, [location.pathname, refreshKey]);

  // Checkout clears the server-side cart without a route change (the page just
  // advances through internal steps), so listen for an explicit signal to refetch.
  useEffect(() => {
    const handler = () => setRefreshKey((k) => k + 1);
    window.addEventListener("cart:updated", handler);
    return () => window.removeEventListener("cart:updated", handler);
  }, []);

  const links = [{ label: "About", to: "/about" }];

  return (
    <nav style={{ fontFamily: "'DM Sans', sans-serif" }} className="fixed top-0 left-0 right-0 z-50 bg-[#fdf8f4]/90 backdrop-blur-md border-b border-[rgba(180,140,140,0.15)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌸</span>
          <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] tracking-wide">Craftzone</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#9a7e7e]">
          <NavLink to="/"
            className={({ isActive }) => `hover:text-[#c47e8c] transition-colors duration-200 ${isActive ? "text-[#c47e8c]" : ""}`}>
            Home
          </NavLink>

          <div className="relative" onMouseEnter={openShopMenu} onMouseLeave={scheduleCloseShopMenu}>
            <NavLink to="/shop"
              className={({ isActive }) => `flex items-center gap-1 hover:text-[#c47e8c] transition-colors duration-200 ${isActive || shopMenuOpen ? "text-[#c47e8c]" : ""}`}>
              Shop
              <ChevronDown size={14} className={`transition-transform duration-200 ${shopMenuOpen ? "rotate-180" : ""}`} />
            </NavLink>

            {shopMenuOpen && categories.length > 0 && (
              <div
                className="fixed left-0 right-0 top-16 bg-white border-t border-b border-[rgba(180,140,140,0.15)] shadow-xl shadow-[#3b2a2a]/5 z-40"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
                  {categories.map((cat, i) => {
                    const { Icon, bg, color } = categoryVisual(cat.name, i);
                    return (
                      <div key={cat.id} className="group/cat">
                        <Link
                          to={`/shop?category=${categoryKey(cat)}`}
                          className="flex items-center gap-2.5 mb-3.5"
                        >
                          <span
                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/cat:scale-110"
                            style={{ backgroundColor: bg, color }}
                          >
                            <Icon size={17} strokeWidth={1.75} />
                          </span>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#3b2a2a] group-hover/cat:text-[#c47e8c] transition-colors">
                            {cat.name}
                          </span>
                        </Link>
                        <div className="flex flex-col gap-1.5 pl-[46px]">
                          {(cat.subCategories || []).map((sub) => (
                            <Link
                              key={sub.id}
                              to={`/shop?category=${categoryKey(cat)}&subcategory=${categoryKey(sub)}`}
                              className="text-sm text-[#9a7e7e] hover:text-[#c47e8c] hover:translate-x-0.5 transition-all duration-150 w-fit"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="border-t border-[rgba(180,140,140,0.12)] bg-[#fdf8f4]">
                  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center">
                    <Link
                      to="/shop"
                      className="group/all inline-flex items-center gap-1.5 text-sm font-medium text-[#c47e8c] hover:text-[#b06a7a] transition-colors"
                    >
                      View all products
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover/all:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {links.map((l) => (
            <NavLink key={l.label} to={l.to}
              className={({ isActive }) => `hover:text-[#c47e8c] transition-colors duration-200 ${isActive ? "text-[#c47e8c]" : ""}`}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {loggedIn && (
            <NavLink to="/orders"
              className={({ isActive }) => `p-2 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors ${isActive ? "text-[#c47e8c]" : ""}`}
              title="My Orders">
              <Package size={20} />
            </NavLink>
          )}
          {loggedIn && (
            <NavLink to="/wishlist"
              className={({ isActive }) => `p-2 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors ${isActive ? "text-[#c47e8c]" : ""}`}
              title="Wishlist">
              <Heart size={20} />
            </NavLink>
          )}
          <Link to="/cart" className="relative p-2 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#c47e8c] text-white text-[10px] rounded-full flex items-center justify-center">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>
          {loggedIn ? (
            <NavLink to="/profile"
              className={({ isActive }) => `text-sm text-[#9a7e7e] hover:text-[#c47e8c] font-medium transition-colors ${isActive ? "text-[#c47e8c]" : ""}`}>
              My Account
            </NavLink>
          ) : (
            <NavLink to="/login"
              className={({ isActive }) => `text-sm text-[#9a7e7e] hover:text-[#c47e8c] font-medium transition-colors ${isActive ? "text-[#c47e8c]" : ""}`}>
              Sign In
            </NavLink>
          )}
          <a
            href={SELLER_PANEL_REGISTER_URL}
            className="flex items-center gap-1.5 px-5 py-2 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors duration-200"
          >
            <Store size={15} />
            Sell on Craftzone
          </a>
        </div>

        <button className="md:hidden text-[#9a7e7e]" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#fdf8f4] border-t border-[rgba(180,140,140,0.15)] px-6 py-4 flex flex-col gap-4 text-sm text-[#9a7e7e]">
          <Link to="/" onClick={() => setOpen(false)} className="text-left hover:text-[#c47e8c] transition-colors">Home</Link>

          <div>
            <button
              onClick={() => setMobileShopOpen((v) => !v)}
              className="w-full flex items-center justify-between text-left hover:text-[#c47e8c] transition-colors"
            >
              Shop
              <ChevronDown size={16} className={`transition-transform duration-200 ${mobileShopOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileShopOpen && (
              <div className="mt-3 pl-3 border-l border-[rgba(180,140,140,0.2)] flex flex-col gap-4">
                {categories.map((cat, i) => {
                  const { Icon, bg, color } = categoryVisual(cat.name, i);
                  return (
                    <div key={cat.id}>
                      <Link
                        to={`/shop?category=${categoryKey(cat)}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 mb-2"
                      >
                        <span
                          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: bg, color }}
                        >
                          <Icon size={14} strokeWidth={1.75} />
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#3b2a2a] hover:text-[#c47e8c] transition-colors">
                          {cat.name}
                        </span>
                      </Link>
                      <div className="flex flex-col gap-1.5 pl-9">
                        {(cat.subCategories || []).map((sub) => (
                          <Link
                            key={sub.id}
                            to={`/shop?category=${categoryKey(cat)}&subcategory=${categoryKey(sub)}`}
                            onClick={() => setOpen(false)}
                            className="text-sm text-[#9a7e7e] hover:text-[#c47e8c] transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <Link to="/shop" onClick={() => setOpen(false)} className="text-sm font-medium text-[#c47e8c] hover:text-[#b06a7a] transition-colors">
                  View all products →
                </Link>
              </div>
            )}
          </div>
          {links.map((l) => (
            <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="text-left hover:text-[#c47e8c] transition-colors">{l.label}</Link>
          ))}
          {loggedIn && (
            <Link to="/orders" onClick={() => setOpen(false)} className="text-left hover:text-[#c47e8c] transition-colors">My Orders</Link>
          )}
          {loggedIn && (
            <Link to="/wishlist" onClick={() => setOpen(false)} className="text-left hover:text-[#c47e8c] transition-colors">Wishlist</Link>
          )}
          <Link to={loggedIn ? "/profile" : "/login"} onClick={() => setOpen(false)}
            className="w-full text-center px-5 py-2.5 border border-[#c47e8c] text-[#c47e8c] rounded-full hover:bg-[#c47e8c] hover:text-white transition-colors">
            {loggedIn ? "My Account" : "Sign In"}
          </Link>
          <a
            href={SELLER_PANEL_REGISTER_URL}
            className="w-full flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-colors"
          >
            <Store size={15} />
            Sell on Craftzone
          </a>
        </div>
      )}
    </nav>
  );
}
