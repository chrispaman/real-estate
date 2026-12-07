"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  Shield,
  Globe,
  Users,
  Award,
  Sparkles,
  Key,
  TrendingUp,
  Heart,
} from "lucide-react";

const reasons = [
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Unrivaled Discretion",
    description: "Your privacy is our highest priority. We specialize in off-market transactions and confidential negotiations for high-profile clients.",
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: "Global Network",
    description: "Offices in 12 countries with exclusive partnerships across 156 nations, providing access to the world's most coveted addresses.",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Elite Advisors",
    description: "Our 247 specialists average 15+ years of experience, with expertise spanning historic estates, ultra-luxury condos, and private islands.",
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: "Proven Track Record",
    description: "Over $12.4B in luxury transactions with a 98% client satisfaction rate. Results that speak for themselves.",
  },
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: "Bespoke Experience",
    description: "Every client receives a dedicated team and customized strategy. No two journeys are the same at Aureus Estate.",
  },
  {
    icon: <Key className="w-7 h-7" />,
    title: "Exclusive Inventory",
    description: "Access to 40% off-market listings not available publicly. The finest properties never reach the open market.",
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: "Investment Insight",
    description: "Deep market intelligence and predictive analytics guide every recommendation, maximizing long-term value for our clients.",
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: "Legacy Focused",
    description: "We understand you're not just buying property—you're building a legacy. Our advisory extends generations.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="why-title">
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
      <div className="container-custom section-padding relative">
        <SectionHeading
          subtitle="Why Aureus Estate"
          title="The Choice of<br />Discerning Clients"
          description="
            In a world of options, only one standard matters. Discover why the world's most discerning
            individuals entrust their most important real estate decisions to Aureus Estate.
          "
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16" role="list">
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.title}
              className={cn(
                "group relative p-7 rounded-2xl glass-strong border border-brand-border",
                "hover:border-brand-orange/50 hover:shadow-elevation-2 transition-all duration-500",
                "h-full"
              )}
              role="listitem"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-5 group-hover:bg-brand-orange group-hover:text-brand-white transition-all duration-300">
                  {reason.icon}
                </div>
                <h3 className="text-heading-sm font-bold text-foreground mb-3">{reason.title}</h3>
                <p className="text-body-sm text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
              {/* Hover accent line */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-brand-orange to-brand-orange-light w-0 group-hover:w-full transition-all duration-500"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}