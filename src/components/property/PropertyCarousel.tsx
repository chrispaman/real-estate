"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import type { Property } from "@/data/properties";
import { cn } from "@/lib/utils";

interface PropertyCarouselProps {
  properties: Property[];
  title?: string;
  subtitle?: string;
  showNavigation?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export function PropertyCarousel({
  properties,
  title = "Featured Properties",
  subtitle,
  showNavigation = true,
  autoPlay = false,
  autoPlayInterval = 5000,
}: PropertyCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const itemsPerView = typeof window !== "undefined" ? (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1) : 3;
  const maxIndex = Math.max(0, properties.length - itemsPerView);

  const goToNext = useCallback(() => {
    setDirection("right");
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goToPrev = useCallback(() => {
    setDirection("left");
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentIndex ? "right" : "left");
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
  }, [currentIndex, maxIndex]);

  const visibleProperties = properties.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="py-20 md:py-28" aria-labelledby="carousel-title">
      {(title || subtitle) && (
        <div className="container-custom section-padding mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {subtitle && (
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange text-caption font-semibold uppercase tracking-wider mb-4">
                {subtitle}
              </span>
            )}
            <h2 id="carousel-title" className="text-display-sm md:text-display-md font-bold text-foreground">
              {title}
            </h2>
          </motion.div>
        </div>
      )}

      <div className="container-custom section-padding">
        <div className="relative">
          <div
            className={cn(
              "grid gap-6",
              "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
              "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            )}
            style={{
              transform: `translateX(-${(currentIndex / Math.max(1, properties.length - itemsPerView + 1)) * 100}%)`,
            }}
            role="list"
            aria-label={`${title} carousel`}
          >
            <AnimatePresence mode="popLayout">
              {visibleProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  role="listitem"
                >
                  <PropertyCard property={property} priority={index === 0} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {showNavigation && properties.length > itemsPerView && (
            <>
              <button
                onClick={goToPrev}
                className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 -ml-4 md:-ml-12",
                  "glass-strong p-3 rounded-full",
                  "hover:bg-brand-orange/10 transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                  "hidden sm:flex"
                )}
                aria-label="Previous property"
                disabled={currentIndex === 0 && !autoPlay}
              >
                <ChevronLeft className="w-6 h-6 text-foreground" aria-hidden="true" />
              </button>

              <button
                onClick={goToNext}
                className={cn(
                  "absolute right-0 top-1/2 -translate-y-1/2 -mr-4 md:-mr-12",
                  "glass-strong p-3 rounded-full",
                  "hover:bg-brand-orange/10 transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                  "hidden sm:flex"
                )}
                aria-label="Next property"
                disabled={currentIndex === maxIndex && !autoPlay}
              >
                <ChevronRight className="w-6 h-6 text-foreground" aria-hidden="true" />
              </button>

              <div className="flex justify-center gap-2 mt-8 sm:hidden">
                <button
                  onClick={goToPrev}
                  className="glass-strong p-2 rounded-full hover:bg-brand-orange/10 transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: maxIndex + 1 }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => goToSlide(i)}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all duration-300",
                        i === currentIndex
                          ? "bg-brand-orange w-6"
                          : "bg-brand-border hover:bg-brand-orange/50"
                      )}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={i === currentIndex ? "true" : "false"}
                    />
                  ))}
                </div>
                <button
                  onClick={goToNext}
                  className="glass-strong p-2 rounded-full hover:bg-brand-orange/10 transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}