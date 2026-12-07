"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Square, Tag } from "lucide-react";
import { Badge } from "@/components/ui";
import { cn, formatPrice } from "@/lib/utils";
import type { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  variant?: "default" | "featured" | "compact";
  priority?: boolean;
}

export function PropertyCard({ property, variant = "default", priority = false }: PropertyCardProps) {
  const isFeatured = variant === "featured";

  return (
    <motion.article
      className={cn(
        "group relative rounded-2xl overflow-hidden bg-white dark:bg-brand-dark-light",
        "transition-all duration-500 hover:shadow-elevation-3 hover:-translate-y-1",
        isFeatured ? "md:col-span-2 md:row-span-2" : ""
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/properties/${property.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
        aria-label={`View details for ${property.title}`}
      >
        <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden">
          <Image
            src={property.images[0]}
            alt={`${property.title} - Main view`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading={priority ? "eager" : "lazy"}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/AB//2Q=="
            priority={priority}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

          <div className="absolute top-4 left-4 right-4 flex justify-between">
            <Badge variant="premium" size="sm" className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              {property.status === "featured" && "Featured"}
              {property.status === "new" && "New Listing"}
              {property.status === "pending" && "Pending"}
              {property.status === "sold" && "Sold"}
            </Badge>
            <Badge variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              {property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
            </Badge>
          </div>

          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="glass-strong px-4 py-2 rounded-lg">
                <span className="text-body-sm font-medium text-foreground">
                  {property.type === "sale" ? "For Sale" : "For Rent"}
                </span>
              </div>
              <button
                className="glass-strong p-2 rounded-lg hover:bg-brand-orange/10 transition-colors"
                aria-label="Add to favorites"
                onClick={(e) => e.preventDefault()}
              >
                <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 md:p-6">
          <div className="flex items-center gap-2 text-body-sm text-muted-foreground mb-3">
            <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">
              {property.location.neighborhood}, {property.location.city}
              {property.location.state && `, ${property.location.state}`}
            </span>
          </div>

          <h3 className="text-heading-md font-bold text-foreground mb-2 group-hover:text-brand-orange transition-colors line-clamp-1">
            {property.title}
          </h3>

          <div className="flex items-center gap-6 text-body-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              {formatPrice(property.price)}
              {property.type === "rent" && "/mo"}
            </span>
            <span className="flex items-center gap-1.5">
              <Bed className="w-4 h-4" aria-hidden="true" />
              {property.specs.bedrooms} Bd
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="w-4 h-4" aria-hidden="true" />
              {property.specs.bathrooms} Ba
            </span>
            <span className="flex items-center gap-1.5">
              <Square className="w-4 h-4" aria-hidden="true" />
              {property.specs.area.toLocaleString()} sqft
            </span>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Property features">
            {property.features.slice(0, 3).map((feature, index) => (
              <Badge key={index} variant="outline" size="sm">
                {feature}
              </Badge>
            ))}
            {property.features.length > 3 && (
              <Badge variant="outline" size="sm">
                +{property.features.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}