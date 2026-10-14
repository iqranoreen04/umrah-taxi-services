import PageHero from "@/components/site/page-hero";
import CTASection from "@/components/site/cta-section";
import ChooseYourRide from "@/components/site/choose-your-ride";

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparent Pricing"
        title="Choose Your Vehicle. See Your Fare."
        description="Compare our fleet and see the fixed price for your journey before you book."
      />
      <ChooseYourRide />
      <CTASection />
    </>
  );
}
