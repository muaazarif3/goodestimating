"use client";

import { useRef, type HTMLAttributes } from "react";
import { useGSAP } from "@/lib/animation/gsap";
import {
  countUp,
  formatCounter,
  motionSafe,
  type TriggerOptions,
} from "@/lib/animation/effects";

export interface CounterProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children">,
    TriggerOptions {
  end: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
}

/**
 * Counter animation. Server HTML contains the final value (SEO / no-JS /
 * reduced motion); with motion allowed it counts up when scrolled into view.
 * Uses JetBrains Mono via the `font-mono` utility.
 */
export function Counter({
  end,
  from = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration,
  delay,
  scroll,
  start,
  once,
  className,
  ...rest
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalText = formatCounter(end, decimals, prefix, suffix);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = motionSafe(() => {
        countUp(el, { end, from, decimals, prefix, suffix, duration, delay, scroll, start, once });
        return () => {
          el.textContent = finalText;
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span
      ref={ref}
      className={["font-mono", className].filter(Boolean).join(" ")}
      aria-label={finalText}
      {...rest}
    >
      {finalText}
    </span>
  );
}
