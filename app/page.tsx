// [AO-CHANGE] 2025-06-07 - Página de inicio (hero, bienvenida, productos, about, contacto)

import AboutSection from "@/components/home/AboutSection";
import ContactSection from "@/components/home/ContactSection";
import Hero from "@/components/home/Hero";
import ProductGrid from "@/components/home/ProductGrid";
import WelcomeSection from "@/components/home/WelcomeSection";
import { getProducts } from "@/lib/products";

export default function Home() {
  const products = getProducts();

  return (
    <>
      <Hero />
      <WelcomeSection />
      <ProductGrid products={products} />
      <AboutSection />
      <ContactSection />
    </>
  );
}
