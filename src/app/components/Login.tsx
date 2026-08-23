import React, { useState } from "react";
import { login } from "../../service/authService";
import { SELLER_PANEL_LOGIN_URL } from "../../utils/urls";
import { Seo } from "./Seo";

interface Props {
  onNavigate: (page: "home" | "shop" | "login" | "register") => void;
}

export function Login({ onNavigate }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [sellerNotice, setSellerNotice] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    setSellerNotice(false);

    try {
      const { user } = await login(email, password);

      if (user.role === "customer") {
        setSuccess(`Welcome back, ${user.name}!`);
        setTimeout(() => {
          onNavigate("home");
        }, 1200);
      } else {
        // A seller/admin account exists but this is the shopper-facing site.
        setSellerNotice(true);
      }
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="min-h-screen flex items-center justify-center bg-[#fdf8f4] px-6 pt-24 pb-12">
      <Seo title="Login | Craftzone" noindex />
      <div className="w-full max-w-md bg-white border border-[rgba(180,140,140,0.15)] rounded-2xl p-8 shadow-sm">
        <div className="text-center mb-8">
          <span className="text-4xl">🌸</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl font-bold text-[#3b2a2a] mt-3">Welcome Back</h2>
          <p className="text-[#9a7e7e] mt-2 text-sm">Login to shop handmade crafts from Craftzone</p>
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

        {sellerNotice && (
          <div className="mb-4 p-4 bg-amber-50 text-amber-800 text-sm rounded-lg border border-amber-100">
            <p className="mb-2">This login is for shoppers. Sellers, please use the Craftzone Seller Panel to sign in.</p>
            <a
              href={SELLER_PANEL_LOGIN_URL}
              className="inline-block font-semibold text-[#c47e8c] hover:underline"
            >
              Go to the Craftzone Seller Panel →
            </a>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="e.g. john@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#9a7e7e] uppercase tracking-wider mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[#fdf8f4]/50 border border-[rgba(180,140,140,0.15)] rounded-xl text-sm text-[#3b2a2a] focus:outline-none focus:border-[#c47e8c] focus:ring-1 focus:ring-[#c47e8c] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#c47e8c] hover:bg-[#b06a7a] text-white rounded-full font-medium text-sm transition-colors duration-200 shadow-sm disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[rgba(180,140,140,0.1)] text-center text-sm text-[#9a7e7e]">
          Don't have an account?{" "}
          <button onClick={() => onNavigate("register")} className="text-[#c47e8c] hover:underline font-medium">
            Register Here
          </button>
        </div>
      </div>
    </div>
  );
}
