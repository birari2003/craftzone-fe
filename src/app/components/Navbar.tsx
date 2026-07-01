import { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/shop" },
    { label: "Designer", to: "/designer" },
    { label: "About", to: "/about" },
  ];

  return (
    <nav style={{ fontFamily: "'DM Sans', sans-serif" }} className="fixed top-0 left-0 right-0 z-50 bg-[#fdf8f4]/90 backdrop-blur-md border-b border-[rgba(180,140,140,0.15)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌸</span>
          <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#3b2a2a] tracking-wide">BloomCraft</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#9a7e7e]">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to}
              className={({ isActive }) => `hover:text-[#c47e8c] transition-colors duration-200 ${isActive ? "text-[#c47e8c]" : ""}`}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/cart" className="relative p-2 text-[#9a7e7e] hover:text-[#c47e8c] transition-colors">
            <ShoppingBag size={20} />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#c47e8c] text-white text-[10px] rounded-full flex items-center justify-center">0</span>
          </Link>
          <NavLink to="/login"
            className={({ isActive }) => `text-sm text-[#9a7e7e] hover:text-[#c47e8c] font-medium transition-colors ${isActive ? "text-[#c47e8c]" : ""}`}>
            Sign In
          </NavLink>
          <Link to="/designer"
            className="px-5 py-2 bg-[#c47e8c] text-white rounded-full text-sm hover:bg-[#b06a7a] transition-colors duration-200">
            Start Designing
          </Link>
        </div>

        <button className="md:hidden text-[#9a7e7e]" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#fdf8f4] border-t border-[rgba(180,140,140,0.15)] px-6 py-4 flex flex-col gap-4 text-sm text-[#9a7e7e]">
          {links.map((l) => (
            <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="text-left hover:text-[#c47e8c] transition-colors">{l.label}</Link>
          ))}
          <Link to="/login" onClick={() => setOpen(false)}
            className="w-full text-center px-5 py-2.5 border border-[#c47e8c] text-[#c47e8c] rounded-full hover:bg-[#c47e8c] hover:text-white transition-colors">
            Sign In
          </Link>
          <Link to="/designer" onClick={() => setOpen(false)}
            className="w-full text-center px-5 py-2.5 bg-[#c47e8c] text-white rounded-full hover:bg-[#b06a7a] transition-colors">
            Start Designing
          </Link>
        </div>
      )}
    </nav>
  );
}
