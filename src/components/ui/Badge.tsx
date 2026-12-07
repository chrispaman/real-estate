"use client";

import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "outline" | "premium";
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, variant = "default", size = "md", dot = false, className, ...props }, ref) => {
    const variants = {
      default: "bg-brand-dark text-brand-white",
      success: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      warning: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
      danger: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      outline: "bg-transparent border border-brand-border text-foreground",
      premium: "bg-gradient-to-r from-brand-orange to-brand-orange-light text-brand-white shadow-glare",
    };

    const sizes = {
      sm: "px-2.5 py-0.5 text-caption",
      md: "px-3 py-1 text-caption",
      lg: "px-4 py-1.5 text-body-sm",
    };

    const dotColors = {
      default: "bg-brand-dark",
      success: "bg-green-500",
      warning: "bg-amber-500",
      danger: "bg-red-500",
      outline: "bg-muted-foreground",
      premium: "bg-brand-white",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 font-medium rounded-full",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {dot && <span className={cn("w-1.5 h-1.5 rounded-full", dotColors[variant])} aria-hidden="true" />}
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";