"use client";

import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Globe, MessageSquare, Users, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/agents", label: "Our Agents" },
    { href: "/careers", label: "Careers" },
    { href: "/press", label: "Press" },
    { href: "/blog", label: "Blog" },
  ],
  services: [
    { href: "/properties", label: "Buy" },
    { href: "/properties?type=rent", label: "Rent" },
    { href: "/sell", label: "Sell" },
    { href: "/valuation", label: "Valuation" },
    { href: "/property-management", label: "Management" },
  ],
  support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/faq", label: "FAQ" },
    { href: "/guides", label: "Guides" },
    { href: "/terms", label: "Terms" },
    { href: "/privacy", label: "Privacy" },
  ],
  contact: [
    { label: "Address", value: "742 Madison Avenue, New York, NY 10022" },
    { label: "Phone", value: "+1 (212) 555-0187" },
    { label: "Email", value: "hello@aureusestate.com" },
  ],
};

const socialLinks = [
  { href: "#", icon: Globe, label: "Website" },
  { href: "#", icon: MessageSquare, label: "Twitter" },
  { href: "#", icon: Users, label: "Instagram" },
  { href: "#", icon: LinkIcon, label: "LinkedIn" },
];

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-brand-dark text-brand-white overflow-hidden" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.03]" aria-hidden="true" />

      <div className="relative container-custom section-padding py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/" className="inline-block mb-6" aria-label="Aureus Estate Home">
              <span className="relative text-heading-xl font-bold">
                <span className="relative z-10">Aureus</span>
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-brand-orange to-brand-orange-light" aria-hidden="true" />
              </span>
              <span className="text-body text-muted-foreground font-normal ml-2 hidden sm:inline">Estate</span>
            </Link>
            <p className="text-body text-brand-white/60 max-w-xs mb-8 leading-relaxed">
              Redefining luxury real estate through unparalleled expertise, discretion, and a curated portfolio of the world's most exceptional properties.
            </p>
            <div className="flex items-center gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-brand-white/50 hover:text-brand-orange transition-colors duration-300"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>

          {(["company", "services", "support"] as const).map((category, index) => (
            <motion.nav
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              aria-label={category.charAt(0).toUpperCase() + category.slice(1)}
            >
              <h3 className="text-heading-sm font-semibold mb-5 tracking-tight">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </h3>
              <ul className="space-y-3" role="list">
                {footerLinks[category].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-sm text-brand-white/60 hover:text-brand-orange transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-heading-sm font-semibold mb-5 tracking-tight">Contact</h3>
            <address className="not-italic space-y-4 text-body-sm text-brand-white/60">
              {footerLinks.contact.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  {item.label === "Address" && <MapPin className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" aria-hidden="true" />}
                  {item.label === "Phone" && <Phone className="w-5 h-5 text-brand-orange flex-shrink-0" aria-hidden="true" />}
                  {item.label === "Email" && <Mail className="w-5 h-5 text-brand-orange flex-shrink-0" aria-hidden="true" />}
                  <span>{item.value}</span>
                </div>
              ))}
            </address>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 pt-8 border-t border-brand-border/20"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-brand-white/40">
              © {currentYear} Aureus Estate. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-body-sm text-brand-white/40">
              <Link href="/terms" className="hover:text-brand-orange transition-colors">Terms of Service</Link>
              <Link href="/privacy" className="hover:text-brand-orange transition-colors">Privacy Policy</Link>
              <Link href="/cookies" className="hover:text-brand-orange transition-colors">Cookie Policy</Link>
              <Link href="/accessibility" className="hover:text-brand-orange transition-colors">Accessibility</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}