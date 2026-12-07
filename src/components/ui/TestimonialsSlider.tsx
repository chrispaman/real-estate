"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialsSliderProps {
  testimonials: Testimonial[];
  className?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showNavigation?: boolean;
  showDots?: boolean;
}

export function TestimonialsSlider({
  testimonials,
  className = "",
  autoPlay = true,
  autoPlayInterval = 6000,
  showNavigation = true,
  showDots = true,
}: TestimonialsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isAnimating, setIsAnimating] = useState(false);

  const goToNext = useCallback(() => {
    if (isAnimating) return;
    setDirection("right");
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev >= testimonials.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [testimonials.length, isAnimating]);

  const goToPrev = useCallback(() => {
    if (isAnimating) return;
    setDirection("left");
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev <= 0 ? testimonials.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [testimonials.length, isAnimating]);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating || index === currentIndex) return;
    setDirection(index > currentIndex ? "right" : "left");
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [currentIndex, isAnimating]);

  // Auto-play
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(goToNext, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, goToNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToPrev, goToNext]);

  const currentTestimonial = testimonials[currentIndex];

  const getVariants = (dir: "left" | "right") => ({
    enter: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
    exit: {
      opacity: 0,
      x: dir === "left" ? 50 : -50,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const },
    },
    initial: {
      opacity: 0,
      x: dir === "left" ? -50 : 50,
    },
  });

  return (
    <section className={cn("py-20 md:py-28", className)} aria-labelledby="testimonials-title">
      <div className="container-custom section-padding">
        <div className="relative max-w-5xl mx-auto">
          <div className="relative" style={{ minHeight: "400px" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                variants={getVariants(direction)}
                initial="initial"
                animate="enter"
                exit="exit"
                className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden"
              >
                {/* Decorative quote mark */}
                <div className="absolute top-8 right-8 text-brand-orange/10 text-[120px] leading-none font-bold" aria-hidden="true">
                  "
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-6 relative z-10" role="img" aria-label={`${currentTestimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-6 h-6",
                        i < currentTestimonial.rating ? "fill-current text-brand-orange" : "text-brand-border"
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="relative z-10">
                  <p className="text-body-lg md:text-heading-sm font-medium text-foreground leading-relaxed mb-8">
                    "{currentTestimonial.content}"
                  </p>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 relative z-10">
                  <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden ring-2 ring-brand-orange/20">
                    <Image
                      src={currentTestimonial.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <p className="text-heading-sm font-bold text-foreground">{currentTestimonial.name}</p>
                    <p className="text-body-sm text-muted-foreground">
                      {currentTestimonial.title}
                      {currentTestimonial.company && `, ${currentTestimonial.company}`}
                    </p>
                    <p className="text-caption text-brand-orange/80 font-medium mt-1">
                      {currentTestimonial.propertyType} • {currentTestimonial.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          {showNavigation && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={goToPrev}
                disabled={isAnimating}
                className={cn(
                  "glass-strong p-3 rounded-full",
                  "hover:bg-brand-orange/10 transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                  "disabled:opacity-50 disabled:pointer-events-none"
                )}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" aria-hidden="true" />
              </button>

              {showDots && (
                <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      disabled={isAnimating}
                      className={cn(
                        "w-2.5 h-2.5 rounded-full transition-all duration-300",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark",
                        index === currentIndex
                          ? "bg-brand-orange w-8"
                          : "bg-brand-border hover:bg-brand-orange/50"
                      )}
                      role="tab"
                      aria-selected={index === currentIndex}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              )}

              <button
                onClick={goToNext}
                disabled={isAnimating}
                className={cn(
                  "glass-strong p-3 rounded-full",
                  "hover:bg-brand-orange/10 transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                  "disabled:opacity-50 disabled:pointer-events-none"
                )}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6 text-foreground" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}