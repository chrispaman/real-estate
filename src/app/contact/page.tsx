"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { Button, Input, Textarea, Select } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Mail, Phone, MapPin, Send, Check, Loader2, Building2, User, Globe, Heart } from "lucide-react";
import Image from "next/image";

const inquiryTypes = [
  { value: "buying", label: "Buying a Property" },
  { value: "selling", label: "Selling a Property" },
  { value: "renting", label: "Renting a Property" },
  { value: "valuation", label: "Property Valuation" },
  { value: "investment", label: "Investment Advisory" },
  { value: "management", label: "Property Management" },
  { value: "press", label: "Press & Media" },
  { value: "careers", label: "Careers" },
  { value: "other", label: "Other" },
];

const offices = [
  {
    city: "New York",
    address: "742 Madison Avenue, New York, NY 10022",
    phone: "+1 (212) 555-0187",
    email: "ny@aureusestate.com",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    region: "Americas Headquarters",
  },
  {
    city: "London",
    address: "42 Grosvenor Square, London W1K 6AH, UK",
    phone: "+44 20 7555 0192",
    email: "london@aureusestate.com",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
    region: "EMEA Headquarters",
  },
  {
    city: "Dubai",
    address: "Marina Heights Tower, Dubai Marina, UAE",
    phone: "+971 4 555 0123",
    email: "dubai@aureusestate.com",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    region: "MENA Headquarters",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "",
    message: "",
    newsletter: false,
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case "firstName":
        if (!value.trim()) return "First name is required";
        if (value.trim().length < 2) return "First name must be at least 2 characters";
        break;
      case "lastName":
        if (!value.trim()) return "Last name is required";
        if (value.trim().length < 2) return "Last name must be at least 2 characters";
        break;
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address";
        break;
      case "phone":
        if (!value.trim()) return "Phone number is required";
        if (!/^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{4,6}$/.test(value)) {
          return "Please enter a valid phone number";
        }
        break;
      case "inquiryType":
        if (!value) return "Please select an inquiry type";
        break;
      case "message":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 20) return "Message must be at least 20 characters";
        break;
    }
    return "";
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    // Validate on change if field has been touched
    if (touchedFields[name]) {
      const error = validateField(name, type === "checkbox" ? String(checked) : value);
      setFormErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setTouchedFields((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, type === "checkbox" ? String(checked) : value);
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const errors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      if (key !== "company" && key !== "newsletter") {
        const value = formData[key as keyof typeof formData];
        const error = validateField(key, typeof value === "string" ? value : String(value));
        if (error) errors[key] = error;
      }
    });

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setTouchedFields(
        Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {})
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulate random success (90% success rate)
    if (Math.random() > 0.1) {
      setSubmitStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        inquiryType: "",
        message: "",
        newsletter: false,
      });
      setTouchedFields({});
    } else {
      setSubmitStatus("error");
    }

    setIsSubmitting(false);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center" aria-labelledby="contact-hero-title">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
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
              Get In Touch
            </span>
            <h1 id="contact-hero-title" className="text-display-sm md:text-display-md lg:text-display-lg font-bold text-brand-white mb-6">
              Start a<br /><span className="text-brand-orange">Conversation</span>
            </h1>
            <p className="text-body-lg text-brand-white/70 max-w-2xl mx-auto leading-relaxed">
              Whether you're looking to buy, sell, or simply explore the possibilities,
              our advisors are here to guide you. Every conversation begins with listening.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 md:py-28 lg:py-32 relative" aria-labelledby="contact-form-title">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.02]" aria-hidden="true" />
        <div className="container-custom section-padding relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionHeading
                subtitle="Contact Us"
                title="Let's Begin<br />Your Journey"
                description="Fill out the form below and a dedicated advisor will reach out within 24 hours to discuss your needs."
                align="left"
              />

              <AnimatePresence mode="wait">
                {submitStatus === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 glass-strong rounded-3xl p-8 md:p-12 text-center border border-green-500/30"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                      className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
                    >
                      <Check className="w-10 h-10 text-green-500" aria-hidden="true" />
                    </motion.div>
                    <h3 className="text-heading-lg font-bold text-foreground mb-3">Message Sent Successfully!</h3>
                    <p className="text-body text-muted-foreground mb-6 max-w-md mx-auto">
                      Thank you for reaching out. A member of our team will contact you within 24 hours to discuss your inquiry in detail.
                    </p>
                    <Button variant="secondary" onClick={() => setSubmitStatus("idle")}>
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 glass-strong rounded-3xl p-8 md:p-12 border border-brand-border"
                    noValidate
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <Input
                        label="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={touchedFields.firstName ? formErrors.firstName : undefined}
                        placeholder="John"
                        required
                      />
                      <Input
                        label="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={touchedFields.lastName ? formErrors.lastName : undefined}
                        placeholder="Doe"
                        required
                      />
                      <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={touchedFields.email ? formErrors.email : undefined}
                        placeholder="john@example.com"
                        required
                      />
                      <Input
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={touchedFields.phone ? formErrors.phone : undefined}
                        placeholder="+1 (555) 000-0000"
                        required
                      />
                    </div>

                    <Input
                      label="Company (Optional)"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Company Name"
                      className="mt-6"
                    />

                    <Select
                      label="Inquiry Type"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={touchedFields.inquiryType ? formErrors.inquiryType : undefined}
                      options={[{ value: "", label: "Select inquiry type" }, ...inquiryTypes]}
                      className="mt-6"
                      required
                    />

                    <Textarea
                      label="Message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={touchedFields.message ? formErrors.message : undefined}
                      placeholder="Tell us about your requirements, preferred contact times, or any specific questions..."
                      rows={6}
                      className="mt-6"
                      required
                    />

                    <div className="mt-6 flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="newsletter"
                        name="newsletter"
                        checked={formData.newsletter}
                        onChange={handleInputChange}
                        className="mt-1 w-4 h-4 rounded border-brand-border text-brand-orange focus:ring-brand-orange focus:ring-2"
                      />
                      <label htmlFor="newsletter" className="text-body-sm text-muted-foreground cursor-pointer">
                        Subscribe to our newsletter for exclusive listings and market insights
                      </label>
                    </div>

                    {submitStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-body-sm"
                        role="alert"
                      >
                        Something went wrong. Please try again or contact us directly at hello@aureusestate.com
                      </motion.div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      size="xl"
                      className="w-full mt-8"
                      isLoading={isSubmitting}
                    >
                      <Send className="w-5 h-5" aria-hidden="true" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Contact Info & Offices */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="space-y-8">
                {/* Direct Contact */}
                <div className="glass-strong rounded-3xl p-8 border border-brand-border">
                  <h3 className="text-heading-lg font-bold text-foreground mb-6">Direct Contact</h3>
                  <div className="space-y-6">
                    {[
                      { icon: Mail, label: "Email", value: "hello@aureusestate.com", href: "mailto:hello@aureusestate.com" },
                      { icon: Phone, label: "Phone", value: "+1 (212) 555-0187", href: "tel:+12125550187" },
                      { icon: MapPin, label: "Headquarters", value: "742 Madison Avenue, New York, NY 10022", href: "https://maps.google.com/?q=742+Madison+Avenue,+New+York,+NY+10022" },
                    ].map((item, index) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        target={item.label !== "Email" ? "_blank" : undefined}
                        rel={item.label !== "Email" ? "noopener noreferrer" : undefined}
                        className="flex items-start gap-4 group"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      >
                        <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-white transition-all duration-300 flex-shrink-0">
                          <item.icon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-caption text-muted-foreground uppercase tracking-wider">{item.label}</p>
                          <p className="text-body font-medium text-foreground group-hover:text-brand-orange transition-colors">{item.value}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Global Offices */}
                <div>
                  <h3 className="text-heading-lg font-bold text-foreground mb-6">Global Offices</h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" role="list">
                    {offices.map((office, index) => (
                      <motion.article
                        key={office.city}
                        className="group relative overflow-hidden rounded-2xl glass-strong border border-brand-border hover:border-brand-orange/50 hover:shadow-elevation-2 transition-all duration-500"
                        role="listitem"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.6 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={office.image}
                            alt={`${office.city} office`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4 text-brand-white">
                            <span className="text-caption font-semibold uppercase tracking-wider text-brand-orange bg-brand-white/90 px-3 py-1 rounded-full inline-block">
                              {office.region}
                            </span>
                          </div>
                        </div>
                        <div className="p-5">
                          <h4 className="text-heading-md font-bold text-foreground mb-2">{office.city}</h4>
                          <p className="text-body-sm text-muted-foreground mb-3">{office.address}</p>
                          <div className="space-y-2 text-body-sm">
                            <a href={`tel:${office.phone}`} className="flex items-center gap-2 text-foreground hover:text-brand-orange transition-colors group">
                              <Phone className="w-4 h-4 group-hover:text-brand-orange transition-colors" aria-hidden="true" />
                              <span>{office.phone}</span>
                            </a>
                            <a href={`mailto:${office.email}`} className="flex items-center gap-2 text-foreground hover:text-brand-orange transition-colors group">
                              <Mail className="w-4 h-4 group-hover:text-brand-orange transition-colors" aria-hidden="true" />
                              <span>{office.email}</span>
                            </a>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="glass-strong rounded-3xl p-8 border border-brand-border">
                  <h3 className="text-heading-lg font-bold text-foreground mb-6">Quick Links</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: Building2, label: "Browse Properties", href: "/properties" },
                      { icon: User, label: "Meet Our Agents", href: "/agents" },
                      { icon: Globe, label: "View Locations", href: "/locations" },
                      { icon: Heart, label: "Saved Properties", href: "/saved" },
                    ].map((link, index) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        className="flex flex-col items-center gap-3 p-5 rounded-xl glass-strong border border-brand-border hover:border-brand-orange/50 hover:bg-brand-orange/5 transition-all duration-300 group"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.08 }}
                      >
                        <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-white transition-all duration-300">
                          <link.icon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <span className="text-body-sm font-medium text-foreground text-center">{link.label}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 lg:py-32 relative bg-brand-dark" aria-labelledby="faq-title">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.04]" aria-hidden="true" />
        <div className="container-custom section-padding relative">
          <SectionHeading
            subtitle="Frequently Asked"
            title="Common<br />Questions"
            description="Quick answers to the questions we hear most often."
          />

          <div className="grid md:grid-cols-2 gap-6 mt-16 max-w-4xl mx-auto">
            {[
              {
                q: "How do I schedule a private viewing?",
                a: "Simply fill out our contact form or call our 24/7 concierge line. A dedicated advisor will coordinate a private viewing at your convenience, including virtual tours for international clients.",
              },
              {
                q: "What makes Aureus Estate different from other luxury agencies?",
                a: "Our combination of off-market access (40% of listings never reach public markets), global network spanning 156 countries, and advisors with 15+ years average experience ensures unparalleled service and results.",
              },
              {
                q: "Do you handle international transactions?",
                a: "Yes, we specialize in cross-border transactions with dedicated teams in 12 countries. We manage currency, legal, tax, and residency considerations for seamless international acquisitions.",
              },
              {
                q: "How is my privacy protected?",
                a: "Discretion is our foundation. We use encrypted communications, confidential NDAs, off-market channels, and never publicize client identities or transaction details without explicit consent.",
              },
              {
                q: "What are your commission structures?",
                a: "Commission structures are tailored to each engagement and property type. We offer transparent, competitive rates with no hidden fees. Specific terms are discussed during initial consultation.",
              },
              {
                q: "Can you assist with property management?",
                a: "Absolutely. Our property management division provides comprehensive services including maintenance, staffing, financial reporting, concierge, and rental management for global portfolios.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="glass-strong rounded-2xl p-6 border border-brand-border/50 hover:border-brand-orange/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
              >
                <h4 className="text-heading-sm font-bold text-brand-white mb-3">{faq.q}</h4>
                <p className="text-body text-brand-white/70">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}