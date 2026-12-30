import { Hero } from "@/components/Hero";
import { OverlapFiller } from "@/components/OverlapFiller";
import { AboutSection } from "@/components/AboutSection";
import { PartnersSection } from "@/components/PartnersSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* About & rest of site slide cleanly UP over the sticky shrinking Hero */}
      <div className="relative z-[2] bg-[#0d0d0d]">
        {/* Exact Portvio scroll-driven skewY diagonal filler (flat/hidden at scrollY = 0) */}
        <OverlapFiller />

        <div className="relative z-[1]">
          <AboutSection />
          <PartnersSection />
          <ServicesSection />
          <ProcessSection />
          <ProjectsSection />
          <PricingSection />
          <TestimonialsSection />
          <ContactSection />
        </div>
      </div>
    </>
  );
}
