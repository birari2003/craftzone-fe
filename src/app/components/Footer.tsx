import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Store } from "lucide-react";
import { fetchCategories, type Category } from "../../service/categoryService";
import { SELLER_PANEL_REGISTER_URL } from "../../utils/urls";

// Categories/subcategories don't always have a slug in seed data — fall back
// to the numeric id so every entry still has a stable, URL-safe key. Mirrors
// the same helper in Navbar.tsx and Shop.tsx.
function categoryKey(c: { id: number; slug: string | null }): string {
  return c.slug || String(c.id);
}

export function Footer() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetchCategories()
      .then((data) => setCategories(data.filter((c) => c.status === "active").slice(0, 6)))
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-[#fdf8f4] border-t border-[rgba(180,140,140,0.15)] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">🌸</span>
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a]">Craftzone</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm leading-relaxed mb-5">
              A marketplace for independent craft sellers — floral hoodies, resin art, custom phone cases & more, each piece handmade to order.
            </p>
            <a
              href={SELLER_PANEL_REGISTER_URL}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c47e8c] hover:text-[#b06a7a] transition-colors"
            >
              <Store size={14} />
              Sell on Craftzone
            </a>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4 text-sm">Shop by Category</h4>
            <ul className="flex flex-col gap-2">
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/shop?category=${categoryKey(cat)}`}
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))
              ) : (
                <li>
                  <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">
                    Browse All Products
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4 text-sm">Company</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link to="/about" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">About Us</Link>
              </li>
              <li>
                <Link to="/contact" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4 text-sm">My Account</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link to="/orders" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">My Orders</Link>
              </li>
              <li>
                <Link to="/wishlist" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Wishlist</Link>
              </li>
              <li>
                <Link to="/cart" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Cart</Link>
              </li>
              <li>
                <Link to="/contact" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Help &amp; Support</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(180,140,140,0.15)] pt-8 text-center">
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c9a8b0] text-xs">
            © {new Date().getFullYear()} Craftzone. All rights reserved. Made with 🌸 in India.
          </p>
        </div>
      </div>
    </footer>
  );
}
