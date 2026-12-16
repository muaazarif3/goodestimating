"use client";

import { useRef, type HTMLAttributes } from "react";
import { useGSAP } from "@/lib/animation/gsap";
import {
  clipReveal,
  markReady,
  motionSafe,
  type ClipDirection,
  type TimingOptions,
  type TriggerOptions,
} from "@/lib/animation/effects";

export interface ImageRevealProps
  extends HTMLAttributes<HTMLDivElement>,
    TimingOptions,
    TriggerOptions {
  direction?: ClipDirection;
  /** Starting scale of the inner image (settles to 1). */
  innerScale?: number;
}

/**
 * Image clip-path reveal. Wrap a next/image (or img/picture/video).
 *
 * <ImageReveal direction="up"><Image … /></ImageReveal>
 */
export function ImageReveal({
  direction = "up",
  innerScale,
  duration,
  delay,
  ease,
  scroll,
  start,
  once,
  children,
  style,
  ...rest
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      markReady(el);
      const mm = motionSafe(() => {
        clipReveal(el, direction, { innerScale, duration, delay, ease, scroll, start, once });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-anim="" style={{ overflow: "hidden", ...style }} {...rest}>
      {children}
    </div>
  );
}
