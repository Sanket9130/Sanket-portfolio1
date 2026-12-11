"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/content/profile";

export function RedRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(pct);
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Desktop: fixed 1px vertical signal red rail along left margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 bottom-0 left-[var(--rail-offset)] z-40 hidden w-px bg-signal/25 lg:block"
      >
        <div
          className="w-full origin-top bg-signal transition-transform duration-100 ease-out"
          style={{
            height: "100%",
            transform: `scaleY(${progress})`,
          }}
        />
        {/* Section tick marks */}
        <div className="absolute inset-y-24 left-0 flex flex-col justify-between">
          {SECTIONS.map((s) => (
            <span
              key={s.id}
              className="block h-px w-2 bg-signal/45"
            />
          ))}
        </div>
      </div>

      {/* Mobile & Tablet: 2px top scroll-progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-line/40 lg:hidden"
      >
        <div
          className="h-full origin-left bg-signal transition-transform duration-100 ease-out"
          style={{
            width: "100%",
            transform: `scaleX(${progress})`,
          }}
        />
      </div>
    </>
  );
}
