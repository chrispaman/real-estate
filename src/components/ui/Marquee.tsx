"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  repeat?: number;
}

export function Marquee({
  children,
  className = "",
  speed = 50,
  direction = "left",
  pauseOnHover = true,
  repeat = 10,
}: MarqueeProps) {
  const { scrollYProgress } = useScroll();

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "left"
      ? [0, `-${speed * repeat}%`]
      : [`${speed * repeat}%`, 0]
  );

  // Create duplicated content for seamless loop
  const content = Array.from({ length: repeat }, (_, i) => (
    <span key={i} className="flex items-center gap-8 whitespace-nowrap" aria-hidden="true">
      {children}
    </span>
  ));

  return (
    <div
      className={cn(
        "overflow-hidden w-full",
        "bg-brand-dark py-6",
        className
      )}
      aria-hidden="true"
      role="presentation"
    >
      <motion.div
        style={{ x }}
        className="flex items-center whitespace-nowrap will-change-transform"
        animate={{ x: direction === "left" ? `-${100 / repeat}%` : `${100 / repeat}%` }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {content}
      </motion.div>
    </div>
  );
}

interface MarqueeItemProps {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function MarqueeItem({ children, icon, className = "" }: MarqueeItemProps) {
  return (
    <span className={cn("flex items-center gap-3 text-body-lg font-medium text-brand-white/80", className)}>
      {icon && <span className="text-brand-orange flex-shrink-0" aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
}