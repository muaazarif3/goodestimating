"use client";

import { useRef, type HTMLAttributes } from "react";
import { useGSAP } from "@/lib/animation/gsap";
import { motionSafe, parallax } from "@/lib/animation/effects";

export interface ParallaxProps extends HTMLAttributes<HTMLDivElement> {
  /** yPercent travel in each direction. Keep between 5 and 15. */
  speed?: number;
}

/**
 * Image parallax. The wrapper clips; its first child moves on scroll.
 *
 * <Parallax speed={10}><Image … /></Parallax>
 */
export function Parallax({ speed = 10, children, style, ...rest }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const target = el?.firstElementChild;
      if (!el || !target) return;
      const mm = motionSafe(() => {
        parallax(target, el, speed);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} style={{ overflow: "hidden", ...style }} {...rest}>
      {children}
    </div>
  );
}
