"use client";

import { motion } from "framer-motion";
import { StatCard } from "@/components/ui";
import { stats } from "@/data/testimonials";
import { Home, Users, Star, Globe, Award, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

const statIcons = [
  <Home className="w-7 h-7" />,
  <Users className="w-7 h-7" />,
  <Star className="w-7 h-7" />,
  <Globe className="w-7 h-7" />,
  <Award className="w-7 h-7" />,
  <Building2 className="w-7 h-7" />,
];

export function Stats() {
  return (
    <section className="py-20 md:py-28 lg:py-32 relative bg-brand-dark" aria-labelledby="stats-title">
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.04]" aria-hidden="true" />
      <div className="container-custom section-padding relative">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/20 text-brand-orange text-caption font-semibold uppercase tracking-wider mb-4">
            Our Impact
          </span>
          <h2 id="stats-title" className="text-display-sm md:text-display-md font-bold text-brand-white">
            Numbers That Define<br /><span className="text-brand-orange">Excellence</span>
          </h2>
          <p className="text-body-lg text-brand-white/60 mt-4">
            Four decades of unparalleled service, trusted by the world&apos;s most discerning clients.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              icon={statIcons[index]}
              delay={index * 0.1}
              className="bg-brand-dark-light/50 border border-brand-border/50 hover:border-brand-orange/30 transition-colors"
            />
          ))}
        </div>

        {/* Decorative Line */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}