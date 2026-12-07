"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const overlayVariants = {
  initial: {
    scaleY: 0,
    originY: 0,
  },
  enter: {
    scaleY: 1,
    originY: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: {
    scaleY: 0,
    originY: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function PageTransitionOverlay() {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={overlayVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="fixed inset-0 bg-brand-dark z-[9999] pointer-events-none"
        style={{ transformOrigin: "top" }}
        aria-hidden="true"
      />
    </AnimatePresence>
  );
}

export function MorphingOverlay({ isVisible, onComplete }: { isVisible: boolean; onComplete?: () => void }) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setCompleted(false);
      const timer = setTimeout(() => {
        setCompleted(true);
        onComplete?.();
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  if (!isVisible && !completed) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-brand-dark z-[9999] pointer-events-none"
      initial={{ scaleY: 0, originY: 0 }}
      animate={{ scaleY: isVisible ? 1 : 0, originY: isVisible ? 0 : 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
      style={{ transformOrigin: isVisible ? "top" : "bottom" }}
      aria-hidden="true"
    />
  );
}