import React, { useState } from "react";
import { registerAdmin } from "../../service/adminService";

interface Props {
  onNavigate: (page: "home" | "shop" | "login" | "register" | "admin-register") => void;
}

export function AdminRegister({ onNavigate }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await registerAdmin({ name, email, phone, password, roleId: 1 });
      setSuccess("Seller Account registered successfully! Redirecting to Login...");
      setTimeout(() => {
        onNavigate("login");
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Failed to register merchant account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="min-h-screen flex items-center justify-center bg-[#fdf8f4] px-6 pt-24 pb-12">
      <div className="w-full max-w-md bg-white border border-[rgba(180,140,140,0.15)] rounded-2xl p-8 shadow-sm">
        <div className="text-center mb-8">
          <span className="text-4xl">💼</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl font-bold text-[#3b2a2a] mt-3">Seller Registration</h2>
          <p className="text-[#9a7e7e] mt-2 text-sm">Register your merchant profile to list and sell flower crafts</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-50 text-green-600 text-sm rounded-lg border border-green-100">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-1.5">Company / Seller Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="e.g. Flora Boutique"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-1.5">Business Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="partner@bloomcraft.com"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-1.5">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="+1234567890"
            />
          </div>


          <div>
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-[#c47e8c] hover:bg-[#b06a7a] text-white rounded-full font-medium text-sm transition-colors duration-200 shadow-sm disabled:opacity-50"
          >
            {loading ? "Registering Seller Account..." : "Register as Seller"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-[rgba(180,140,140,0.1)] text-center text-sm text-[#9a7e7e]">
          Want to register as a customer?{" "}
          <button onClick={() => onNavigate("register")} className="text-[#c47e8c] hover:underline font-medium">
            Sign Up here
          </button>
        </div>
      </div>
    </div>
  );
}
