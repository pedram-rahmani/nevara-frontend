import { HeroSection } from "@/components/features/home/HeroSection";
import { HowItWorks } from "@/components/features/home/HowItWorks";
import { ProviderCta } from "@/components/features/home/ProviderCta";
import { ServiceCategories } from "@/components/features/home/ServiceCategories";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServiceCategories />
      <HowItWorks />
      <ProviderCta />
    </main>
  );
}
