"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand, MapPin, Bed, Bath, Square, Car, Calendar, Heart, Share2, Map, Phone, Mail, ArrowRight, Check, Home as HomeIcon } from "lucide-react";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { Button, Input, Textarea, Select } from "@/components/ui";
import { cn, formatPrice, formatNumber } from "@/lib/utils";
import type { Property } from "@/data/properties";

interface PropertyDetailClientProps {
  property: Property;
}

export function PropertyDetailClient({ property }: PropertyDetailClientProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    inquiryType: "viewing",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Validate form
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = "Invalid email address";
    if (!formData.phone.trim()) errors.phone = "Phone is required";
    if (!formData.message.trim()) errors.message = "Message is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setIsSubmitting(false);
      return;
    }

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitStatus("success");
    setFormData({ name: "", email: "", phone: "", message: "", inquiryType: "viewing" });
    setIsSubmitting(false);

    // Reset status after 3 seconds
    setTimeout(() => setSubmitStatus("idle"), 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const goToPrev = () => {
    setLightboxIndex((prev) => (prev <= 0 ? property.images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setLightboxIndex((prev) => (prev >= property.images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen]);

  const amenities = [
    "Swimming Pool",
    "Private Garden",
    "Garage Parking",
    "Home Gym",
    "Wine Cellar",
    "Home Theater",
    "Smart Home System",
    "Elevator",
    "Rooftop Terrace",
    "Waterfront Access",
    "Mountain Views",
    "City Views",
    "Concierge Service",
    "24/7 Security",
    "Guest House",
    "Tennis Court",
    "Helipad",
    "Private Dock",
  ];

  return (
    <>
      {/* Hero Section with Gallery */}
      <section className="relative min-h-[90vh] flex items-end" aria-labelledby="property-title">
        <PropertyGallery
          images={property.images}
          alt={property.title}
          className="absolute inset-0 -z-10 w-full h-full"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-[url('/images/noise.png')] opacity-[0.03]" />

        <div className="container-custom section-padding pb-20 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl"
          >
            {/* Badge Row */}
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-caption font-semibold uppercase tracking-wider">
                {property.type === "sale" ? "For Sale" : "For Rent"}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-caption font-semibold uppercase tracking-wider bg-brand-orange/20 text-brand-orange">
                {property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
              </span>
              {property.status === "featured" && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-caption font-semibold uppercase tracking-wider bg-brand-orange/20 text-brand-orange">
                  Featured
                </span>
              )}
              {property.status === "new" && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-caption font-semibold uppercase tracking-wider bg-green-500/20 text-green-400">
                  New Listing
                </span>
              )}
              {property.status === "pending" && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-caption font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-400">
                  Pending
                </span>
              )}
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-brand-white/70 mb-4">
              <MapPin className="w-5 h-5" aria-hidden="true" />
              <span className="text-body">{property.location.neighborhood}, {property.location.city}{property.location.state && `, ${property.location.state}`} {property.location.country !== "USA" && `, ${property.location.country}`}</span>
            </div>

            {/* Title & Price */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <h1 id="property-title" className="text-display-sm md:text-display-md lg:text-display-lg font-bold text-brand-white mb-2">
                  {property.title}
                </h1>
                <p className="text-body-lg text-brand-white/60">{property.location.address}</p>
              </div>
              <div className="text-right md:text-left">
                <div className="flex items-baseline gap-2">
                  <span className="text-display-sm md:text-display-md font-bold text-brand-white tabular-nums">
                    {formatPrice(property.price)}
                  </span>
                  {property.type === "rent" && <span className="text-body text-brand-white/60">/mo</span>}
                </div>
                <p className="text-body-sm text-brand-white/50 mt-1">
                  {formatNumber(property.specs.area)} sq ft • ${formatNumber(Math.round(property.price / property.specs.area))}/sq ft
                </p>
              </div>
            </div>

            {/* Key Specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-6 border-t border-brand-white/10">
              <div className="flex items-center gap-3 p-4 glass-strong rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Bed className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-heading-md font-bold text-brand-white">{property.specs.bedrooms}</p>
                  <p className="text-caption text-brand-white/60">Bedrooms</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 glass-strong rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Bath className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-heading-md font-bold text-brand-white">{property.specs.bathrooms}</p>
                  <p className="text-caption text-brand-white/60">Bathrooms</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 glass-strong rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Square className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-heading-md font-bold text-brand-white">{formatNumber(property.specs.area)}</p>
                  <p className="text-caption text-brand-white/60">Sq Ft</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 glass-strong rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Car className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-heading-md font-bold text-brand-white">{property.specs.parking}</p>
                  <p className="text-caption text-brand-white/60">Parking</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Lightbox */}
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
                onClick={(e) => { e.stopPropagation(); goToPrev(); }}
                className="absolute left-6 top-1/2 -translate-y-1/2 z-10 glass-strong p-4 rounded-full hover:bg-brand-orange/10 transition-all hidden md:flex"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-8 h-8 text-brand-white" />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); goToNext(); }}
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
                    src={property.images[lightboxIndex]}
                    alt={`${property.title} - Image ${lightboxIndex + 1} of ${property.images.length}`}
                    className="max-h-[90vh] max-w-[90vw] object-contain"
                    priority
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Image thumbnails">
                {property.images.map((image, index) => (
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
                {lightboxIndex + 1} / {property.images.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Main Content */}
      <div className="container-custom section-padding py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            {/* Description */}
            <section aria-labelledby="description-title">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 id="description-title" className="text-heading-xl font-bold text-foreground mb-6">Property Description</h2>
                <div className="prose prose-brand max-w-none text-body-lg text-muted-foreground leading-relaxed">
                  <p>{property.description}</p>
                </div>
              </motion.div>
            </section>

            {/* Highlights */}
            {property.highlights.length > 0 && (
              <section aria-labelledby="highlights-title">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h2 id="highlights-title" className="text-heading-xl font-bold text-foreground mb-6">Key Highlights</h2>
                  <ul className="grid md:grid-cols-2 gap-4" role="list">
                    {property.highlights.map((highlight, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                        className="flex items-start gap-4 p-5 rounded-2xl glass-strong border border-brand-border hover:border-brand-orange/50 transition-all"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                          <Check className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <p className="text-body text-foreground">{highlight}</p>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </section>
            )}

            {/* Features */}
            <section aria-labelledby="features-title">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 id="features-title" className="text-heading-xl font-bold text-foreground mb-6">Property Features</h2>
                <div className="flex flex-wrap gap-3" role="list">
                  {property.features.map((feature, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4, delay: index * 0.03 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong border border-brand-border text-body-sm text-foreground"
                      role="listitem"
                    >
                      <Check className="w-4 h-4 text-brand-orange flex-shrink-0" aria-hidden="true" />
                      {feature}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Amenities */}
            <section aria-labelledby="amenities-title">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 id="amenities-title" className="text-heading-xl font-bold text-foreground mb-6">Available Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3" role="list">
                  {amenities.map((amenity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4, delay: index * 0.03 }}
                      className="flex items-center gap-3 p-4 rounded-xl glass-strong border border-brand-border hover:border-brand-orange/50 transition-all"
                      role="listitem"
                    >
                      <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange flex-shrink-0">
                        <Check className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-body-sm text-foreground">{amenity}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Specifications */}
            <section aria-labelledby="specs-title">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 id="specs-title" className="text-heading-xl font-bold text-foreground mb-6">Detailed Specifications</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { label: "Property Type", value: property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1), icon: <HomeIcon className="w-5 h-5" /> },
                    { label: "Transaction Type", value: property.type === "sale" ? "For Sale" : "For Rent", icon: <Calendar className="w-5 h-5" /> },
                    { label: "Year Built", value: property.specs.yearBuilt.toString(), icon: <Calendar className="w-5 h-5" /> },
                    { label: "Floors", value: property.specs.floors?.toString() || "N/A", icon: <Square className="w-5 h-5" /> },
                    { label: "Lot Size", value: property.specs.lotSize ? `${property.specs.lotSize} acres` : "N/A", icon: <MapPin className="w-5 h-5" /> },
                    { label: "Parking Spaces", value: property.specs.parking.toString(), icon: <Car className="w-5 h-5" /> },
                    { label: "Bedrooms", value: property.specs.bedrooms.toString(), icon: <Bed className="w-5 h-5" /> },
                    { label: "Bathrooms", value: property.specs.bathrooms.toString(), icon: <Bath className="w-5 h-5" /> },
                    { label: "Total Area", value: `${formatNumber(property.specs.area)} sq ft`, icon: <Square className="w-5 h-5" /> },
                    { label: "Price per Sq Ft", value: `$${formatNumber(Math.round(property.price / property.specs.area))}`, icon: <Calendar className="w-5 h-5" /> },
                    { label: "Status", value: property.status.charAt(0).toUpperCase() + property.status.slice(1), icon: <Calendar className="w-5 h-5" /> },
                    { label: "Listing Date", value: new Date(property.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }), icon: <Calendar className="w-5 h-5" /> },
                  ].map((spec, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4, delay: index * 0.03 }}
                      className="flex items-center gap-4 p-4 rounded-xl glass-strong border border-brand-border"
                    >
                      <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange flex-shrink-0">
                        {spec.icon}
                      </div>
                      <div>
                        <p className="text-caption text-muted-foreground">{spec.label}</p>
                        <p className="text-body-sm font-medium text-foreground">{spec.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Map Placeholder */}
            <section aria-labelledby="map-title">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 id="map-title" className="text-heading-xl font-bold text-foreground mb-6">Location</h2>
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden glass-strong border border-brand-border">
                  <div className="absolute inset-0 flex items-center justify-center bg-brand-dark/50">
                    <div className="text-center p-8">
                      <Map className="w-16 h-16 text-brand-orange/50 mx-auto mb-4" aria-hidden="true" />
                      <p className="text-heading-md font-bold text-foreground mb-2">Interactive Map</p>
                      <p className="text-body text-muted-foreground mb-6">
                        {property.location.address}, {property.location.city}{property.location.state && `, ${property.location.state}`}
                      </p>
                      <Button variant="secondary" size="md" asChild>
                        <a href={`https://maps.google.com/?q=${encodeURIComponent(property.location.address + ", " + property.location.city)}`} target="_blank" rel="noopener noreferrer">
                          <MapPin className="w-4 h-4 mr-2" />
                          View on Google Maps
                        </a>
                      </Button>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                    <div className="glass-strong px-4 py-2 rounded-lg text-body-sm">
                      <span className="font-medium text-foreground">{property.location.neighborhood}</span>
                    </div>
                    <div className="glass-strong px-4 py-2 rounded-lg text-body-sm">
                      <span className="font-medium text-foreground">{formatNumber(property.specs.area)} sq ft</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Inquiry Form */}
            <section aria-labelledby="inquiry-title">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 id="inquiry-title" className="text-heading-xl font-bold text-foreground mb-6">Schedule a Viewing</h2>
                <div className="glass-strong rounded-3xl p-8 md:p-12">
                  {submitStatus === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                        <Check className="w-10 h-10 text-green-500" aria-hidden="true" />
                      </div>
                      <h3 className="text-heading-lg font-bold text-foreground mb-2">Inquiry Submitted!</h3>
                      <p className="text-body text-muted-foreground mb-6 max-w-md mx-auto">
                        Thank you for your interest in {property.title}. Our luxury specialist will contact you within 24 hours to discuss your requirements.
                      </p>
                      <Button variant="secondary" onClick={() => setSubmitStatus("idle")}>
                        Send Another Inquiry
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                      <div className="grid md:grid-cols-2 gap-6">
                        <Input
                          label="Full Name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          error={formErrors.name}
                          placeholder="John Doe"
                          required
                        />
                        <Input
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          error={formErrors.email}
                          placeholder="john@example.com"
                          required
                        />
                        <Input
                          label="Phone Number"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          error={formErrors.phone}
                          placeholder="+1 (555) 000-0000"
                          required
                        />
                        <Select
                          label="Inquiry Type"
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={handleInputChange}
                          error={formErrors.inquiryType}
                          options={[
                            { value: "viewing", label: "Schedule a Viewing" },
                            { value: "info", label: "Request More Information" },
                            { value: "valuation", label: "Property Valuation" },
                            { value: "investment", label: "Investment Inquiry" },
                            { value: "other", label: "Other" },
                          ]}
                        />
                      </div>
                      <Textarea
                        label="Message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        error={formErrors.message}
                        placeholder="Tell us about your requirements, preferred viewing times, or any specific questions..."
                        rows={5}
                        required
                      />
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full md:w-auto"
                        isLoading={isSubmitting}
                      >
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                        {isSubmitting ? "Sending..." : "Submit Inquiry"}
                      </Button>
                    </form>
                  )}
                </div>
              </motion.div>
            </section>
          </div>

          {/* Sidebar - Agent Info & Actions */}
          <div className="space-y-6">
            {/* Price Summary */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="sticky top-24 glass-strong rounded-3xl p-6 md:p-8 border border-brand-border"
            >
              <h3 className="text-heading-lg font-bold text-foreground mb-6">Price Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-body">
                  <span className="text-muted-foreground">Property Price</span>
                  <span className="font-semibold text-foreground">{formatPrice(property.price)}</span>
                </div>
                <div className="flex justify-between text-body">
                  <span className="text-muted-foreground">Price per Sq Ft</span>
                  <span className="font-semibold text-foreground">${formatNumber(Math.round(property.price / property.specs.area))}</span>
                </div>
                {property.type === "rent" && (
                  <div className="flex justify-between text-body">
                    <span className="text-muted-foreground">Monthly Rent</span>
                    <span className="font-semibold text-foreground">{formatPrice(property.price)}/mo</span>
                  </div>
                )}
                <div className="flex justify-between text-body">
                  <span className="text-muted-foreground">Total Area</span>
                  <span className="font-semibold text-foreground">{formatNumber(property.specs.area)} sq ft</span>
                </div>
                <div className="flex justify-between text-body">
                  <span className="text-muted-foreground">Lot Size</span>
                  <span className="font-semibold text-foreground">{property.specs.lotSize ? `${property.specs.lotSize} acres` : "N/A"}</span>
                </div>
              </div>
              <div className="border-t border-brand-border pt-6">
                <div className="flex justify-between text-heading-sm font-bold">
                  <span className="text-foreground">Total</span>
                  <span className="text-foreground">{formatPrice(property.price)}</span>
                </div>
                <p className="text-caption text-muted-foreground mt-2">*Estimated monthly costs not included</p>
              </div>
            </motion.aside>

            {/* Agent Card */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-3xl p-6 md:p-8 border border-brand-border"
            >
              <h3 className="text-heading-lg font-bold text-foreground mb-6">Listing Agent</h3>
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-full overflow-hidden ring-2 ring-brand-orange/20 flex-shrink-0">
                  <Image
                    src={property.agent.image}
                    alt={property.agent.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-heading-md font-bold text-foreground truncate">{property.agent.name}</p>
                  <p className="text-body-sm text-brand-orange font-medium">{property.agent.title}</p>
                  <p className="text-caption text-muted-foreground mt-1">Licensed Real Estate Agent</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <a href={`tel:${property.agent.phone}`} className="flex items-center gap-3 text-body text-foreground hover:text-brand-orange transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-white transition-all">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span>{property.agent.phone}</span>
                </a>
                <a href={`mailto:${property.agent.email}`} className="flex items-center gap-3 text-body text-foreground hover:text-brand-orange transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-white transition-all">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span>{property.agent.email}</span>
                </a>
              </div>
              <Button variant="primary" className="w-full mt-6" asChild>
                <a href="/contact">Contact Agent</a>
              </Button>
            </motion.aside>

            {/* Quick Actions */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-3xl p-6 md:p-8 border border-brand-border"
            >
              <h3 className="text-heading-lg font-bold text-foreground mb-6">Actions</h3>
              <div className="space-y-3">
                <Button variant="secondary" className="w-full justify-start gap-3" asChild>
                  <a href="/properties">
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    Back to Properties
                  </a>
                </Button>
                <button className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl glass-strong border border-brand-border text-body font-medium text-foreground hover:bg-brand-orange/5 hover:border-brand-orange/50 transition-all">
                  <Share2 className="w-5 h-5" aria-hidden="true" />
                  Share Property
                </button>
                <button className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl glass-strong border border-brand-border text-body font-medium text-foreground hover:bg-brand-orange/5 hover:border-brand-orange/50 transition-all">
                  <Heart className="w-5 h-5" aria-hidden="true" />
                  Save to Favorites
                </button>
                <button className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl glass-strong border border-brand-border text-body font-medium text-foreground hover:bg-brand-orange/5 hover:border-brand-orange/50 transition-all">
                  <Map className="w-5 h-5" aria-hidden="true" />
                  View Neighborhood
                </button>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </>
  );
}