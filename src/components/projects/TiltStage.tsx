"use client";

import { useRef, useState, type ReactNode } from "react";
import { useIsTouch, useReducedMotion } from "@/lib/hooks";

interface TiltStageProps {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
}

/**
 * Subtle, performance-friendly mouse-based 3D perspective tilt with
 * automatic disable on touch devices and prefers-reduced-motion.
 */
export function TiltStage({
  children,
  maxTilt = 5,
  className = "",
}: TiltStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();
  const reduced = useReducedMotion();
  const [transform, setTransform] = useState(
    "perspective(1200px) rotateX(0deg) rotateY(0deg)"
  );

  const disabled = isTouch || reduced;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * maxTilt * 2).toFixed(2);
    const ry = (px * maxTilt * 2).toFixed(2);
    setTransform(`perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`);
  };

  const onLeave = () => {
    if (disabled) return;
    setTransform("perspective(1200px) rotateX(0deg) rotateY(0deg)");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={disabled ? undefined : { transform }}
      className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
