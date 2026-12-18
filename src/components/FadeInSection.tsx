"use client";

import { useEffect, useState, useRef } from "react";

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

/**
 * Lightweight fade-in wrapper honoring prefers-reduced-motion
 * Triggers a subtle 200ms transition when scrolled into view.
 */
export function FadeInSection({ children, className = "", id }: FadeInSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(currentElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      id={id}
      ref={elementRef}
      className={`transition-all duration-200 ease-out ${
        isVisible ? "" : "fade-pending"
      } ${className}`}
    >
      {children}
    </div>
  );
}
