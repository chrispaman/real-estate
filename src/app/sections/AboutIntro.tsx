"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: <Check className="w-5 h-5" />,
    title: "Curated Excellence",
    description: "Every property in our portfolio undergoes rigorous vetting to ensure it meets the highest standards of luxury, location, and lifestyle.",
  },
  {
    icon: <Check className="w-5 h-5" />,
    title: "Global Reach",
    description: "With offices in 12 countries and a network spanning 156 nations, we connect discerning buyers with exceptional properties worldwide.",
  },
  {
    icon: <Check className="w-5 h-5" />,
    title: "Discretion Guaranteed",
    description: "Privacy is paramount. Our off-market listings and confidential transactions protect your interests at every step.",
  },
  {
    icon: <Check className="w-5 h-5" />,
    title: "Bespoke Service",
    description: "From private viewings to seamless closings, our dedicated advisors provide white-glove service tailored to your unique needs.",
  },
];

export function AboutIntro() {
  return (
    <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="about-title">
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
      <div className="container-custom section-padding relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
                alt="Luxury property interior showcasing elegant design"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
              />
              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 glass-strong p-6 md:p-8 rounded-2xl max-w-xs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(139, 111, 71, 0.2)", transition: { duration: 0.3 } }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-caption font-semibold uppercase tracking-wider text-foreground">42 Years</p>
                    <p className="text-body-sm text-muted-foreground">Of Excellence</p>
                  </div>
                </div>
                <p className="text-body-sm text-foreground/80">
                  A legacy of connecting discerning clients with the world&apos;s most exceptional properties.
                </p>
              </motion.div>
            </div>
            {/* Experience Badge */}
            <motion.div
              className="absolute -top-6 md:-top-8 right-0 glass-strong px-6 py-4 rounded-2xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <p className="text-display-sm font-bold text-foreground text-center">$12.4B+</p>
              <p className="text-caption text-brand-orange text-center uppercase tracking-wider">Total Sales Volume</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeading
              subtitle="Our Philosophy"
              title="Where Luxury<br />Meets Legacy"
              description="
                For over four decades, Aureus Estate has redefined the art of luxury real estate.
                We believe that a home is more than an address—it&apos;s a legacy in the making.
                Our curated portfolio spans the world&apos;s most prestigious addresses, from Manhattan
                penthouses to Mediterranean villas, each selected for its architectural significance,
                prime location, and timeless appeal.
              "
              align="left"
            />

            <div className="space-y-4 mt-8" role="list">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className={cn(
                    "flex gap-4 p-5 rounded-2xl glass hover:bg-brand-orange/5 transition-all duration-300",
                    "group cursor-pointer"
                  )}
                  role="listitem"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-heading-sm font-bold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-body-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Button size="lg" variant="primary" asChild>
                <a href="/about">
                  Our Story
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="/agents">
                  Meet Our Team
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}