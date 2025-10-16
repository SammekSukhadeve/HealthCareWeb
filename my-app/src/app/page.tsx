import React from "react";
import ClientHeaderTheme from "@/components/ClientHeaderTheme";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";
import { StatsSection} from "@/components/StatsSection";
import { TrustedCompaniesSection } from "@/components/TrustedCompaniesSection";
import { ReviewsSection} from "@/components/ReviewsSection";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <ClientHeaderTheme />
      <HeroSection />
      <ServicesSection />
      <StatsSection/>
      <ReviewsSection/>
      <TrustedCompaniesSection />
      <Footer />
    </main>
  );
}
