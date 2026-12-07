import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Providers } from "@/components/providers";
import { PageTransition } from "@/components/animations";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Aureus Estate | Luxury Real Estate Redefined",
    template: "%s | Aureus Estate",
  },
  description: "Discover exceptional properties curated for discerning buyers. Luxury homes, penthouses, and estates in the world's most prestigious locations.",
  keywords: ["luxury real estate", "mansions", "penthouse", "estate", "property", "homes for sale", "high-end real estate"],
  authors: [{ name: "Aureus Estate" }],
  creator: "Aureus Estate",
  publisher: "Aureus Estate",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://aureusestate.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aureusestate.com",
    siteName: "Aureus Estate",
    title: "Aureus Estate | Luxury Real Estate Redefined",
    description: "Discover exceptional properties curated for discerning buyers.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aureus Estate - Luxury Real Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aureus Estate | Luxury Real Estate Redefined",
    description: "Discover exceptional properties curated for discerning buyers.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1628" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          <Suspense fallback={<div className="min-h-screen" />}>
            <PageTransition>{children}</PageTransition>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}