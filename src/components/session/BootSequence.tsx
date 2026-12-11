"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/hooks";

const STORAGE_KEY = "sanket-boot-seen";

export function BootSequence() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      return;
    }

    const startId = requestAnimationFrame(() => setActive(true));
    const startTime = performance.now();
    const duration = 1350;
    let frameId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - startTime) / duration) * 100));
      setCount(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setActive(false), 260);
      }
    };

    frameId = requestAnimationFrame(tick);

    const dismiss = () => setActive(false);
    window.addEventListener("keydown", dismiss, { once: true });

    return () => {
      cancelAnimationFrame(startId);
      cancelAnimationFrame(frameId);
      window.removeEventListener("keydown", dismiss);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="presentation"
          aria-hidden="true"
          onClick={() => setActive(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[95] flex cursor-pointer flex-col items-center justify-center bg-ink text-bone"
        >
          {/* Circular tick dial (reference intro signature) */}
          <div className="relative flex h-24 w-24 items-center justify-center">
            <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#2B2B2B"
                strokeWidth="1.5"
                strokeDasharray="3 5"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#E5251A"
                strokeWidth="2"
                strokeDasharray={213.6}
                strokeDashoffset={213.6 * (1 - count / 100)}
              />
            </svg>
            <span className="type-mono absolute text-xs font-medium tabular-nums text-bone">
              {String(count).padStart(3, "0")}
            </span>
          </div>

          <p className="type-mono mt-6 text-[10px] text-ash">
            INITIALIZING SESSION // SANKET.SHELKE
          </p>
          <p className="type-mono mt-2 text-[9px] text-ash/60">
            CLICK OR PRESS ANY KEY TO SKIP
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
