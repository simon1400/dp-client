import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-glass-border bg-glass p-6 backdrop-blur-sm",
        hover &&
          "transition-all duration-300 hover:border-primary/20 hover:bg-surface-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
