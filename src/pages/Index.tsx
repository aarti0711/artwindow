import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ActivitiesSection } from "@/components/home/ActivitiesSection";
import { UpcomingEventsSection } from "@/components/home/UpcomingEventsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ActivitiesSection />
      <UpcomingEventsSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
