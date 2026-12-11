"use client";

import { useSyncExternalStore } from "react";

function subscribeMediaQuery(query: string) {
  return (callback: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
  };
}

function getMediaSnapshot(query: string, invert = false) {
  return () => {
    const matches = window.matchMedia(query).matches;
    return invert ? !matches : matches;
  };
}

const subReduced = subscribeMediaQuery("(prefers-reduced-motion: reduce)");
const getReduced = getMediaSnapshot("(prefers-reduced-motion: reduce)");

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subReduced, getReduced, () => false);
}

const subFinePointer = subscribeMediaQuery(
  "(hover: hover) and (pointer: fine)"
);
const getIsTouch = getMediaSnapshot("(hover: hover) and (pointer: fine)", true);

export function useIsTouch(): boolean {
  return useSyncExternalStore(subFinePointer, getIsTouch, () => true);
}

let cachedWebGL: boolean | null = null;
function detectWebGL(): boolean {
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (nav.connection?.saveData) {
      cachedWebGL = false;
      return false;
    }
    const cores = navigator.hardwareConcurrency ?? 4;
    if (cores <= 4 && window.innerWidth < 768) {
      cachedWebGL = false;
      return false;
    }
    const canvas = document.createElement("canvas");
    cachedWebGL = Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
    return cachedWebGL;
  } catch {
    cachedWebGL = false;
    return false;
  }
}

const noopSub = () => () => {};

export function useCanUseWebGL(): boolean {
  const reduced = useReducedMotion();
  const supported = useSyncExternalStore(noopSub, detectWebGL, () => false);
  return !reduced && supported;
}
