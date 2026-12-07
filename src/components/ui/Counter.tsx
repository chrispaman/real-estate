"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn, formatNumber } from "@/lib/utils";
import { ReactNode } from "react";

interface CounterProps {
  value: number | string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  delay?: number;
  className?: string;
  label?: string;
  decimals?: number;
}

export function Counter({
  value,
  suffix = "",
  prefix = "",
  duration = 2.5,
  delay = 0,
  className = "",
  label,
  decimals = 0,
}: CounterProps) {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  const numericValue = typeof value === "string" ? parseFloat(value.replace(/[^0-9.]/g, "")) : value;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          setIsInView(true);
        }
      },
      { threshold: 0.3, rootMargin: "0px 0px -100px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const startTime = performance.now();
    const endValue = numericValue;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime - delay * 1000;
      if (elapsed < 0) {
        requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min(elapsed / (duration * 1000), 1);
      // Easing function: ease-out-expo
      const easedProgress = 1 - Math.pow(2, -10 * progress);
      const currentValue = Math.floor(easedProgress * endValue);
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, numericValue, duration, delay]);

  const formattedValue = formatNumber(count).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return (
    <motion.div
      ref={ref}
      className={cn("flex flex-col", className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-baseline gap-1">
        {prefix && <span className="text-display-md font-bold text-foreground">{prefix}</span>}
        <span className="text-display-md font-bold text-foreground tabular-nums" aria-live="polite">
          {formattedValue}
        </span>
        {suffix && <span className="text-display-md font-bold text-brand-orange">{suffix}</span>}
      </div>
      {label && (
        <motion.p
          className="text-body text-muted-foreground mt-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
        >
          {label}
        </motion.p>
      )}
    </motion.div>
  );
}

interface StatCardProps {
  value: number | string;
  label: string;
  suffix?: string;
  prefix?: string;
  icon?: ReactNode;
  className?: string;
  delay?: number;
}

export function StatCard({ value, label, suffix = "", prefix = "", icon, className = "", delay = 0 }: StatCardProps) {
  return (
    <motion.div
      className={cn("glass-strong rounded-2xl p-6 md:p-8 text-center", className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {icon && (
        <motion.div
          className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-brand-orange/10 text-brand-orange mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: delay + 0.2 }}
          aria-hidden="true"
        >
          {icon}
        </motion.div>
      )}
      <Counter value={value} suffix={suffix} prefix={prefix} label={label} delay={delay} duration={2} />
    </motion.div>
  );
}