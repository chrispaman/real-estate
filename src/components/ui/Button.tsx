"use client";

import { forwardRef, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BaseButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>;

interface ButtonProps extends Omit<BaseButtonProps, "asChild"> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg" | "xl";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  magnetic?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      magnetic = false,
      asChild = false,
      className,
      disabled,
      href,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-semibold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary:
        "bg-brand-dark text-brand-white hover:bg-brand-dark-light hover:shadow-glare-lg overflow-hidden",
      secondary:
        "bg-transparent border border-brand-border text-foreground hover:bg-brand-dark hover:text-brand-white hover:border-transparent dark:hover:bg-brand-white dark:hover:text-brand-dark",
      ghost:
        "bg-transparent text-foreground hover:bg-brand-border dark:hover:bg-brand-border-dark",
      outline:
        "bg-transparent border border-brand-border text-foreground hover:border-brand-orange hover:text-brand-orange",
    };

    const sizes = {
      sm: "px-4 py-2 text-caption",
      md: "px-6 py-3 text-body-sm",
      lg: "px-8 py-4 text-body-sm",
      xl: "px-10 py-5 text-body",
    };

    const widthStyles = fullWidth ? "w-full" : "";

    const magneticStyles = magnetic
      ? "magnetic will-change-transform"
      : "";

    const Component = asChild && href ? "a" : asChild ? "span" : href ? "a" : "button";

    const componentProps = Component === "a"
      ? { href, ...props }
      : Component === "button"
        ? { disabled: disabled || isLoading, ...props }
        : props;

    return (
      <Component
        ref={ref as any}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          widthStyles,
          magneticStyles,
          className
        )}
        {...componentProps}
      >
        {isLoading && Component === "button" ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="mr-2" aria-hidden="true">{leftIcon}</span>}
            <span>{children}</span>
            {rightIcon && <span className="ml-2" aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </Component>
    );
  }
);

Button.displayName = "Button";