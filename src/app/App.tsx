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
import { AdminRegister } from "./components/AdminRegister";
import { About } from "./components/About";
import { Cart } from "./components/Cart";
import { Profile } from "./components/Profile";
import { Contact } from "./components/Contact";
import { Blog } from "./components/Blog";
import { Gallery } from "./components/Gallery";
import { ProductDetail } from "./components/ProductDetail";

type ProductId = "hoodie" | "keychain" | "phone" | "phonecase2" | "frame" | "bouquet";

const pagePaths: Record<string, string> = {
  home: "/",
  shop: "/shop",
  login: "/login",
  register: "/register",
  "admin-register": "/admin-register",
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
        <Route path="/login" element={<Login onNavigate={navigateToPage} />} />
        <Route path="/register" element={<Register onNavigate={navigateToPage} />} />
        <Route path="/admin-register" element={<AdminRegister onNavigate={navigateToPage} />} />
        <Route path="/about" element={<About onNavigate={navigateToPage} />} />
        <Route path="/cart" element={<Cart onNavigate={navigateToPage} />} />
        <Route path="/profile" element={<Profile onNavigate={navigateToPage} />} />
        <Route path="/designer" element={<ProductDesigner />} />
        <Route path="/designer/:productId" element={<DesignerRoute />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/product/:productId" element={<ProductDetailRoute onCustomize={handleCustomize} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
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
  return (
    <>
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

function ProductDetailRoute({ onCustomize }: { onCustomize: (id: string) => void }) {
  const { productId } = useParams();
  return <ProductDetail productId={productId ?? ""} onCustomize={onCustomize} />;
}
