export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company?: string;
  image: string;
  content: string;
  rating: number;
  propertyType: string;
  location: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "James Caldwell",
    title: "Founder & CEO",
    company: "Caldwell Industries",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    content: "Aureus Estate delivered an experience that matched the caliber of the property. Victoria's knowledge of the Manhattan ultra-luxury market is unparalleled. She identified our Penthouse at One Madison before it hit the market and negotiated terms that exceeded our expectations.",
    rating: 5,
    propertyType: "Penthouse",
    location: "New York, NY",
  },
  {
    id: "test-2",
    name: "Princess Alia Al-Saud",
    title: "Royal Family Office",
    company: "",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    content: "Discretion is paramount for our family office. Charlotte Cavendish understood this implicitly. Her access to off-market properties in London and the South of France, combined with flawless execution, made our acquisition seamless. The highest standard of service.",
    rating: 5,
    propertyType: "Townhouse",
    location: "London, UK",
  },
  {
    id: "test-3",
    name: "David Chen",
    title: "Managing Partner",
    company: "Chen Capital Partners",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    content: "Marcus Thornton's architectural background was invaluable when we purchased our Malibu estate. He identified structural opportunities others missed, adding $3M in value post-renovation. His market intelligence on Carbon Beach is unmatched.",
    rating: 5,
    propertyType: "Oceanfront Estate",
    location: "Malibu, CA",
  },
  {
    id: "test-4",
    name: "Countess Giulia Visconti",
    title: "Aristocratic Family Office",
    company: "",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    content: "Alessandro Romano's expertise in historic Italian properties is extraordinary. He guided us through the complex restoration of Villa Serena on Lake Como, coordinating with UNESCO heritage consultants while preserving the villa's soul. A masterful advisor.",
    rating: 5,
    propertyType: "Historic Villa",
    location: "Lake Como, Italy",
  },
  {
    id: "test-5",
    name: "Sheikh Khalid Al-Thani",
    title: "Private Investor",
    company: "",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    content: "Hassan Al-Mansouri's understanding of Dubai's Golden Visa program and off-plan market saved us months of research. He secured a Marina Heights residence with guaranteed rental yield and capital appreciation. Professional, efficient, results-driven.",
    rating: 5,
    propertyType: "Sky Residence",
    location: "Dubai, UAE",
  },
  {
    id: "test-6",
    name: "Elizabeth Thornton",
    title: "Art Collector & Philanthropist",
    company: "",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    content: "The team at Aureus Estate treats every client like their only client. From our first conversation to closing on our Upper East Side residence, the attention to detail, responsiveness, and genuine care were exceptional. They understand that a home is more than an asset.",
    rating: 5,
    propertyType: "Pre-war Cooperative",
    location: "New York, NY",
  },
];

export const stats = [
  { value: "$12.4B", label: "Total Sales Volume", suffix: "+" },
  { value: "2,847", label: "Properties Sold", suffix: "+" },
  { value: "98%", label: "Client Satisfaction", suffix: "%" },
  { value: "156", label: "Countries Served", suffix: "" },
  { value: "42", label: "Years of Excellence", suffix: "" },
  { value: "247", label: "Elite Agents Worldwide", suffix: "" },
];