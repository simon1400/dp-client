"use client";

import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  ...props
}: ButtonProps) {
  const baseStyles =
    "relative inline-flex items-center justify-center font-display font-semibold tracking-tight transition-all duration-300 rounded-lg focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-[0.98]",
    secondary:
      "border border-glass-border bg-glass text-text-primary hover:bg-white/[0.06] hover:border-primary/30 active:scale-[0.98]",
    ghost:
      "text-text-secondary hover:text-text-primary hover:bg-white/[0.04]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
