"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealTag = "div" | "section" | "article" | "li";
type RevealVariant = "fade-rise" | "clip";

export type RevealProps = {
  as?: RevealTag;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Progressive scroll reveal (12px fade-rise or image clip-path wipe).
 * Content renders visible without JS, avoids animating above-the-fold elements,
 * and disables all motion when reduced motion is preferred.
 */
export function Reveal({
  as: Tag = "div",
  variant = "fade-rise",
  delayMs = 0,
  className = "",
  children,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      return;
    }

    el.dataset.reveal = "hidden";
    const clampedDelay = Math.min(Math.max(delayMs, 0), 180);
    if (clampedDelay > 0) {
      el.style.transitionDelay = `${clampedDelay}ms`;
    }

    const show = () => {
      el.dataset.reveal = "visible";
      observer.disconnect();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            show();
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px 48px 0px",
      }
    );

    observer.observe(el);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        el.style.transitionDelay = "";
        show();
      }
    };

    const handleHashChange = () => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        show();
      }
    };

    motionQuery.addEventListener("change", handleMotionChange);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [delayMs]);

  const baseClass = variant === "clip" ? "clip-reveal" : "reveal-block";

  return (
    <Tag
      ref={ref as never}
      className={`${baseClass} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
