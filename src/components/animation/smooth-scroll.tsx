"use client";

import { useEffect, useRef } from "react";
import Lenis, { type LenisOptions } from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/animation/gsap";
import { REDUCED_MOTION_QUERY } from "@/lib/animation/config";

let activeLenis: Lenis | null = null;

/** Access the running Lenis instance (null when smooth scroll is off). */
export function getLenis() {
  return activeLenis;
}

export interface SmoothScrollProps {
  /** Off by default; turn on once compatibility is verified. */
  enabled?: boolean;
  options?: LenisOptions;
}

/**
 * Lenis smooth scroll synchronised with GSAP ScrollTrigger.
 * - Native touch scrolling is preserved (syncTouch: false).
 * - Anchor links are handled by Lenis with the same offset as scroll-padding.
 * - Disabled entirely for prefers-reduced-motion.
 * Mount once in the root layout: <SmoothScroll enabled />
 */
export function SmoothScroll({ enabled = false, options }: SmoothScrollProps) {
  const optionsRef = useRef(options);

  useEffect(() => {
    if (!enabled || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -104 },
      autoRaf: false,
      ...optionsRef.current,
    });
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sync ScrollTrigger positions once Lenis and fonts are ready
    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      activeLenis = null;
    };
  }, [enabled]);

  return null;
}
