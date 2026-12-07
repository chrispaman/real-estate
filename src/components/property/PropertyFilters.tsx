"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, MapPin, ChevronDown, SlidersHorizontal, Square } from "lucide-react";
import { Button, Input, Select, Badge } from "@/components/ui";
import { cn, formatPrice } from "@/lib/utils";
import { propertyTypes, priceRanges, locations } from "@/data/properties";

interface PropertyFiltersProps {
  onFilterChange: (filters: PropertyFilters) => void;
  initialFilters?: PropertyFilters;
  resultsCount?: number;
}

interface PropertyFilters {
  search: string;
  type: "sale" | "rent" | "all";
  propertyType: string[];
  priceRange: { min: number; max: number | null } | null;
  location: string;
  bedrooms: number | null;
  bathrooms: number | null;
  minArea: number | null;
  features: string[];
}

const defaultFilters: PropertyFilters = {
  search: "",
  type: "all",
  propertyType: [],
  priceRange: null,
  location: "",
  bedrooms: null,
  bathrooms: null,
  minArea: null,
  features: [],
};

const bedroomOptions = [
  { value: "", label: "Any" },
  { value: "1", label: "1+" },
  { value: "2", label: "2+" },
  { value: "3", label: "3+" },
  { value: "4", label: "4+" },
  { value: "5", label: "5+" },
];

const bathroomOptions = [
  { value: "", label: "Any" },
  { value: "1", label: "1+" },
  { value: "2", label: "2+" },
  { value: "3", label: "3+" },
  { value: "4", label: "4+" },
];

