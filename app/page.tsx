import HeroSection from "./_components/Hero";
import SolutionsSection from "./_components/Solutions";
import FeaturesSection from "./_components/Features";
import HeroEcosystemSection from "./_components/HeroEcosystem";
import TechSection from "./_components/TechSection";
import FaqSection from "./_components/FaqSection";
import ElasticDivider from "@/components/ui/ElasticDivider";
// import LoginModal from "@/components/LoginModal";

export default function Page() {
  return (
    <main>
      {/* <LoginModal /> */}

      <HeroSection />
      <ElasticDivider />

      <SolutionsSection />

      <ElasticDivider />

      <FeaturesSection />
      <HeroEcosystemSection />

      <ElasticDivider />

      <TechSection />
      <FaqSection />
    </main>
  );
}
