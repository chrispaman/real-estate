# Aureus Estate - Luxury Real Estate Website

A modern, Awwwards-style luxury real estate website built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis for smooth scrolling.

## ✨ Features

- **Smooth Inertial Scrolling** - Lenis-powered buttery smooth scroll with reduced motion support
- **Custom Cursor** - Interactive cursor that grows on hover targets
- **Page Load Preloader** - Animated counter (0-100%) with reveal transition
- **Hero Section** - Massive headline with text-reveal animation, full-bleed background with parallax
- **Scroll-Triggered Animations** - Fade/slide-up with stagger on every section
- **Horizontal Scroll Showcase** - Featured properties carousel with navigation
- **Property Cards** - Image zoom on hover, hover-reveal details, animated arrow buttons
- **Marquee Strip** - Infinite scrolling text with pause on hover
- **Animated Number Counters** - Properties sold, clients, years of experience
- **Smooth Page Transitions** - Framer Motion powered transitions between routes
- **Magnetic Buttons** - Interactive hover effects
- **Fully Responsive** - Mobile-first with animated full-screen menu overlay
- **Accessible** - Semantic HTML, alt text, focus states, prefers-reduced-motion support

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 with custom design system
- **Animations**: Framer Motion + Lenis (smooth scroll)
- **Icons**: Lucide React
- **Fonts**: Poppins via next/font/google
- **Images**: Next.js Image optimization with Unsplash

## 📁 Project Structure

```
real-estate/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact page with animated form
│   │   ├── properties/    # Properties listing & detail pages
│   │   │   ├── [slug]/    # Dynamic property detail route
│   │   ├── sections/      # Home page sections
│   │   ├── globals.css    # Global styles & CSS variables
│   │   ├── layout.tsx     # Root layout with providers
│   │   └── page.tsx       # Home page
│   ├── components/
│   │   ├── animations/    # Animation components
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── PageTransition.tsx
│   │   │   └── ScrollReveal.tsx
│   │   ├── layout/        # Layout components
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── property/      # Property-specific components
│   │   │   ├── PropertyCard.tsx
│   │   │   ├── PropertyCarousel.tsx
│   │   │   ├── PropertyFilters.tsx
│   │   │   └── PropertyGallery.tsx
│   │   ├── providers/     # Context providers
│   │   │   └── SmoothScrollProvider.tsx
│   │   ├── ui/            # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Preloader.tsx
│   │   │   ├── Marquee.tsx
│   │   │   ├── Counter.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   └── TestimonialsSlider.tsx
│   │   └── index.ts       # Barrel exports
│   ├── data/              # Mock data
│   │   ├── properties.ts  # 9+ luxury properties
│   │   ├── agents.ts      # 6 agent profiles
│   │   └── testimonials.ts # 6 testimonials + stats
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   │   └── utils.ts       # cn(), formatPrice, formatNumber, etc.
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind design system
├── tsconfig.json          # TypeScript configuration
└── package.json
```

## 🎨 Design System

### Colors (CSS Variables + Tailwind)

```css
--color-brand-navy: #0A1628;        /* Primary dark */
--color-brand-brown: #8B6F47;       /* Accent */
--color-brand-brown-light: #A68A65; /* Accent light */
--color-brand-white: #FFFFFF;       /* Pure white */
--color-brand-off-white: #F7F7F7;   /* Off white */
--color-brand-cream: #FAF6F0;       /* Cream background */
```

### Typography

- **Headings**: Poppins Bold (700) with clamp-based responsive sizes
  - Display: 6-10vw on hero
  - Responsive scaling via `clamp()`
- **Body**: Poppins Regular/Medium (400/500)
- **Letter-spacing**: Tight on headings, generous whitespace

### Spacing Scale

Custom spacing tokens: `18` (4.5rem), `22` (5.5rem), `26` (6.5rem), `30` (7.5rem)

### Shadows & Effects

- Glare effects for buttons
- Elevation system (1-3)
- Glass morphism variants
- Custom animations (reveal-text, shimmer, float, pulse-glow, morph)

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
cd real-estate

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the site.

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

## 📝 Customization

### Editing Properties

Properties are defined in `src/data/properties.ts`. Each property includes:

```typescript
{
  id: "prop-1",
  title: "Property Name",
  slug: "property-name",           // URL-friendly
  price: 48500000,
  type: "sale" | "rent",
  propertyType: "house" | "apartment" | "villa" | "penthouse" | "estate" | "townhouse",
  status: "featured" | "new" | "sold" | "pending",
  location: { address, city, state, zipCode, country, coordinates, neighborhood },
  specs: { bedrooms, bathrooms, area, lotSize?, yearBuilt, parking, floors? },
  features: ["Feature 1", "Feature 2", ...],
  images: ["unsplash-url-1", "unsplash-url-2", ...],
  description: "Property description...",
  highlights: ["Highlight 1", "Highlight 2", ...],
  agent: { id, name, title, image, phone, email },
  virtualTourUrl?: "url",
  videoUrl?: "url",
  createdAt: "2024-01-15",
  updatedAt: "2024-11-20"
}
```

To add a new property:
1. Add entry to `properties` array in `src/data/properties.ts`
2. Use high-quality Unsplash images (1920w recommended)
3. Run `npm run dev` to see changes

### Editing Colors

Colors are defined in two places:

1. **Tailwind Config** (`tailwind.config.ts`) - For utility classes:
   ```typescript
   colors: {
     brand: {
       navy: { DEFAULT: "#0A1628", light: "#112240", ... },
       brown: { DEFAULT: "#8B6F47", light: "#A68A65", ... },
     }
   }
   ```

2. **CSS Variables** (`src/app/globals.css`) - For dynamic theming:
   ```css
   :root {
     --color-brand-navy: #0A1628;
     --color-brand-brown: #8B6F47;
     /* ... */
   }
   ```

### Adding New Sections

1. Create component in `src/app/sections/`
2. Import and add to `src/app/page.tsx`
3. Follow existing patterns for animations (use `ScrollReveal`, `StaggerContainer`)

### Modifying Components

Key reusable components in `src/components/ui/`:
- **Button** - Primary, secondary, ghost, outline variants with `asChild` support
- **Card** - Default, elevated, outlined, glass variants
- **Input/Textarea/Select** - Form components with validation
- **Badge** - Multiple variants and sizes
- **Preloader** - Page load animation
- **Marquee** - Infinite scrolling text
- **Counter/StatCard** - Animated numbers
- **SectionHeading** - Consistent section headers
- **TestimonialsSlider** - Auto-playing carousel

## 🔧 Configuration

### Next.js Config (`next.config.ts`)

```typescript
images: {
  remotePatterns: [
    { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }
  ]
}
```

### TypeScript Config (`tsconfig.json`)

- Strict mode enabled
- Path aliases: `@/*` → `./src/*`
- ESNext modules with bundler resolution

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Focus visible states
- `prefers-reduced-motion` support
- Alt text for all images
- Keyboard navigation
- Color contrast compliance

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
- Custom cursor hidden on mobile/tablet

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Import in Vercel dashboard
# Automatic deployments on push
```

### Other Platforms

```bash
npm run build
npm run start
```

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lenis](https://lenis.studiofreight.com/) - Smooth scroll
- [Lucide React](https://lucide.dev/) - Beautiful icons
- [Unsplash](https://unsplash.com/) - Photography
- [Poppins Font](https://fonts.google.com/specimen/Poppins) - Typography

---

Built with ❤️ for the luxury real estate experience.