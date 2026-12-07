"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export function CTA() {
  return (
    <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden" aria-labelledby="cta-title">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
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
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/20 text-brand-orange text-caption font-semibold uppercase tracking-wider mb-6">
              Ready to Begin
            </span>
            <h2 id="cta-title" className="text-display-sm md:text-display-md lg:text-display-lg font-bold text-brand-white mb-6">
              Your Extraordinary<br /><span className="text-brand-orange">Home Awaits</span>
            </h2>
            <p className="text-body-lg text-brand-white/70 mb-8 max-w-xl leading-relaxed">
              Connect with our advisors to begin your journey. Whether buying, selling, or investing,
              we&apos;ll craft a bespoke strategy tailored to your vision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="xl" variant="primary" className="w-full sm:w-auto min-w-[200px]" asChild>
                <a href="/contact">
                  Start Your Search
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </a>
              </Button>
              <Button size="xl" variant="secondary" className="w-full sm:w-auto min-w-[200px]" asChild>
                <a href="/properties">
                  Browse Portfolio
                </a>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-brand-white/10">
              {[
                { icon: <MapPin className="w-5 h-5" />, label: "Visit Us", value: "742 Madison Ave, NYC" },
                { icon: <Phone className="w-5 h-5" />, label: "Call Us", value: "+1 (212) 555-0187" },
                { icon: <Mail className="w-5 h-5" />, label: "Email Us", value: "hello@aureusestate.com" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-white/5 flex items-center justify-center text-brand-orange">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-caption text-brand-white/50 uppercase tracking-wider">{item.label}</p>
                    <p className="text-body-sm font-medium text-brand-white">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1920&q=80"
                alt="Luxury property exterior with modern architecture"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
              />
              {/* Floating stats */}
              <motion.div
                className="absolute -bottom-6 left-6 glass-strong p-5 rounded-2xl min-w-[200px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ y: -4 }}
              >
                <p className="text-display-sm font-bold text-foreground">2,847+</p>
                <p className="text-caption text-brand-orange uppercase tracking-wider">Properties Sold</p>
              </motion.div>
              <motion.div
                className="absolute -top-6 right-6 glass-strong p-5 rounded-2xl min-w-[200px] text-right"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                whileHover={{ y: 4 }}
              >
                <p className="text-display-sm font-bold text-foreground">98%</p>
                <p className="text-caption text-brand-orange uppercase tracking-wider">Client Satisfaction</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}