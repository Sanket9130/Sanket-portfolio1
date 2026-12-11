"use client";

import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";

/**
 * Centralized, scroll-driven editorial reveals (one-shot, no idle loops).
 * Automatically bypassed when prefers-reduced-motion is enabled.
 */
export function ScrollChoreography() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(
        "main > section:not(#intro)"
      );

      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.92, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sec,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced]);

  return null;
}
