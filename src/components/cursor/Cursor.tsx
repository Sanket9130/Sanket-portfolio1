"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useIsTouch, useReducedMotion } from "@/lib/hooks";
import type { CursorVariant } from "./cursor-context";

export function Cursor() {
  const isTouch = useIsTouch();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");
  const [onBone, setOnBone] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const coordsRaf = useRef<number | null>(null);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const ringX = useSpring(mx, { stiffness: 320, damping: 32, mass: 0.5 });
  const ringY = useSpring(my, { stiffness: 320, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (isTouch || reduced) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const surface = target.closest<HTMLElement>("[data-surface]");
      setOnBone(surface?.dataset.surface === "bone");

      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        const nextVariant =
          (cursorEl.dataset.cursor as CursorVariant) || "default";
        const nextLabel = cursorEl.dataset.cursorLabel || "";
        setVariant(nextVariant);
        setLabel(nextLabel);

        if (nextVariant === "portrait" && !coordsRaf.current) {
          const cx = Math.round(e.clientX);
          const cy = Math.round(e.clientY);
          coordsRaf.current = requestAnimationFrame(() => {
            setCoords({ x: cx, y: cy });
            coordsRaf.current = null;
          });
        }
        return;
      }

      const interactive = target.closest("a, button, [role='button']");
      if (interactive) {
        setVariant("link");
        setLabel("OPEN ↗");
        return;
      }

      setVariant("default");
      setLabel("");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (coordsRaf.current) cancelAnimationFrame(coordsRaf.current);
    };
  }, [isTouch, reduced, mx, my, visible]);

  if (isTouch || reduced) return null;

  const isCase = variant === "case";
  const isPortrait = variant === "portrait";
  const isLink = variant === "link" || variant === "drag";

  const ringSize = isCase ? 96 : isPortrait ? 52 : isLink ? 46 : 28;
  const ringBorder = onBone ? "border-ink/80" : "border-bone/75";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 180ms ease" }}
    >
      {/* Spring outer ring / disc */}
      <motion.div
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          isCase
            ? "border-signal bg-signal text-bone"
            : isPortrait
              ? "rounded-none border-signal-hi/80 bg-transparent"
              : `${ringBorder} bg-transparent`
        }`}
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        {isCase && (
          <span className="type-mono text-[10px] font-medium tracking-[0.16em] text-bone">
            {label || "VIEW CASE"}
          </span>
        )}
        {isPortrait && (
          <>
            <span className="absolute h-px w-3 bg-signal-hi" />
            <span className="absolute h-3 w-px bg-signal-hi" />
            <span className="type-mono absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] text-signal-hi">
              X:{String(coords.x).padStart(4, "0")} Y:
              {String(coords.y).padStart(4, "0")}
            </span>
          </>
        )}
      </motion.div>

      {/* Center signal dot */}
      {!isCase && !isPortrait && (
        <motion.div
          className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-signal"
          style={{
            x: mx,
            y: my,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      )}

      {/* Mono pill label for links / drag */}
      {isLink && label && (
        <motion.div
          className={`fixed top-0 left-0 whitespace-nowrap px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase ${
            onBone
              ? "bg-ink text-bone"
              : "bg-signal text-bone"
          }`}
          style={{
            x: ringX,
            y: ringY,
            translateX: "18px",
            translateY: "-26px",
          }}
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}
