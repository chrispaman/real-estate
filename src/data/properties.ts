export interface Property {
  id: string;
  title: string;
  slug: string;
  price: number;
  type: "sale" | "rent";
  propertyType: "house" | "apartment" | "villa" | "penthouse" | "estate" | "townhouse";
  status: "featured" | "new" | "sold" | "pending";
  location: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    coordinates: { lat: number; lng: number };
    neighborhood: string;
  };
  specs: {
    bedrooms: number;
    bathrooms: number;
    area: number; // sq ft
    lotSize?: number; // acres
    yearBuilt: number;
    parking: number;
    floors?: number;
  };
  features: string[];
  images: string[];
  description: string;
  highlights: string[];
  agent: {
    id: string;
    name: string;
    title: string;
    image: string;
    phone: string;
    email: string;
  };
  virtualTourUrl?: string;
  videoUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export const properties: Property[] = [
  {
    id: "prop-1",
    title: "The Penthouse at One Madison",
    slug: "penthouse-one-madison",
    price: 48500000,
    type: "sale",
    propertyType: "penthouse",
    status: "featured",
    location: {
      address: "1 Madison Avenue",
      city: "New York",
      state: "NY",
      zipCode: "10010",
      country: "USA",
      coordinates: { lat: 40.7413, lng: -73.9895 },
      neighborhood: "Flatiron District",
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      area: 8200,
      yearBuilt: 2015,
      parking: 3,
      floors: 2,
    },
    features: [
      "Private elevator access",
      "360° city views",
      "Wine cellar",
      "Home automation",
      "Private terrace with pool",
      "Chef's kitchen",
      "Master suite with dual baths",
      "Staff quarters",
    ],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1920&q=80",
    ],
    description: "Perched atop the iconic One Madison tower, this extraordinary penthouse offers an unprecedented lifestyle in the heart of Manhattan. Spanning two levels with 8,200 square feet of meticulously designed living space, this residence redefines urban luxury.",
    highlights: [
      "Designed by renowned architect Daniel Libeskind",
      "LEED Gold certified building",
      "24/7 concierge and security",
      "Building amenities: spa, fitness center, screening room",
    ],
    agent: {
      id: "agent-1",
      name: "Victoria Sterling",
      title: "Senior Luxury Specialist",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
      phone: "+1 (212) 555-0142",
      email: "v.sterling@aureusestate.com",
    },
    virtualTourUrl: "https://example.com/tour/prop-1",
    createdAt: "2024-01-15",
    updatedAt: "2024-11-20",
  },
  {
    id: "prop-2",
    title: "Malibu Oceanfront Estate",
    slug: "malibu-oceanfront-estate",
    price: 65000000,
    type: "sale",
    propertyType: "estate",
    status: "featured",
    location: {
      address: "24500 Malibu Road",
      city: "Malibu",
      state: "CA",
      zipCode: "90265",
      country: "USA",
      coordinates: { lat: 34.0259, lng: -118.7798 },
      neighborhood: "Carbon Beach",
    },
    specs: {
      bedrooms: 7,
      bathrooms: 9,
      area: 12500,
      lotSize: 2.3,
      yearBuilt: 2018,
      parking: 8,
    },
    features: [
      "150 ft private beach frontage",
      "Infinity pool overlooking Pacific",
      "Guest house (3 beds)",
      "Tennis court",
      "Home theater",
      "Wine cave",
      "Smart home integration",
      "Helipad",
    ],
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1920&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
    ],
    description: "A rare offering on Carbon Beach, this architectural masterpiece commands 150 feet of pristine beachfront. Designed for seamless indoor-outdoor living, the estate features floor-to-ceiling glass walls that frame the Pacific like living artwork.",
    highlights: [
      "Architect: Richard Meier",
      "Private gated community",
      "Deep water dock access",
      "Ocean desalination system",
    ],
    agent: {
      id: "agent-2",
      name: "Marcus Thornton",
      title: "West Coast Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      phone: "+1 (310) 555-0187",
      email: "m.thornton@aureusestate.com",
    },
    videoUrl: "https://example.com/video/prop-2",
    createdAt: "2024-02-20",
    updatedAt: "2024-11-18",
  },
  {
    id: "prop-3",
    title: "Mayfair Townhouse",
    slug: "mayfair-townhouse",
    price: 18500000,
    type: "sale",
    propertyType: "townhouse",
    status: "new",
    location: {
      address: "42 Grosvenor Square",
      city: "London",
      state: "",
      zipCode: "W1K 6AH",
      country: "UK",
      coordinates: { lat: 51.5094, lng: -0.1512 },
      neighborhood: "Mayfair",
    },
    specs: {
      bedrooms: 6,
      bathrooms: 7,
      area: 7800,
      yearBuilt: 1840,
      parking: 2,
      floors: 5,
    },
    features: [
      "Grade II listed building",
      "Restored period details",
      "Lift serving all floors",
      "Subterranean spa complex",
      "Wine vault",
      "Rooftop terrace",
      "Staff accommodation",
      "Secure underground parking",
    ],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
    ],
    description: "An exquisite Georgian townhouse on one of London's most prestigious garden squares. Meticulously restored to blend historic grandeur with contemporary luxury, spanning five floors with a stunning subterranean extension.",
    highlights: [
      "Overlooks private garden square",
      "Walking distance to Hyde Park",
      "Concierge service",
      "Portman Estate leasehold",
    ],
    agent: {
      id: "agent-3",
      name: "Charlotte Cavendish",
      title: "International Director",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
      phone: "+44 20 7555 0192",
      email: "c.cavendish@aureusestate.com",
    },
    virtualTourUrl: "https://example.com/tour/prop-3",
    createdAt: "2024-11-01",
    updatedAt: "2024-11-01",
  },
  {
    id: "prop-4",
    title: "Villa Serena - Lake Como",
    slug: "villa-serena-lake-como",
    price: 12500000,
    type: "sale",
    propertyType: "villa",
    status: "featured",
    location: {
      address: "Via Bellagio 15",
      city: "Bellagio",
      state: "CO",
      zipCode: "22021",
      country: "Italy",
      coordinates: { lat: 45.9867, lng: 9.2562 },
      neighborhood: "Lake Como",
    },
    specs: {
      bedrooms: 8,
      bathrooms: 9,
      area: 9500,
      lotSize: 4.2,
      yearBuilt: 1780,
      parking: 6,
      floors: 3,
    },
    features: [
      "Historic 18th-century villa",
      "Private boat dock",
      "Terraced gardens",
      "Olive grove",
      "Lake-view infinity pool",
      "Frescoed ceilings",
      "Private chapel",
      "Guest villa (4 beds)",
    ],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1920&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1920&q=80",
    ],
    description: "Villa Serena stands as a testament to Italian aristocratic elegance on the shores of Lake Como. This meticulously restored 18th-century villa offers unparalleled privacy and breathtaking vistas across the water to the Alps.",
    highlights: [
      "UNESCO World Heritage vicinity",
      "Helicopter landing zone",
      "Private chef available",
      "Concierge services",
    ],
    agent: {
      id: "agent-4",
      name: "Alessandro Romano",
      title: "European Estates Specialist",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      phone: "+39 02 5555 0147",
      email: "a.romano@aureusestate.com",
    },
    createdAt: "2024-03-10",
    updatedAt: "2024-11-15",
  },
  {
    id: "prop-5",
    title: "Sky Residence - Dubai Marina",
    slug: "sky-residence-dubai-marina",
    price: 8500000,
    type: "sale",
    propertyType: "apartment",
    status: "new",
    location: {
      address: "Marina Heights Tower",
      city: "Dubai",
      state: "",
      zipCode: "00000",
      country: "UAE",
      coordinates: { lat: 25.0772, lng: 55.1337 },
      neighborhood: "Dubai Marina",
    },
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      area: 5200,
      yearBuilt: 2022,
      parking: 3,
    },
    features: [
      "Marina & skyline views",
      "Smart home automation",
      "Private pool on terrace",
      "Gourmet kitchen",
      "Maid's room",
      "Storage unit",
      "Building: gym, pool, spa",
      "Direct metro access",
    ],
    images: [
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1920&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
    ],
    description: "An ultra-modern sky residence in Dubai's most coveted waterfront address. Floor-to-ceiling windows frame panoramic views of the Marina, Palm Jumeirah, and the Arabian Gulf beyond.",
    highlights: [
      "Emaar development",
      "Golden Visa eligible",
      "Rental yield guarantee",
      "White-glove handover",
    ],
    agent: {
      id: "agent-5",
      name: "Hassan Al-Mansouri",
      title: "MENA Regional Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      phone: "+971 4 555 0123",
      email: "h.almansouri@aureusestate.com",
    },
    virtualTourUrl: "https://example.com/tour/prop-5",
    createdAt: "2024-10-15",
    updatedAt: "2024-10-15",
  },
  {
    id: "prop-6",
    title: "Upper East Side Classic",
    slug: "upper-east-side-classic",
    price: 9750000,
    type: "sale",
    propertyType: "house",
    status: "pending",
    location: {
      address: "1120 Park Avenue",
      city: "New York",
      state: "NY",
      zipCode: "10128",
      country: "USA",
      coordinates: { lat: 40.7812, lng: -73.9665 },
      neighborhood: "Upper East Side",
    },
    specs: {
      bedrooms: 5,
      bathrooms: 5,
      area: 4800,
      yearBuilt: 1925,
      parking: 2,
      floors: 5,
    },
    features: [
      "Pre-war cooperative",
      "Park Avenue frontage",
      "Original herringbone floors",
      "Wood-burning fireplaces",
      "Eat-in kitchen",
      "Private roof deck",
      "Storage room",
      "Building gym",
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1920&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80",
    ],
    description: "A quintessential Park Avenue residence in a landmark pre-war cooperative. This sun-drenched home offers classic New York elegance with modern updates throughout, including a chef's kitchen and luxurious primary suite.",
    highlights: [
      "Pet-friendly building",
      "Live-in superintendent",
      "Bike room",
      "Central Park adjacent",
    ],
    agent: {
      id: "agent-1",
      name: "Victoria Sterling",
      title: "Senior Luxury Specialist",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
      phone: "+1 (212) 555-0142",
      email: "v.sterling@aureusestate.com",
    },
    createdAt: "2024-09-20",
    updatedAt: "2024-11-22",
  },
];

export const propertyTypes = [
  { value: "house", label: "House" },
  { value: "apartment", label: "Apartment" },
  { value: "villa", label: "Villa" },
  { value: "penthouse", label: "Penthouse" },
  { value: "estate", label: "Estate" },
  { value: "townhouse", label: "Townhouse" },
] as const;

export const priceRanges = [
  { min: 0, max: 1000000, label: "Under $1M" },
  { min: 1000000, max: 5000000, label: "$1M - $5M" },
  { min: 5000000, max: 10000000, label: "$5M - $10M" },
  { min: 10000000, max: 25000000, label: "$10M - $25M" },
  { min: 25000000, max: 50000000, label: "$25M - $50M" },
  { min: 50000000, max: null, label: "$50M+" },
] as const;

export const locations = [
  "New York, NY",
  "Los Angeles, CA",
  "Miami, FL",
  "London, UK",
  "Paris, France",
  "Dubai, UAE",
  "Lake Como, Italy",
  "Aspen, CO",
  "Hamptons, NY",
  "Malibu, CA",
] as const;