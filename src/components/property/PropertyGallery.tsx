"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyGalleryProps {
  images: string[];
  alt: string;
  className?: string;
}

export function PropertyGallery({ images, alt, className = "" }: PropertyGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setCurrentIndex(index);
    setIsLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    document.body.style.overflow = "";
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") setLightboxIndex((prev) => (prev <= 0 ? images.length - 1 : prev - 1));
      if (e.key === "ArrowRight") setLightboxIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
    },
    [isLightboxOpen, images.length, closeLightbox]
  );

  // Sync lightbox index with current index when not in lightbox
  // But don't sync when lightbox is open - let user navigate independently

  return (
    <>
      <div className={cn("relative rounded-2xl overflow-hidden", className)}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={images[currentIndex]}
                alt={`${alt} - Image ${currentIndex + 1} of ${images.length}`}
                fill
                className="object-cover"
                priority={currentIndex === 0}
                sizes="100vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
              />
            </motion.div>
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                onClick={goToPrev}
                className={cn(
                  "absolute left-4 top-1/2 -translate-y-1/2 z-10",
                  "glass-strong p-3 rounded-full",
                  "hover:bg-brand-orange/10 transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                  "hidden md:flex"
                )}
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" aria-hidden="true" />
              </button>

              <button
                onClick={goToNext}
                className={cn(
                  "absolute right-4 top-1/2 -translate-y-1/2 z-10",
                  "glass-strong p-3 rounded-full",
                  "hover:bg-brand-orange/10 transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                  "hidden md:flex"
                )}
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-foreground" aria-hidden="true" />
              </button>
            </>
          )}

          <button
            onClick={() => openLightbox(currentIndex)}
            className="absolute bottom-4 right-4 z-10 glass-strong p-3 rounded-full hover:bg-brand-orange/10 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            aria-label="Open fullscreen gallery"
          >
            <Expand className="w-5 h-5 text-foreground" aria-hidden="true" />
          </button>
        </div>

        {images.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto scrollbar-hide pb-2" role="list" aria-label="Property images">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  "relative flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden border-2 transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2",
                  index === currentIndex
                    ? "border-brand-orange"
                    : "border-transparent hover:border-brand-orange/50"
                )}
                role="listitem"
                aria-label={`View image ${index + 1} of ${images.length}`}
                aria-current={index === currentIndex ? "true" : "false"}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="96px"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
                />
                {index === currentIndex && (
                  <div className="absolute inset-0 bg-brand-dark/30 flex items-center justify-center">
                    <ZoomIn className="w-6 h-6 text-brand-white" aria-hidden="true" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-brand-dark"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery"
          >
            <button
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              className="absolute top-6 right-6 z-10 glass-strong p-3 rounded-full hover:bg-brand-orange/10 transition-all"
              aria-label="Close gallery"
            >
              <X className="w-6 h-6 text-brand-white" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev <= 0 ? images.length - 1 : prev - 1)); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 glass-strong p-4 rounded-full hover:bg-brand-orange/10 transition-all hidden md:flex"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8 text-brand-white" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1)); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 glass-strong p-4 rounded-full hover:bg-brand-orange/10 transition-all hidden md:flex"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8 text-brand-white" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full items-center justify-center px-4"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[lightboxIndex]}
                  alt={`${alt} - Image ${lightboxIndex + 1} of ${images.length}`}
                  className="max-h-[90vh] max-w-[90vw] object-contain"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Image thumbnails">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(index); }}
                  className={cn(
                    "relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all",
                    index === lightboxIndex
                      ? "border-brand-orange"
                      : "border-transparent hover:border-brand-orange/50 opacity-60 hover:opacity-100"
                  )}
                  role="tab"
                  aria-selected={index === lightboxIndex}
                  aria-label={`Go to image ${index + 1}`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-brand-white/70 text-body-sm">
              {lightboxIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}