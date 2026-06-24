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
import { About } from "./components/About";
import { Cart } from "./components/Cart";
import { Profile } from "./components/Profile";
import { Contact } from "./components/Contact";
import { Blog } from "./components/Blog";
import { Gallery } from "./components/Gallery";

type ProductId = "hoodie" | "keychain" | "phone" | "phonecase2" | "frame" | "bouquet";

export default function App() {
  const [page, setPage] = useState<string>("home");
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
    setPage("designer");
    window.scrollTo(0, 0);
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
      ) : page === "about" ? (
        <About onNavigate={setPage} />
      ) : page === "cart" ? (
        <Cart onNavigate={setPage} />
      ) : page === "profile" ? (
        <Profile onNavigate={setPage} />
      ) : page === "designer" ? (
        <ProductDesigner defaultProduct={designerProduct} />
      ) : page === "contact" ? (
        <Contact />
      ) : page === "blog" ? (
        <Blog />
      ) : page === "gallery" ? (
        <Gallery />
      ) : (
        <>
          <Hero onShop={() => setPage("shop")} />
          <Features />
          <Products onCustomize={handleCustomize} onViewAll={() => setPage("shop")} />
          <HowItWorks />
          <Testimonials />
          <CTA onShop={() => setPage("shop")} />
        </>
      )}

      <Footer onShop={() => setPage("shop")} setPage={setPage} />
    </div>
  );
}
