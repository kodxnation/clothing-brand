"use client";

import { useEffect, useRef, useState } from "react";

type AnimationVariant = "fade-up" | "fade-in" | "scale";

interface AnimateInProps {
  children: React.ReactNode;
  className?: string;
  variant?: AnimationVariant;
  delay?: number;
  threshold?: number;
}

const variantClass: Record<AnimationVariant, string> = {
  "fade-up": "reveal",
  "fade-in": "reveal",
  scale: "reveal-scale",
};

/**
 * Reveals children with a scroll-triggered animation.
 * @param props - Animation configuration and children
 * @returns Animated wrapper element
 */
export default function AnimateIn({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  threshold = 0.12,
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`${variantClass[variant]} ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
