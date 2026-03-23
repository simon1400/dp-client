"use client";

import { useState, useEffect, useCallback, useRef, type ReactNode, type ReactElement } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FullpageControllerProps {
  children: ReactElement[];
  onSectionChange?: (index: number) => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? "35%" : "-35%",
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? "-25%" : "25%",
    opacity: 0,
    scale: 0.98,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function FullpageController({ children, onSectionChange }: FullpageControllerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const isAnimating = useRef(false);
  const cooldownRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const totalSections = children.length;

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating.current) return;
      if (index < 0 || index >= totalSections) return;
      if (index === currentIndex) return;

      isAnimating.current = true;
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
      onSectionChange?.(index);

      // Block input during transition
      if (cooldownRef.current) clearTimeout(cooldownRef.current);
      cooldownRef.current = setTimeout(() => {
        isAnimating.current = false;
      }, 550);
    },
    [currentIndex, totalSections, onSectionChange]
  );

  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  // Check mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Wheel handler
  useEffect(() => {
    if (isMobile) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isAnimating.current) return;

      // Threshold to avoid trackpad micro-scrolls
      if (Math.abs(e.deltaY) < 30) return;

      if (e.deltaY > 0) goNext();
      else goPrev();
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [isMobile, goNext, goPrev]);

  // Keyboard handler
  useEffect(() => {
    if (isMobile) return;

    const handleKey = (e: KeyboardEvent) => {
      if (isAnimating.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(totalSections - 1);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMobile, goNext, goPrev, goTo, totalSections]);

  // Touch swipe handler
  useEffect(() => {
    if (isMobile) return;

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 50) return;
      if (deltaY > 0) goNext();
      else goPrev();
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isMobile, goNext, goPrev]);

  // Expose goTo for external use (NavDots, Navbar)
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__fullpageGoTo = goTo;
    (window as unknown as Record<string, unknown>).__fullpageCurrentIndex = currentIndex;
    return () => {
      delete (window as unknown as Record<string, unknown>).__fullpageGoTo;
      delete (window as unknown as Record<string, unknown>).__fullpageCurrentIndex;
    };
  }, [goTo, currentIndex]);

  // Mobile: render all sections normally
  if (isMobile) {
    return <div>{children}</div>;
  }

  // Desktop: animated slideshow
  return (
    <div className="fullpage-container">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          {children[currentIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
