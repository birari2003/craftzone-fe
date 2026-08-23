import React, { useState } from "react";
import { registerCustomer } from "../../service/authService";
import { Seo } from "./Seo";

interface Props {
  onNavigate: (page: "home" | "shop" | "login" | "register") => void;
}

export function Register({ onNavigate }: Props) {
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
      await registerCustomer({ name, email, phone, password });
      // registerCustomer already stores the auth token/session, so the user
      // is logged in at this point — send them home instead of back to the
      // login form (which would confusingly show a login prompt to an
      // already-authenticated user).
      setSuccess("Account created successfully! Redirecting...");
      setTimeout(() => {
        onNavigate("home");
      }, 1500);
    } catch (err: any) {
      setError(err.message || "Something went wrong during registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="min-h-screen flex items-center justify-center bg-[#fdf8f4] px-6 pt-24 pb-12">
      <Seo title="Create Account | Craftzone" noindex />
      <div className="w-full max-w-md bg-white border border-[rgba(180,140,140,0.15)] rounded-2xl p-8 shadow-sm">
        <div className="text-center mb-8">
          <span className="text-4xl">🌸</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl font-bold text-[#3b2a2a] mt-3">Customer Sign Up</h2>
          <p className="text-[#9a7e7e] mt-2 text-sm">Join Craftzone to shop and save your favorite handmade crafts</p>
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
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="john@example.com"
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
              placeholder="e.g. +1234567890"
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
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-[rgba(180,140,140,0.1)] text-center text-sm text-[#9a7e7e]">
          Already have an account?{" "}
          <button onClick={() => onNavigate("login")} className="text-[#c47e8c] hover:underline font-medium">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
