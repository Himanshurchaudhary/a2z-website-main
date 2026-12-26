"use client";

import HeroSection from "@/components/HeroSection";
import TrustStats from "@/components/TrustStats";
import AboutPreview from "@/components/AboutPreview";
import ServicesPreview from "@/components/ServicesPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowToOrder from "@/components/HowToOrder";
import CertificationsSection from "@/components/CertificationsSection";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <div className="home">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Trust strip */}
      <TrustStats />

      {/* 3. About preview */}
      <AboutPreview />

      {/* 4. Services overview */}
      <ServicesPreview />

      {/* 6. Why choose us */}
      <WhyChooseUs />

      {/* 7. How to order */}
      <HowToOrder />

      {/* 8. Certifications strip */}
      <CertificationsSection />

      {/* 9. Testimonials: skipped until client reviews are available */}

      {/* 10. CTA banner */}
      <CTASection />
    </div>
  );
}