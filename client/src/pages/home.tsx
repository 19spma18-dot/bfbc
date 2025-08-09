import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ValuesSection from "@/components/values-section";
import ProductsSection from "@/components/products-section";
import ShowcaseSection from "@/components/showcase-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import WhatsAppCTA from "@/components/whatsapp-cta";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <ValuesSection />
        <ProductsSection />
        <ShowcaseSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppCTA />
    </div>
  );
}
