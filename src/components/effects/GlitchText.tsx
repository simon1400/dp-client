"use client";

import { useState } from "react";

interface GlitchTextProps {
  children: string;
  className?: string;
}

export default function GlitchText({ children, className = "" }: GlitchTextProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {isHovered && (
        <>
          <span
            className="absolute inset-0 text-tertiary"
            style={{ animation: "glitch-1 0.3s linear infinite" }}
            aria-hidden="true"
          >
            {children}
          </span>
          <span
            className="absolute inset-0 text-secondary"
            style={{ animation: "glitch-2 0.3s linear infinite" }}
            aria-hidden="true"
          >
            {children}
          </span>
        </>
      )}
    </span>
  );
}
