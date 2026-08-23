import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Products } from "./components/Products";
import { ProductDesigner } from "./components/ProductDesigner";
import { Shop } from "./components/Shop";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { About } from "./components/About";
import { Cart } from "./components/Cart";
import { Checkout } from "./components/Checkout";
import { Orders, OrderDetail } from "./components/Orders";
import { Profile } from "./components/Profile";
import { Contact } from "./components/Contact";
import { Blog } from "./components/Blog";
import { Gallery } from "./components/Gallery";
import { ProductDetail } from "./components/ProductDetail";
import { Wishlist } from "./components/Wishlist";
import { Toaster } from "./components/ui/sonner";
import { Seo, SITE_URL, SITE_NAME } from "./components/Seo";

type ProductId = "hoodie" | "keychain" | "phone" | "phonecase2" | "frame" | "bouquet";

const pagePaths: Record<string, string> = {
  home: "/",
  shop: "/shop",
  login: "/login",
  register: "/register",
  about: "/about",
  cart: "/cart",
  profile: "/profile",
  designer: "/designer",
  contact: "/contact",
  blog: "/blog",
  gallery: "/gallery",
};

const productPathMap: Record<string, ProductId> = {
  hoodie: "hoodie",
  keychain: "keychain",
  phone: "phone",
  phonecase2: "phonecase2",
  frame: "frame",
  bouquet: "bouquet",
  floral: "bouquet",
};

export default function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function navigateToPage(page: string) {
    navigate(pagePaths[page] ?? "/");
  }

  function handleCustomize(id: string) {
    navigate(`/designer/${productPathMap[id] ?? "hoodie"}`);
  }

  return (
    <div className="min-h-screen bg-[#fdf8f4] overflow-x-hidden">
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage onShop={() => navigate("/shop")} onCustomize={handleCustomize} />} />
        <Route path="/shop" element={<Shop onCustomize={handleCustomize} />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/login" element={<Login onNavigate={navigateToPage} />} />
        <Route path="/register" element={<Register onNavigate={navigateToPage} />} />
        <Route path="/about" element={<About onNavigate={navigateToPage} />} />
        <Route path="/cart" element={<Cart onNavigate={navigateToPage} />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:id" element={<OrderDetail />} />
        <Route path="/profile" element={<Profile onNavigate={navigateToPage} />} />
        <Route path="/designer" element={<ProductDesigner />} />
        <Route path="/designer/:productId" element={<DesignerRoute />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <Toaster />
    </div>
  );
}

function HomePage({
  onShop,
  onCustomize,
}: {
  onShop: () => void;
  onCustomize: (id: string) => void;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Craftzone is a marketplace for handmade crafts — floral hoodies, resin keychains, resin phone covers, crochet bouquets and more — from independent sellers across India.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <Seo
        title="Craftzone — Handmade Crafts from Independent Creators"
        description="Shop handmade floral hoodies, resin keychains, resin phone covers, crochet bouquets and more from independent craft sellers across India. Every purchase supports a small business."
        path="/"
        jsonLd={jsonLd}
      />
      <Hero onShop={onShop} />
      <Features />
      <Products onCustomize={onCustomize} onViewAll={onShop} />
      <HowItWorks />
      <Testimonials />
      <CTA onShop={onShop} />
    </>
  );
}

function DesignerRoute() {
  const { productId } = useParams();
  return <ProductDesigner defaultProduct={productPathMap[productId ?? ""] ?? "hoodie"} />;
}
