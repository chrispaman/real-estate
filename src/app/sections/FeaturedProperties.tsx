"use client";

import { PropertyCarousel } from "@/components/property";
import { properties } from "@/data/properties";

export function FeaturedProperties() {
  const featuredProperties = properties.filter((p) => p.status === "featured").slice(0, 6);

  return (
    <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="featured-title">
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
      <PropertyCarousel
        properties={featuredProperties}
        title="Featured Properties"
        subtitle="Handpicked Selection"
        showNavigation={true}
        autoPlay={false}
      />
    </section>
  );
}