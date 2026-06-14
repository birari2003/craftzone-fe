import { useState } from "react";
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

type ProductId = "hoodie" | "keychain" | "phone" | "phonecase2" | "frame" | "bouquet";

export default function App() {
  const [page, setPage] = useState<"home" | "shop" | "login" | "register" | "admin-register">("home");
  const [designerProduct, setDesignerProduct] = useState<ProductId>("hoodie");

  function handleCustomize(id: string) {
    const validId = id as ProductId;
    const mappedId: Record<string, ProductId> = {
      hoodie: "hoodie",
      keychain: "keychain",
      phone: "phone",
      phonecase2: "phonecase2",
      frame: "frame",
      bouquet: "bouquet",
      floral: "bouquet",
    };
    setDesignerProduct(mappedId[validId] ?? "hoodie");
    setPage("home");
    setTimeout(() => document.getElementById("designer")?.scrollIntoView({ behavior: "smooth" }), 100);
  }

  return (
    <div className="min-h-screen bg-[#fdf8f4] overflow-x-hidden">
      <Navbar page={page} setPage={setPage} />

      {page === "shop" ? (
        <Shop onCustomize={handleCustomize} />
      ) : page === "login" ? (
        <Login onNavigate={setPage} />
      ) : page === "register" ? (
        <Register onNavigate={setPage} />
      ) : page === "admin-register" ? (
        <AdminRegister onNavigate={setPage} />
      ) : (
        <>
          <Hero onShop={() => setPage("shop")} />
          <Features />
          <Products onCustomize={handleCustomize} onViewAll={() => setPage("shop")} />
          <HowItWorks />
          <ProductDesigner defaultProduct={designerProduct} />
          <Testimonials />
          <CTA onShop={() => setPage("shop")} />
        </>
      )}

      <Footer onShop={() => setPage("shop")} />
    </div>
  );
}
