"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { DURATION, EASE } from "@/lib/animation/config";
import { prefersReducedMotion } from "@/lib/animation/effects";

export interface PreloaderProps {
  label?: string;
  /** Called once the overlay has left the screen. */
  onComplete?: () => void;
}

/**
 * Preloader animation: progress bar fills, then the overlay slides away and
 * unmounts. Skipped instantly for prefers-reduced-motion.
 * Not mounted yet — add to the root layout in a later phase.
 */
export function Preloader({ label = "Good Estimating", onComplete }: PreloaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const finish = () => {
        setDone(true);
        onComplete?.();
      };
      if (prefersReducedMotion()) {
        finish();
        return;
      }
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(".preloader-bar > span", {
        scaleX: 1,
        duration: DURATION.preloader,
        ease: EASE.inOut,
      })
        .to(".preloader-inner", { autoAlpha: 0, y: -12, duration: 0.3 })
        .to(el, { yPercent: -100, duration: DURATION.navbar, ease: EASE.inOut });
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} className="preloader" aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-label">{label}</div>
        <div className="preloader-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
