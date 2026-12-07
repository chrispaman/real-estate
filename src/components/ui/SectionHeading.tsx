"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center" | "right";
  subtitleIcon?: ReactNode;
  animated?: boolean;
}

export function SectionHeading({
  subtitle,
  title,
  description,
  className = "",
  align = "center",
  subtitleIcon,
  animated = true,
}: SectionHeadingProps) {
  const alignClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <motion.div
      className={cn(
        "flex flex-col gap-4 max-w-4xl mx-auto",
        alignClasses[align],
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {subtitle && (
        <motion.div
          className="flex items-center gap-2 text-caption font-semibold uppercase tracking-wider text-brand-orange"
          initial={{ opacity: 0, x: align === "left" ? -20 : align === "right" ? 20 : 0 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subtitleIcon && <span aria-hidden="true">{subtitleIcon}</span>}
          <span>{subtitle}</span>
          <span className="w-12 h-px bg-gradient-to-r from-brand-orange to-brand-orange-light" aria-hidden="true" />
        </motion.div>
      )}
      <motion.h2
        className={cn("text-display-sm md:text-display-md lg:text-display-lg font-bold tracking-tight text-foreground", align !== "center" && "max-w-3xl")}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: subtitle ? 0.2 : 0.1 }}
      >
        {title.split(" ").map((word, i) => (
          <span key={i} className="relative inline-block">
            {word}
            {i < title.split(" ").length - 1 && " "}
          </span>
        ))}
        <span className="relative inline-block">
          <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-brand-orange to-brand-orange-light" aria-hidden="true" />
        </span>
      </motion.h2>
      {description && (
        <motion.p
          className={cn("text-body-lg text-muted-foreground leading-relaxed max-w-2xl", align !== "center" && "mx-0")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: subtitle ? 0.3 : 0.2 }}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}