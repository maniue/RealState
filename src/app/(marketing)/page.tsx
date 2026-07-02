import { CinematicHero } from "@/components/marketing/cinematic-hero";
import { FeaturedProperties } from "@/components/marketing/featured-properties";
import { WhyChooseUs } from "@/components/marketing/why-choose-us";
import { AgentsSection } from "@/components/marketing/agents-section";
import { Testimonials } from "@/components/marketing/testimonials";
import { CtaSection } from "@/components/marketing/cta-section";

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <FeaturedProperties />
      <WhyChooseUs />
      <AgentsSection />
      <Testimonials />
      <CtaSection />
    </>
  );
}