export function PropertyFilters({
  onFilterChange,
  initialFilters = defaultFilters,
  resultsCount = 0,
}: PropertyFiltersProps) {
  const [filters, setFilters] = useState<PropertyFilters>(initialFilters);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  const updateFilter = <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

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
    <div className="sticky top-24 z-40">
      <div className="container-custom section-padding">
        <Button
          variant="outline"
          size="sm"
          className="md:hidden mb-4 w-full justify-start gap-2"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
        >
          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          Filters {hasActiveFilters && <Badge variant="premium" size="sm">{activeFilterCount}</Badge>}
          <ChevronDown className={cn("w-4 h-4 ml-auto transition-transform", isMobileOpen && "rotate-180")} />
        </Button>

        <AnimatePresence>
          {(isMobileOpen || typeof window !== "undefined") && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={cn(
                "bg-background border border-brand-border rounded-2xl p-6 space-y-6",
                "md:block hidden",
                isMobileOpen && "md:block"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-heading-md font-bold">Filters</h3>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-1" />
                    Clear All
                  </Button>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <label htmlFor="search" className="label-text">Keywords</label>
                  <Input
                    id="search"
                    placeholder="Property name, address, features..."
                    value={filters.search}
                    onChange={(e) => updateFilter("search", e.target.value)}
                    leftIcon={<Filter className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <label className="label-text">Transaction Type</label>
                  <div className="flex gap-3" role="radiogroup" aria-label="Transaction type">
                    {(["all", "sale", "rent"] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => updateFilter("type", type)}
                        className={cn(
                          "flex-1 px-4 py-3 rounded-lg font-medium text-body-sm transition-all duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                          filters.type === type
                            ? "bg-brand-dark text-brand-white"
                            : "bg-brand-border text-foreground hover:bg-brand-border/50"
                        )}
                        role="radio"
                        aria-checked={filters.type === type}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label-text">Property Types</label>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Property types">
                    {propertyTypes.map((pt) => (
                      <button
                        key={pt.value}
                        onClick={() =>
                          updateFilter("propertyType", filters.propertyType.includes(pt.value)
                            ? filters.propertyType.filter((v) => v !== pt.value)
                            : [...filters.propertyType, pt.value])
                        }
                        className={cn(
                          "px-4 py-2 rounded-lg text-body-sm font-medium transition-all duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                          filters.propertyType.includes(pt.value)
                            ? "bg-brand-dark text-brand-white"
                            : "bg-brand-border text-foreground hover:bg-brand-border/50"
                        )}
                        role="checkbox"
                        aria-checked={filters.propertyType.includes(pt.value)}
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label-text">Price Range</label>
                  <Select
                    value={filters.priceRange ? `${filters.priceRange.min}-${filters.priceRange.max || "max"}` : ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) {
                        updateFilter("priceRange", null);
                        return;
                      }
                      const [min, max] = val.split("-");
                      updateFilter("priceRange", {
                        min: parseInt(min),
                        max: max === "max" ? null : parseInt(max),
                      });
                    }}
                    options={[
                      { value: "", label: "Any Price" },
                      ...priceRanges.map((pr) => ({
                        value: `${pr.min}-${pr.max || "max"}`,
                        label: pr.label,
                      })),
                    ]}
                  />
                </div>

                <div>
                  <label className="label-text">Location</label>
                  <Select
                    value={filters.location}
                    onChange={(e) => updateFilter("location", e.target.value)}
                    options={[
                      { value: "", label: "Any Location" },
                      ...locations.map((loc) => ({ value: loc, label: loc })),
                    ]}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bedrooms" className="label-text">Bedrooms</label>
                    <Select
                      id="bedrooms"
                      value={filters.bedrooms?.toString() || ""}
                      onChange={(e) => updateFilter("bedrooms", e.target.value ? parseInt(e.target.value) : null)}
                      options={bedroomOptions.map((opt) => ({ value: opt.value, label: opt.label }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="label-text">Bathrooms</label>
                    <Select
                      id="bathrooms"
                      value={filters.bathrooms?.toString() || ""}
                      onChange={(e) => updateFilter("bathrooms", e.target.value ? parseInt(e.target.value) : null)}
                      options={bathroomOptions.map((opt) => ({ value: opt.value, label: opt.label }))}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="minArea" className="label-text">Min Area (sq ft)</label>
                  <Input
                    id="minArea"
                    type="number"
                    placeholder="e.g., 2000"
                    value={filters.minArea?.toString() || ""}
                    onChange={(e) => updateFilter("minArea", e.target.value ? parseInt(e.target.value) : null)}
                    leftIcon={<Square className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <label className="label-text">Must-Have Features</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Pool",
                      "Garden",
                      "Garage",
                      "Gym",
                      "Wine Cellar",
                      "Home Theater",
                      "Smart Home",
                      "Elevator",
                      "Terrace",
                      "Waterfront",
                      "Mountain View",
                      "City View",
                    ].map((feature) => (
                      <button
                        key={feature}
                        onClick={() =>
                          updateFilter("features", filters.features.includes(feature)
                            ? filters.features.filter((f) => f !== feature)
                            : [...filters.features, feature])
                        }
                        className={cn(
                          "px-3 py-1.5 rounded-full text-body-sm font-medium transition-all duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                          filters.features.includes(feature)
                            ? "bg-brand-dark text-brand-white"
                            : "bg-brand-border text-foreground hover:bg-brand-border/50"
                        )}
                        role="checkbox"
                        aria-checked={filters.features.includes(feature)}
                      >
                        {feature}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="md:hidden" style={{ height: isMobileOpen ? "auto" : 0 }} />
      </div>

      <div className="hidden md:block container-custom section-padding pt-0">
        <div className="glass-strong rounded-2xl p-4 md:p-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <label htmlFor="search-desktop" className="sr-only">Search</label>
              <Input
                id="search-desktop"
                placeholder="Search properties..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
                leftIcon={<Filter className="w-4 h-4" />}
                className="w-full"
              />
            </div>

            <div className="flex items-center gap-2">
              {(["sale", "rent"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => updateFilter("type", filters.type === type ? "all" : type)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-body-sm font-medium transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                    filters.type === type
                      ? "bg-brand-dark text-brand-white"
                      : "bg-brand-border text-foreground hover:bg-brand-border/50"
                  )}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            <Select
              value={filters.priceRange ? `${filters.priceRange.min}-${filters.priceRange.max || "max"}` : ""}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) {
                  updateFilter("priceRange", null);
                  return;
                }
                const [min, max] = val.split("-");
                updateFilter("priceRange", {
                  min: parseInt(min),
                  max: max === "max" ? null : parseInt(max),
                });
              }}
              options={[
                { value: "", label: "Price Range" },
                ...priceRanges.map((pr) => ({
                  value: `${pr.min}-${pr.max || "max"}`,
                  label: pr.label,
                })),
              ]}
              className="w-[180px]"
            />

            <Select
              value={filters.location}
              onChange={(e) => updateFilter("location", e.target.value)}
              options={[
                { value: "", label: "Location" },
                ...locations.map((loc) => ({ value: loc, label: loc })),
              ]}
              className="w-[200px]"
            />

            <Select
              value={filters.bedrooms?.toString() || ""}
              onChange={(e) => updateFilter("bedrooms", e.target.value ? parseInt(e.target.value) : null)}
              options={bedroomOptions.map((opt) => ({ value: opt.value, label: opt.label }))}
              className="w-[130px]"
            />

            <Button
              variant={hasActiveFilters ? "primary" : "secondary"}
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="ml-auto"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Advanced {hasActiveFilters && <Badge variant="premium" size="sm">{activeFilterCount}</Badge>}
              <ChevronDown className={cn("w-4 h-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
            </Button>
          </div>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-brand-border space-y-4"
              >
                <div>
                  <label className="label-text">Property Types</label>
                  <div className="flex flex-wrap gap-2">
                    {propertyTypes.map((pt) => (
                      <button
                        key={pt.value}
                        onClick={() =>
                          updateFilter("propertyType", filters.propertyType.includes(pt.value)
                            ? filters.propertyType.filter((v) => v !== pt.value)
                            : [...filters.propertyType, pt.value])
                        }
                        className={cn(
                          "px-4 py-2 rounded-lg text-body-sm font-medium transition-all duration-200",
                          filters.propertyType.includes(pt.value)
                            ? "bg-brand-dark text-brand-white"
                            : "bg-brand-border text-foreground hover:bg-brand-border/50"
                        )}
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="bathrooms-desktop" className="label-text">Bathrooms</label>
                    <Select
                      id="bathrooms-desktop"
                      value={filters.bathrooms?.toString() || ""}
                      onChange={(e) => updateFilter("bathrooms", e.target.value ? parseInt(e.target.value) : null)}
                      options={bathroomOptions.map((opt) => ({ value: opt.value, label: opt.label }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="minArea-desktop" className="label-text">Min Area</label>
                    <Input
                      id="minArea-desktop"
                      type="number"
                      placeholder="Min sq ft"
                      value={filters.minArea?.toString() || ""}
                      onChange={(e) => updateFilter("minArea", e.target.value ? parseInt(e.target.value) : null)}
                    />
                  </div>
                </div>

                <div>
                  <label className="label-text">Features</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Pool",
                      "Garden",
                      "Garage",
                      "Gym",
                      "Wine Cellar",
                      "Home Theater",
                      "Smart Home",
                      "Elevator",
                      "Terrace",
                      "Waterfront",
                      "Mountain View",
                      "City View",
                    ].map((feature) => (
                      <button
                        key={feature}
                        onClick={() =>
                          updateFilter("features", filters.features.includes(feature)
                            ? filters.features.filter((f) => f !== feature)
                            : [...filters.features, feature])
                        }
                        className={cn(
                          "px-3 py-1.5 rounded-full text-body-sm font-medium transition-all duration-200",
                          filters.features.includes(feature)
                            ? "bg-brand-dark text-brand-white"
                            : "bg-brand-border text-foreground hover:bg-brand-border/50"
                        )}
                      >
                        {feature}
                      </button>
                    ))}
                  </div>
                </div>

                {hasActiveFilters && (
                  <div className="flex justify-end">
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      <X className="w-4 h-4 mr-1" />
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {resultsCount > 0 && (
        <div className="container-custom section-padding pt-0 pb-4">
          <p className="text-body-sm text-muted-foreground" aria-live="polite">
            {resultsCount} {resultsCount === 1 ? "property" : "properties"} found
          </p>
        </div>
      )}
    </div>
  );
}