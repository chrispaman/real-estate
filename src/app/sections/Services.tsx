"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  Home,
  Search,
  Gavel,
  Building,
  Key,
  TrendingUp,
  Shield,
  Sparkles,
  Users,
  Globe,
  Award,
  ClipboardList,
} from "lucide-react";

const services = [
  {
    icon: <Home className="w-6 h-6" />,
    title: "Property Sales",
    description: "Exclusive representation for sellers of luxury homes, estates, and penthouses worldwide.",
    features: ["Strategic pricing", "Global marketing", "Private viewings", "Expert negotiation"],
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: "Buyer Representation",
    description: "Curated property search with access to off-market listings and pre-launch opportunities.",
    features: ["Personalized search", "Off-market access", "Due diligence", "Seamless closing"],
  },
  {
    icon: <Gavel className="w-6 h-6" />,
    title: "Auction Services",
    description: "Premium auction platform for unique properties requiring specialized marketing and global bidder reach.",
    features: ["Reserve pricing", "Global bidder network", "Marketing campaign", "Transparent process"],
  },
  {
    icon: <Building className="w-6 h-6" />,
    title: "Property Management",
    description: "Comprehensive management for luxury assets including maintenance, staffing, and financial oversight.",
    features: ["24/7 concierge", "Maintenance coordination", "Financial reporting", "Staff management"],
  },
  {
    icon: <Key className="w-6 h-6" />,
    title: "Luxury Rentals",
    description: "Short and long-term rental of exceptional properties with white-glove concierge services.",
    features: ["Vetted tenants", "Concierge included", "Flexible terms", "Property care"],
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Investment Advisory",
    description: "Strategic guidance for high-net-worth individuals building global real estate portfolios.",
    features: ["Portfolio analysis", "Market intelligence", "Tax optimization", "Legacy planning"],
  },
];

export function Services() {
  return (
    <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="services-title">
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
      <div className="container-custom section-padding relative">
        <SectionHeading
          subtitle="Our Services"
          title="Expertise Across Every<br />Dimension of Luxury"
          description="
            From acquisition to disposition, management to investment, our comprehensive suite of services
            addresses every aspect of luxury real estate ownership. Each service is delivered with the
            same uncompromising standard of excellence.
          "
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16" role="list">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className={cn(
                "group relative p-8 rounded-2xl glass-strong border border-brand-border",
                "hover:border-brand-orange/50 hover:shadow-elevation-2 transition-all duration-500",
                "overflow-hidden"
              )}
              role="listitem"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Background glow on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-brand-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-6 group-hover:bg-brand-orange group-hover:text-brand-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-heading-md font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-body text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2" role="list">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-body-sm text-foreground/80 group-hover:text-foreground transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange/50 group-hover:bg-brand-orange transition-colors" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <p className="text-body-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Looking for a specialized service not listed here? Our advisors create bespoke solutions
            for the most discerning clients.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-lg bg-brand-orange text-brand-white font-semibold uppercase tracking-wider hover:bg-brand-orange-light transition-colors"
          >
            Discuss Your Needs
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}