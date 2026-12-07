"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 -z-10 parallax-wrapper"
        style={{ willChange: "transform" }}
      >
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 hero-gradient" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.04]" aria-hidden="true" />
      </motion.div>

      {/* Content */}
      <div className="container-custom section-padding relative z-10 pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Category Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-strong mb-8"
          >
            <span className="relative flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" aria-hidden="true" />
              <span className="text-caption font-semibold uppercase tracking-wider text-brand-white">Exclusive Listing</span>
            </span>
            <span className="w-px h-6 bg-brand-white/20" aria-hidden="true" />
            <span className="text-caption font-medium text-brand-white/70">The Penthouse at One Madison</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            id="hero-title"
            className="text-display-xl md:text-display-2xl lg:text-display-3xl font-bold tracking-[-0.03em] text-brand-white leading-[1.02] mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="reveal-text" style={{ animationDelay: "0ms" as any }}>
              Discover
            </span>
            <br />
            <span className="reveal-text" style={{ animationDelay: "100ms" as any }}>
              Extraordinary
            </span>
            <br />
            <span className="reveal-text text-brand-orange" style={{ animationDelay: "200ms" as any }}>
              Living
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-body-lg md:text-heading-sm text-brand-white/80 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Curated portfolio of the world&apos;s most exceptional properties. Where luxury meets legacy.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button size="xl" variant="primary" className="w-full sm:w-auto min-w-[200px]" asChild>
              <a href="/properties">
                Explore Properties
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </Button>
            <Button size="xl" variant="secondary" className="w-full sm:w-auto min-w-[200px]" asChild>
              <a href="/contact">
                Contact Advisor
              </a>
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-brand-white/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ duration: 2, delay: 2.5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <MousePointer2 className="w-6 h-6" />
            <span className="text-caption font-medium uppercase tracking-wider">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 container-custom section-padding pb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
          {[
            { value: "8,200", label: "Sq Ft", suffix: "+" },
            { value: "5", label: "Bedrooms" },
            { value: "6", label: "Bathrooms" },
            { value: "$48.5M", label: "Price" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.2 + index * 0.1 }}
            >
              <div className="flex items-baseline gap-1">
                <span className="text-display-sm md:text-display-md font-bold text-brand-white tabular-nums">
                  {stat.value}
                </span>
                {stat.suffix && <span className="text-brand-orange font-bold">{stat.suffix}</span>}
              </div>
              <span className="text-caption text-brand-white/60 uppercase tracking-wider mt-1">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}