export interface Agent {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  phone: string;
  email: string;
  license: string;
  languages: string[];
  specialties: string[];
  regions: string[];
  salesVolume: number;
  transactions: number;
  yearsExperience: number;
  rating: number;
  reviewCount: number;
  social: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
  featuredProperties: string[];
}

export const agents: Agent[] = [
  {
    id: "agent-1",
    name: "Victoria Sterling",
    title: "Senior Luxury Specialist",
    bio: "With over 15 years of experience in Manhattan's most exclusive markets, Victoria has represented buyers and sellers in transactions totaling over $2.3 billion. Her deep network and discretion make her the go-to advisor for high-net-worth individuals seeking privacy and expertise.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    phone: "+1 (212) 555-0142",
    email: "v.sterling@aureusestate.com",
    license: "NY License #1098765",
    languages: ["English", "French", "Mandarin"],
    specialties: ["Ultra-luxury condos", "Townhouses", "Co-ops", "New development"],
    regions: ["Manhattan", "Brooklyn Heights", "TriBeCa", "Upper East Side"],
    salesVolume: 2300000000,
    transactions: 342,
    yearsExperience: 15,
    rating: 4.9,
    reviewCount: 127,
    social: {
      linkedin: "https://linkedin.com/in/victoriasterling",
      instagram: "https://instagram.com/victoriasterlingre",
    },
    featuredProperties: ["prop-1", "prop-6"],
  },
  {
    id: "agent-2",
    name: "Marcus Thornton",
    title: "West Coast Director",
    bio: "Marcus leads Aureus Estate's West Coast division, specializing in coastal luxury properties from Malibu to Montecito. His background in architecture and development gives clients unique insight into property potential and investment value.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    phone: "+1 (310) 555-0187",
    email: "m.thornton@aureusestate.com",
    license: "CA License #01987654",
    languages: ["English", "Spanish"],
    specialties: ["Beachfront estates", "Architectural homes", "Development sites", "Vineyard properties"],
    regions: ["Malibu", "Santa Monica", "Beverly Hills", "Montecito", "San Francisco"],
    salesVolume: 1850000000,
    transactions: 287,
    yearsExperience: 18,
    rating: 4.9,
    reviewCount: 98,
    social: {
      linkedin: "https://linkedin.com/in/marcusthornton",
      instagram: "https://instagram.com/marcusthorntonre",
    },
    featuredProperties: ["prop-2"],
  },
  {
    id: "agent-3",
    name: "Charlotte Cavendish",
    title: "International Director",
    bio: "Charlotte oversees Aureus Estate's European portfolio, with particular expertise in London's prime central markets and the French Riviera. Her aristocratic background and multilingual capabilities provide unparalleled access to off-market opportunities.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    phone: "+44 20 7555 0192",
    email: "c.cavendish@aureusestate.com",
    license: "UK NAEA Member",
    languages: ["English", "French", "Italian", "German"],
    specialties: ["Historic properties", "Country estates", "City pied-à-terres", "Châteaux"],
    regions: ["London", "Cotswolds", "French Riviera", "Paris", "Tuscany"],
    salesVolume: 1420000000,
    transactions: 156,
    yearsExperience: 12,
    rating: 5.0,
    reviewCount: 67,
    social: {
      linkedin: "https://linkedin.com/in/charlottecavendish",
    },
    featuredProperties: ["prop-3"],
  },
  {
    id: "agent-4",
    name: "Alessandro Romano",
    title: "European Estates Specialist",
    bio: "Alessandro brings two decades of experience in Italy's most prestigious property markets. From Lake Como villas to Tuscan estates, his deep local knowledge and restoration expertise guide clients through complex international acquisitions.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    phone: "+39 02 5555 0147",
    email: "a.romano@aureusestate.com",
    license: "IT FIAIP Registered",
    languages: ["Italian", "English", "French", "German"],
    specialties: ["Historic villas", "Lakefront properties", "Vineyard estates", "Restoration projects"],
    regions: ["Lake Como", "Tuscany", "Amalfi Coast", "Sardinia", "Milan"],
    salesVolume: 980000000,
    transactions: 134,
    yearsExperience: 22,
    rating: 4.8,
    reviewCount: 89,
    social: {
      linkedin: "https://linkedin.com/in/alessandroromano",
      instagram: "https://instagram.com/alessandroromanoestates",
    },
    featuredProperties: ["prop-4"],
  },
  {
    id: "agent-5",
    name: "Hassan Al-Mansouri",
    title: "MENA Regional Director",
    bio: "Hassan spearheads Aureus Estate's expansion across the Middle East and North Africa. His expertise in Dubai's ultra-luxury market and understanding of Golden Visa programs make him invaluable for international investors.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    phone: "+971 4 555 0123",
    email: "h.almansouri@aureusestate.com",
    license: "UAE RERA Certified",
    languages: ["Arabic", "English", "French", "Russian"],
    specialties: ["Ultra-luxury apartments", "Palm Jumeirah villas", "Off-plan investments", "Golden Visa properties"],
    regions: ["Dubai", "Abu Dhabi", "Riyadh", "Doha", "Marrakech"],
    salesVolume: 750000000,
    transactions: 203,
    yearsExperience: 10,
    rating: 4.9,
    reviewCount: 112,
    social: {
      linkedin: "https://linkedin.com/in/hassanalmansouri",
      twitter: "https://twitter.com/hassanalmansouri",
    },
    featuredProperties: ["prop-5"],
  },
  {
    id: "agent-6",
    name: "Isabella Rossi",
    title: "Associate Luxury Advisor",
    bio: "Isabella represents the next generation of luxury real estate professionals. Her fresh perspective combined with rigorous training under Victoria Sterling makes her a rising star in the Manhattan market.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    phone: "+1 (212) 555-0156",
    email: "i.rossi@aureusestate.com",
    license: "NY License #1123456",
    languages: ["English", "Italian", "Spanish"],
    specialties: ["Luxury rentals", "First-time buyers", "Investment properties", "Relocation"],
    regions: ["Manhattan", "Brooklyn", "Queens Waterfront"],
    salesVolume: 125000000,
    transactions: 89,
    yearsExperience: 4,
    rating: 4.8,
    reviewCount: 45,
    social: {
      linkedin: "https://linkedin.com/in/isabellarossire",
      instagram: "https://instagram.com/isabellarossire",
    },
    featuredProperties: [],
  },
];

export const getAgentById = (id: string): Agent | undefined => {
  return agents.find((agent) => agent.id === id);
};

export const getFeaturedAgents = (): Agent[] => {
  return agents.filter((agent) => agent.featuredProperties.length > 0);
};