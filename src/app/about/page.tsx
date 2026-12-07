"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { agents, getFeaturedAgents } from "@/data/agents";
import { stats } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import { Award, Users, Globe, Building2, Heart, Shield, Sparkles, TrendingUp, Target, BookOpen, Compass, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui";

const values = [
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Integrity",
    description: "We uphold the highest ethical standards in every transaction, ensuring transparency and trust.",
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: "Excellence",
    description: "Relentless pursuit of perfection in service, expertise, and results for our discerning clients.",
  },
  {
    icon: <Target className="w-7 h-7" />,
    title: "Discretion",
    description: "Your privacy is paramount. We specialize in confidential, off-market transactions.",
  },
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: "Innovation",
    description: "Leveraging cutting-edge technology and market intelligence to deliver exceptional outcomes.",
  },
  {
    icon: <Compass className="w-7 h-7" />,
    title: "Global Vision",
    description: "A worldwide network with local expertise in the world's most prestigious markets.",
  },
  {
    icon: <Star className="w-7 h-7" />,
    title: "Legacy",
    description: "Building enduring relationships and legacies that span generations.",
  },
];

const milestones = [
  { year: "1982", title: "Founded", description: "Aureus Estate established in New York with a vision to redefine luxury real estate." },
  { year: "1995", title: "Global Expansion", description: "Opened offices in London and Paris, beginning international portfolio." },
  { year: "2005", title: "$1B Milestone", description: "Achieved $1 billion in cumulative luxury property transactions." },
  { year: "2015", title: "Digital Innovation", description: "Launched proprietary platform for off-market listings and virtual tours." },
  { year: "2020", title: "Asia Pacific", description: "Expanded to Dubai, Hong Kong, and Singapore with dedicated regional teams." },
  { year: "2024", title: "$12.4B Volume", description: "Record year with $12.4B+ in luxury transactions across 156 countries." },
];

