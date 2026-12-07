"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ReactNode } from "react";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    lenisRef.current = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    // Make lenis globally accessible for scrollTo
    (window as any).lenis = lenisRef.current;

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      delete (window as any).lenis;
    };
  }, []);

  return <>{children}</>;
}