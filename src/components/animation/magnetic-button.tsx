"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/animation/gsap";
import { REDUCED_MOTION_QUERY } from "@/lib/animation/config";

export interface MagneticButtonProps {
  children: ReactNode;
  /** Color of the liquid circle that fills on hover.
   *  - "accent": fills dark buttons with brand orange (#FF641E)
   *  - "dark": fills orange/light buttons with primary dark (#171717) */
  fill?: "accent" | "dark";
  /** Pull strength in pixels toward the cursor (default: 10). */
  strength?: number;
  /** Stretch wrapper to 100% width for full-width form submit buttons. */
  fullWidth?: boolean;
  className?: string;
}

/**
 * Reusable parent wrapper giving any button or link:
 * 1. Directional circular liquid fill expanding from the cursor's entry point.
 * 2. Smooth magnetic pull & subtle elastic stretch toward the cursor with
 *    a spring snap-back on leave.
 *
 * Automatically disables magnetic movement on touch devices and when
 * prefers-reduced-motion is enabled.
 */
export function MagneticButton({
  children,
  fill = "accent",
  strength = 10,
  fullWidth = false,
  className,
}: MagneticButtonProps) {
  const hostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const target = host?.firstElementChild as HTMLElement | null;
    if (!host || !target) return;

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (!isFinePointer || reducedMotion) return;

    const xTo = gsap.quickTo(target, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(target, "y", { duration: 0.35, ease: "power3.out" });

    function updateOrigin(e: PointerEvent) {
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }

    function onEnter(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !target) return;
      updateOrigin(e);
      gsap.to(target, {
        scaleX: 1.03,
        scaleY: 0.985,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !target) return;
      const rect = target.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
      xTo(relX * strength * 2);
      yTo(relY * strength * 1.6);
    }

    function onLeave(e: PointerEvent) {
      if (!target) return;
      updateOrigin(e);
      xTo(0);
      yTo(0);
      gsap.to(target, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.68,
        ease: "elastic.out(1, 0.48)",
        overwrite: "auto",
      });
    }

    target.addEventListener("pointerenter", onEnter);
    target.addEventListener("pointermove", onMove, { passive: true });
    target.addEventListener("pointerleave", onLeave);

    return () => {
      target.removeEventListener("pointerenter", onEnter);
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
      gsap.set(target, { clearProps: "x,y,scaleX,scaleY" });
    };
  }, [strength]);

  return (
    <span
      ref={hostRef}
      className={[
        "mag-btn-host",
        fullWidth ? "is-full" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-fill={fill}
    >
      {children}
    </span>
  );
}
