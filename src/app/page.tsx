import { Preloader } from "@/components/ui";
import { CustomCursor } from "@/components/animations";
import { Header } from "@/components/layout";
import { Footer } from "@/components/layout";
import { Hero } from "./sections/Hero";
import { MarqueeSection } from "./sections/MarqueeSection";
import { AboutIntro } from "./sections/AboutIntro";
import { FeaturedProperties } from "./sections/FeaturedProperties";
import { Stats } from "./sections/Stats";
import { Services } from "./sections/Services";
import { WhyChooseUs } from "./sections/WhyChooseUs";
import { TestimonialsSlider } from "@/components/ui";
import { testimonials } from "@/data/testimonials";
import { CTA } from "./sections/CTA";

export default function Home() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Header />
      <main className="flex-1" id="main-content">
        <Hero />
        <MarqueeSection />
        <AboutIntro />
        <FeaturedProperties />
        <Stats />
        <Services />
        <WhyChooseUs />
        <TestimonialsSlider testimonials={testimonials} />
        <CTA />
      </main>
      <Footer />
    </>
  );
}