import { HeroSection } from "@/components/home/hero-section";
import { AboutPreview } from "@/components/home/about-preview";
import { ServicesSection } from "@/components/home/services-section";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { TestimonialSlider } from "@/components/home/testimonial-slider";
import { FAQSection } from "@/components/home/faq-section";
import { CTABanner } from "@/components/home/cta-banner";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950">
      <HeroSection />
      <AboutPreview />
      <ServicesSection />
      <WhyChooseUs />
      <ProcessTimeline />
      <TestimonialSlider />
      <FAQSection />
      <CTABanner />
    </div>
  );
}
