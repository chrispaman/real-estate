"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PropertyCarousel } from "@/components/property";
import { PropertyFilters } from "@/components/property/PropertyFilters";
import { SectionHeading } from "@/components/ui";
import { properties, propertyTypes, priceRanges, locations } from "@/data/properties";
import { Property } from "@/data/properties";
import { cn, formatPrice } from "@/lib/utils";
import { Grid, List, MapPin, Filter, X } from "lucide-react";
import { Button } from "@/components/ui";
import { PropertyCard } from "@/components/property/PropertyCard";

export default function PropertiesPage() {
  const [filters, setFilters] = useState({
    search: "",
    type: "all" as "sale" | "rent" | "all",
    propertyType: [] as string[],
    priceRange: null as { min: number; max: number | null } | null,
    location: "",
    bedrooms: null as number | null,
    bathrooms: null as number | null,
    minArea: null as number | null,
    features: [] as string[],
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "newest" | "area-desc">("newest");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          property.title.toLowerCase().includes(searchLower) ||
          property.location.city.toLowerCase().includes(searchLower) ||
          property.location.neighborhood.toLowerCase().includes(searchLower) ||
          property.features.some((f) => f.toLowerCase().includes(searchLower)) ||
          property.description.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Type filter
      if (filters.type !== "all" && property.type !== filters.type) return false;

      // Property type filter
      if (filters.propertyType.length > 0 && !filters.propertyType.includes(property.propertyType)) return false;

      // Price range filter
      if (filters.priceRange) {
        if (property.price < filters.priceRange.min) return false;
        if (filters.priceRange.max && property.price > filters.priceRange.max) return false;
      }

      // Location filter
      if (filters.location) {
        const locLower = filters.location.toLowerCase();
        const matchesLocation =
          property.location.city.toLowerCase().includes(locLower) ||
          property.location.state.toLowerCase().includes(locLower) ||
          property.location.country.toLowerCase().includes(locLower) ||
          property.location.neighborhood.toLowerCase().includes(locLower);
        if (!matchesLocation) return false;
      }

      // Bedrooms filter
      if (filters.bedrooms && property.specs.bedrooms < filters.bedrooms) return false;

      // Bathrooms filter
      if (filters.bathrooms && property.specs.bathrooms < filters.bathrooms) return false;

      // Min area filter
      if (filters.minArea && property.specs.area < filters.minArea) return false;

      // Features filter
      if (filters.features.length > 0) {
        const hasAllFeatures = filters.features.every((feature) =>
          property.features.some((f) => f.toLowerCase().includes(feature.toLowerCase()))
        );
        if (!hasAllFeatures) return false;
      }

      return true;
    });
  }, [filters]);

  const sortedProperties = useMemo(() => {
    const sorted = [...filteredProperties];
    switch (sortBy) {
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price);
      case "area-desc":
        return sorted.sort((a, b) => b.specs.area - a.specs.area);
      case "newest":
      default:
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }, [filteredProperties, sortBy]);

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
    if (key === "type") return value !== "all";
    if (Array.isArray(value)) return value.length > 0;
    if (value === null || value === "") return false;
    return true;
  });

  const activeFilterCount = Object.entries(filters).reduce((count, [key, value]) => {
    if (key === "type" && value !== "all") return count + 1;
    if (Array.isArray(value)) return count + value.length;
    if (value !== null && value !== "") return count + 1;
    return count;
  }, 0);

  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center" aria-labelledby="properties-hero-title">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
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
              Explore Our Portfolio
            </span>
            <h1 id="properties-hero-title" className="text-display-sm md:text-display-md lg:text-display-lg font-bold text-brand-white mb-4">
              Exceptional Properties
            </h1>
            <p className="text-body-lg text-brand-white/70">
              Discover our curated collection of the world&apos;s most remarkable luxury residences.
              Each property represents the pinnacle of design, location, and lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-label="Properties filters and results">
        <div className="container-custom section-padding">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              <PropertyFilters
                onFilterChange={setFilters}
                initialFilters={filters}
                resultsCount={sortedProperties.length}
              />
            </aside>

            {/* Results */}
            <div className="flex-1 min-w-0">
              {/* Results Header */}
              <motion.div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div>
                  <p className="text-body text-muted-foreground">
                    {sortedProperties.length} {sortedProperties.length === 1 ? "property" : "properties"} found
                    {hasActiveFilters && (
                      <>
                        {" | "}
                        <Button variant="ghost" size="sm" onClick={() => setFilters({
                          search: "",
                          type: "all",
                          propertyType: [],
                          priceRange: null,
                          location: "",
                          bedrooms: null,
                          bathrooms: null,
                          minArea: null,
                          features: [],
                        })} className="text-brand-orange hover:text-brand-orange-light">
                          <X className="w-4 h-4 mr-1" />
                          Clear filters
                        </Button>
                      </>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {/* View Mode Toggle */}
                  <div className="flex bg-brand-border rounded-lg p-1" role="group" aria-label="View mode">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={cn(
                        "p-2 rounded transition-all duration-200",
                        viewMode === "grid"
                          ? "bg-brand-dark text-brand-white shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      aria-label="Grid view"
                      aria-pressed={viewMode === "grid"}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={cn(
                        "p-2 rounded transition-all duration-200",
                        viewMode === "list"
                          ? "bg-brand-dark text-brand-white shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      aria-label="List view"
                      aria-pressed={viewMode === "list"}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Sort Select */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="input-field py-2 px-4 w-auto min-w-[180px] text-body-sm"
                    aria-label="Sort properties"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="area-desc">Largest First</option>
                  </select>
                </div>
              </motion.div>

              {/* Properties Grid/List */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={viewMode}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {viewMode === "grid" ? (
                    <div
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                      role="list"
                      aria-label="Properties grid"
                    >
                      {sortedProperties.map((property, index) => (
                        <motion.article
                          key={property.id}
                          role="listitem"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                          <PropertyCard property={property} />
                        </motion.article>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4" role="list" aria-label="Properties list">
                      {sortedProperties.map((property, index) => (
                        <motion.article
                          key={property.id}
                          role="listitem"
                          className="flex gap-6 p-4 rounded-2xl glass-strong border border-brand-border hover:border-brand-orange/50 transition-all"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                          <div className="relative w-48 h-36 flex-shrink-0 rounded-xl overflow-hidden">
                            <img
                              src={property.images[0]}
                              alt={`${property.title} - Main view`}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                            <div className="absolute top-3 left-3 right-3 flex justify-between">
                              <span className="px-2 py-1 rounded-full text-caption font-semibold bg-brand-dark/90 text-brand-white">
                                {property.propertyType}
                              </span>
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 text-body-sm text-muted-foreground mb-2">
                              <MapPin className="w-3 h-3" aria-hidden="true" />
                              <span>{property.location.neighborhood}, {property.location.city}</span>
                            </div>
                            <h3 className="text-heading-md font-bold text-foreground mb-2 truncate">{property.title}</h3>
                            <div className="flex items-center gap-4 text-body-sm text-muted-foreground mb-3">
                              <span className="flex items-center gap-1.5 font-medium text-foreground text-heading-sm">
                                {formatPrice(property.price)}
                                {property.type === "rent" && "/mo"}
                              </span>
                              <span className="flex items-center gap-1.5">🛏 {property.specs.bedrooms} Bd</span>
                              <span className="flex items-center gap-1.5">🛁 {property.specs.bathrooms} Ba</span>
                              <span className="flex items-center gap-1.5">📐 {property.specs.area.toLocaleString()} sqft</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {property.features.slice(0, 3).map((feature, i) => (
                                <span key={i} className="px-3 py-1 rounded-full text-caption font-medium bg-brand-border text-foreground">
                                  {feature}
                                </span>
                              ))}
                              {property.features.length > 3 && (
                                <span className="px-3 py-1 rounded-full text-caption font-medium bg-brand-border text-foreground">
                                  +{property.features.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex-shrink-0 self-start">
                            <Button variant="primary" size="sm" asChild>
                              <a href={`/properties/${property.slug}`}>View Details</a>
                            </Button>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* No Results */}
              {sortedProperties.length === 0 && (
                <motion.div
                  className="text-center py-20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="w-20 h-20 rounded-full bg-brand-border flex items-center justify-center mx-auto mb-6">
                    <Filter className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-heading-lg font-bold text-foreground mb-2">No Properties Found</h3>
                  <p className="text-body text-muted-foreground mb-6 max-w-md mx-auto">
                    Try adjusting your filters or search terms to find what you&apos;re looking for.
                  </p>
                  <Button variant="secondary" onClick={() => setFilters({
                    search: "",
                    type: "all",
                    propertyType: [],
                    priceRange: null,
                    location: "",
                    bedrooms: null,
                    bathrooms: null,
                    minArea: null,
                    features: [],
                  })}>
                    <X className="w-4 h-4 mr-1" />
                    Clear All Filters
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

