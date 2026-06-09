import HeroSection from "@/components/sections/HeroSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ProductsSection from "@/components/sections/ProductsSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ClientsSection from "@/components/sections/ClientsSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProcessSection />
      <ProductsSection />
      <FeaturesSection />
      <ClientsSection />
      <TestimonialSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
