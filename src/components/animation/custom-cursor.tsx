"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animation/gsap";
import { REDUCED_MOTION_QUERY } from "@/lib/animation/config";

const INTERACTIVE_SELECTOR =
  'a, button, summary, input, select, textarea, label, [role="button"]';

/**
 * Trailing custom cursor (warm orange center dot + smooth lagging outer ring)
 * matching the reference design. Automatically disabled on touch devices and
 * when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (!isFinePointer || reducedMotion) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.42,
      ease: "power3.out",
    });
    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.42,
      ease: "power3.out",
    });

    let visible = false;

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        gsap.set([dot, ring], { x: event.clientX, y: event.clientY });
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.25 });
      }
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    }

    function onLeave() {
      visible = false;
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 });
    }

    function onOver(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(ring, {
          scale: 1.45,
          duration: 0.28,
          ease: "power3.out",
        });
        gsap.to(dot, { scale: 0.75, duration: 0.28, ease: "power3.out" });
      }
    }

    function onOut(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(ring, { scale: 1, duration: 0.28, ease: "power3.out" });
        gsap.to(dot, { scale: 1, duration: 0.28, ease: "power3.out" });
      }
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
