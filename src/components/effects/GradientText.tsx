"use client";

import { type ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
}

export default function GradientText({
  children,
  className = "",
  animate = true,
}: GradientTextProps) {
  return (
    <span
      className={`bg-linear-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent ${
        animate ? "animate-gradient" : ""
      } ${className}`}
    >
      {children}
    </span>
  );
}
