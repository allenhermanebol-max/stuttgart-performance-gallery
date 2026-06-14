import AnimatedCar from "@/components/AnimatedCar";
import BuyLinksSection from "@/components/BuyLinksSection";
import ContactFooter from "@/components/ContactFooter";
import ExperienceSection from "@/components/ExperienceSection";
import GallerySection from "@/components/GallerySection";
import Hero from "@/components/Hero";
import ModelShowcase from "@/components/ModelShowcase";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import TechnologySection from "@/components/TechnologySection";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <AnimatedCar />
        <ModelShowcase />
        <ExperienceSection />
        <GallerySection />
        <TechnologySection />
        <BuyLinksSection />
      </main>
      <ContactFooter />
    </>
  );
}
