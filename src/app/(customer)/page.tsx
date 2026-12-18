import { OpeningIntro } from "@/components/home/OpeningIntro";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { SignatureDishes } from "@/components/home/SignatureDishes";
import { SpecialOffers } from "@/components/home/SpecialOffers";
import { BrandStorytelling } from "@/components/home/BrandStorytelling";
import { ChefRecommendations } from "@/components/home/ChefRecommendations";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <OpeningIntro />
      <HeroSection />
      <FeaturedCategories />
      <SignatureDishes />
      <SpecialOffers />
      <BrandStorytelling />
      <ChefRecommendations />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
