"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Search } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/agents", label: "Agents" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-brand-border shadow-elevation-1"
          : "bg-transparent"
      )}
    >
      <nav className="container-custom section-padding" aria-label="Main navigation">
        <div className="flex items-center justify-between h-20 md:h-24">
          <Link
            href="/"
            className="flex items-center gap-2 text-heading-lg font-bold text-foreground z-10"
            aria-label="Aureus Estate Home"
          >
            <span className="relative">
              <span className="relative z-10">Aureus</span>
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-brand-orange to-brand-orange-light" aria-hidden="true" />
            </span>
            <span className="text-body-sm text-muted-foreground font-normal hidden sm:block">Estate</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-body-sm font-medium transition-colors duration-300",
                  "hover:text-brand-orange",
                  "after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-brand-orange after:transition-all after:duration-300",
                  "hover:after:w-full"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search"
              className="hidden md:flex"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="hidden md:flex"
            >
              <Sun className="w-5 h-5 dark:hidden" aria-hidden="true" />
              <Moon className="w-5 h-5 hidden dark:block" aria-hidden="true" />
            </Button>

            <Button variant="primary" size="sm" className="hidden md:flex" asChild>
              <Link href="/contact">Get Started</Link>
            </Button>

            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 bg-background border-t border-brand-border px-6 md:px-12 py-6 md:static md:relative md:border-0 md:bg-transparent md:py-0 hidden md:block"
            >
              <div className="relative max-w-md mx-auto md:mx-0 md:max-w-xs">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search properties, locations..."
                  className="input-field pl-12"
                  aria-label="Search properties"
                  autoFocus
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-dark/98 backdrop-blur-xl z-40 md:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex items-center justify-between p-6 border-b border-brand-border">
              <Link
                href="/"
                className="flex items-center gap-2 text-heading-lg font-bold text-brand-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="relative">
                  <span className="relative z-10">Aureus</span>
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-brand-orange to-brand-orange-light" aria-hidden="true" />
                </span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-brand-white/70 hover:text-brand-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 py-8 px-6" aria-label="Mobile navigation">
              <ul className="space-y-6">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-heading-md font-medium text-brand-white/90 hover:text-brand-orange transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="p-6 border-t border-brand-border space-y-4">
              <Button variant="primary" size="lg" className="w-full" asChild>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  Get Started
                </Link>
              </Button>
              <Button variant="secondary" size="lg" className="w-full" asChild>
                <Link href="/properties" onClick={() => setIsMobileMenuOpen(false)}>
                  Browse Properties
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}