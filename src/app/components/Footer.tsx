import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-[#fdf8f4] border-t border-[rgba(180,140,140,0.15)] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">🌸</span>
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a]">BloomCraft</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm leading-relaxed">
              Trending handmade gifts — floral hoodies, resin art, custom phone cases & more. Designed by you, crafted by us.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4 text-sm">Products</h4>
            <ul className="flex flex-col gap-2">
              {["Floral Hoodies", "Resin Keychains", "Phone Cases", "Resin Frames", "Floral Bouquets"].map(item => (
                <li key={item}>
                  <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4 text-sm">Company</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link to="/about" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">About Us</Link>
              </li>
              <li>
                <Link to="/about" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Our Story</Link>
              </li>
              <li>
                <Link to="/gallery" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Gallery</Link>
              </li>
              <li>
                <Link to="/contact" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Contact</Link>
              </li>
              <li>
                <Link to="/blog" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Blog</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] mb-4 text-sm">Support</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link to="/contact" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Shipping Info</Link>
              </li>
              <li>
                <Link to="/designer" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Custom Orders</Link>
              </li>
              <li>
                <Link to="/contact" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Returns</Link>
              </li>
              <li>
                <Link to="/profile" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">Track Order</Link>
              </li>
              <li>
                <Link to="/contact" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#9a7e7e] text-sm hover:text-[#c47e8c] transition-colors text-left">FAQ</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(180,140,140,0.15)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c9a8b0] text-xs">
            © 2026 BloomCraft. All rights reserved. Made with 🌸 in India.
          </p>
          <div className="flex items-center gap-5">
            {["Instagram", "Pinterest", "WhatsApp"].map(s => (
              <a key={s} href="#" style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#c9a8b0] text-xs hover:text-[#c47e8c] transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
