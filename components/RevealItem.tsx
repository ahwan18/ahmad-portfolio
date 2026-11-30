"use client";

import { useEffect, useRef } from "react";

interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Progressive-enhancement scroll reveal wrapper.
 * Renders visibly by default and applies compositor-only opacity/transform reveal
 * below the fold when `@media (prefers-reduced-motion: no-preference)`.
 */
export function RevealItem({
  children,
  className = "",
  delayMs = 0,
}: RevealItemProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      el.dataset.reveal = "visible";
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.92) {
      el.dataset.reveal = "visible";
      return;
    }

    el.dataset.reveal = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = "visible";
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => {
      el.dataset.reveal = "visible";
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal="visible"
      style={delayMs ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties) : undefined}
      className={`reveal-card ${className}`}
    >
      {children}
    </div>
  );
}
