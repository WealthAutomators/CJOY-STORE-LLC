import { HeroBanner } from "@/components/homepage/hero-banner";
import { FeaturedCollections } from "@/components/homepage/featured-collections";
import { BestSellers } from "@/components/homepage/best-sellers";
import { SplitLifestyleSection } from "@/components/homepage/split-lifestyle-section";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCollections />
      <BestSellers />
      <SplitLifestyleSection />
      <DealsOfTheDay />
      <PromotionalBanner />
      <CategoryCarousel />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