export default function AboutPage() {
  const featuredAgents = getFeaturedAgents();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center" aria-labelledby="about-hero-title">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-brand-dark/90" />
          <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.04]" />
        </div>
        <div className="container-custom section-padding relative z-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/20 text-brand-orange text-caption font-semibold uppercase tracking-wider mb-4">
              Our Story
            </span>
            <h1 id="about-hero-title" className="text-display-sm md:text-display-md lg:text-display-lg font-bold text-brand-white mb-6">
              Four Decades of<br /><span className="text-brand-orange">Defining Luxury</span>
            </h1>
            <p className="text-body-lg text-brand-white/70 max-w-2xl mx-auto leading-relaxed">
              From a single office in New York to a global network spanning 156 countries,
              Aureus Estate has remained steadfast in its mission: to deliver an unparalleled
              real estate experience for the world's most discerning clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="mission-title">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
        <div className="container-custom section-padding relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
                  alt="Aureus Estate team in elegant office setting"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionHeading
                subtitle="Our Purpose"
                title="Where Vision<br />Meets Value"
                description=""
                align="left"
              />
              <div className="space-y-6 mt-8">
                <div className="p-6 rounded-2xl glass-strong border border-brand-border">
                  <h3 className="text-heading-lg font-bold text-foreground mb-3">Our Mission</h3>
                  <p className="text-body text-muted-foreground leading-relaxed">
                    To be the world's most trusted advisor in luxury real estate, delivering exceptional
                    service, unrivaled market access, and bespoke solutions that exceed the expectations
                    of our distinguished clientele.
                  </p>
                </div>
                <div className="p-6 rounded-2xl glass-strong border border-brand-border">
                  <h3 className="text-heading-lg font-bold text-foreground mb-3">Our Vision</h3>
                  <p className="text-body text-muted-foreground leading-relaxed">
                    To create a legacy of excellence where every client relationship spans generations,
                    every transaction sets a new standard, and every property tells a story of
                    architectural significance and timeless value.
                  </p>
                </div>
              </div>
              <Button size="lg" variant="primary" className="mt-8" asChild>
                <a href="/contact">Begin Your Journey</a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28 lg:py-32 relative bg-brand-dark" aria-labelledby="values-title">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.04]" aria-hidden="true" />
        <div className="container-custom section-padding relative">
          <SectionHeading
            subtitle="Our Foundation"
            title="Values That<br />Guide Us"
            description="These principles are not just words—they are the foundation of every decision we make and every relationship we build."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16" role="list">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                className={cn(
                  "group relative p-8 rounded-2xl glass-strong border border-brand-border/50",
                  "hover:border-brand-orange/50 hover:shadow-elevation-2 transition-all duration-500",
                  "h-full"
                )}
                role="listitem"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="w-14 h-14 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-5 group-hover:bg-brand-orange group-hover:text-brand-white transition-all duration-300">
                  {value.icon}
                </div>
                <h3 className="text-heading-md font-bold text-brand-white mb-3">{value.title}</h3>
                <p className="text-body text-brand-white/70">{value.description}</p>
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-brand-orange to-brand-orange-light w-0 group-hover:w-full transition-all duration-500"
                  aria-hidden="true"
                />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="milestones-title">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
        <div className="container-custom section-padding relative">
          <SectionHeading
            subtitle="Our Journey"
            title="Milestones of<br />Excellence"
            description="Four decades of defining moments that have shaped our legacy."
          />

          <div className="relative mt-16">
            {/* Timeline line */}
            <motion.div
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-orange to-brand-orange-light"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top" }}
              aria-hidden="true"
            />

            <div className="space-y-12 md:space-y-16" role="list">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  className="relative flex md:flex-row flex-col items-center md:items-start gap-8"
                  role="listitem"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Year Badge */}
                  <motion.div
                    className="relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-dark flex items-center justify-center border-2 border-brand-orange z-10"
                    style={{ boxShadow: "0 0 0 4px var(--background)" }}
                  >
                    <span className="text-heading-lg font-bold text-brand-orange">{milestone.year}</span>
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    className={cn(
                      "w-full md:w-1/2 p-6 md:p-8 rounded-2xl glass-strong border border-brand-border",
                      index % 2 === 0 ? "md:mr-10 md:text-right" : "md:ml-10"
                    )}
                  >
                    <h3 className="text-heading-lg font-bold text-foreground mb-2">{milestone.title}</h3>
                    <p className="text-body text-muted-foreground">{milestone.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 md:py-28 lg:py-32 relative bg-brand-dark" aria-labelledby="stats-title">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.04]" aria-hidden="true" />
        <div className="container-custom section-padding relative">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-6 md:p-8 glass-strong rounded-2xl border border-brand-border/50 hover:border-brand-orange/30 transition-colors"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-baseline justify-center gap-1 mb-3">
                  <span className="text-display-sm md:text-display-md font-bold text-brand-white tabular-nums">
                    {stat.value}
                  </span>
                  {stat.suffix && <span className="text-brand-orange font-bold">{stat.suffix}</span>}
                </div>
                <p className="text-caption text-brand-white/60 uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="team-title">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
        <div className="container-custom section-padding relative">
          <SectionHeading
            subtitle="Leadership Team"
            title="The Experts<br />Behind Our Success"
            description="Meet the leaders who drive our vision and deliver exceptional results for our clients worldwide."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16" role="list">
            {featuredAgents.slice(0, 6).map((agent, index) => (
              <motion.article
                key={agent.id}
                className="group relative p-6 rounded-2xl glass-strong border border-brand-border hover:border-brand-orange/50 hover:shadow-elevation-2 transition-all duration-500 h-full"
                role="listitem"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-square rounded-xl overflow-hidden mb-5">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-heading-md font-bold text-foreground mb-1">{agent.name}</h3>
                <p className="text-body-sm text-brand-orange font-medium mb-2">{agent.title}</p>
                <p className="text-caption text-muted-foreground mb-4">{agent.yearsExperience}+ years experience</p>
                <div className="flex items-center gap-4 text-body-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-current text-brand-orange" aria-hidden="true" />
                    {agent.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    {agent.transactions}+ deals
                  </span>
                </div>
                <Button variant="secondary" size="sm" className="w-full mt-4" asChild>
                  <a href={`/agents/${agent.id}`}>View Profile</a>
                </Button>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="secondary" size="lg" asChild>
              <a href="/agents">View All Advisors</a>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden" aria-labelledby="cta-title">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1920&q=80"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/90 to-brand-dark/95" aria-hidden="true" />
          <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.03]" aria-hidden="true" />
        </div>

        <div className="container-custom section-padding relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 id="cta-title" className="text-display-sm md:text-display-md font-bold text-brand-white mb-6">
              Ready to Experience<br /><span className="text-brand-orange">The Aureus Difference</span>?
            </h2>
            <p className="text-body-lg text-brand-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
              Connect with our advisors to begin your journey. Whether buying, selling, or investing,
              we'll craft a bespoke strategy tailored to your vision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" variant="primary" className="w-full sm:w-auto min-w-[200px]" asChild>
                <a href="/contact">
                  Get In Touch
                </a>
              </Button>
              <Button size="xl" variant="secondary" className="w-full sm:w-auto min-w-[200px]" asChild>
                <a href="/properties">
                  Browse Portfolio
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}