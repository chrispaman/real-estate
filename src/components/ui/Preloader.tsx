"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PreloaderProps {
  className?: string;
  onComplete?: () => void;
}

export function Preloader({ className = "", onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [shouldHide, setShouldHide] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Complete the animation
          setTimeout(() => {
            setIsComplete(true);
            onComplete?.();
            setTimeout(() => setShouldHide(true), 800);
          }, 300);
          return 100;
        }
        // Simulate realistic loading pattern
        const increment = Math.random() * 15 + 5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    // Force complete after max time
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => {
        setIsComplete(true);
        onComplete?.();
        setTimeout(() => setShouldHide(true), 800);
      }, 300);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  if (shouldHide) return null;

  return (
    <motion.div
      className={cn(
        "fixed inset-0 z-[10000] flex items-center justify-center bg-brand-dark",
        "transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        isComplete && "opacity-0 pointer-events-none",
        className
      )}
      initial={{ opacity: 1 }}
      animate={{ opacity: isComplete ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      role="status"
      aria-label="Loading"
      aria-busy={!isComplete}
    >
      <div className="flex flex-col items-center gap-8 text-brand-white">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <span className="relative z-10 text-display-sm font-bold tracking-tight">
            Aureus
          </span>
          <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-brand-orange to-brand-orange-light" aria-hidden="true" />
          <span className="text-body-sm text-brand-white/50 font-normal ml-2">Estate</span>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md"
        >
          <div className="h-1 bg-brand-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-orange to-brand-orange-light rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Loading progress"
            />
          </div>
          <div className="flex justify-between mt-3 text-body-sm font-medium">
            <span>Loading experience</span>
            <span className="text-brand-orange tabular-nums">{Math.round(progress)}%</span>
          </div>
        </motion.div>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-24 h-24"
          aria-hidden="true"
        >
          <div className="absolute inset-0 border-2 border-brand-white/10 rounded-full" />
          <motion.div
            className="absolute inset-0 border-2 border-brand-orange rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-brand-orange rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}