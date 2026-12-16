"use client";

import { useRef, type ElementType, type HTMLAttributes } from "react";
import { useGSAP } from "@/lib/animation/gsap";
import {
  markReady,
  motionSafe,
  textReveal,
  type TextVariant,
  type TimingOptions,
  type TriggerOptions,
} from "@/lib/animation/effects";

export interface TextRevealProps
  extends HTMLAttributes<HTMLElement>,
    TimingOptions,
    TriggerOptions {
  as?: ElementType;
  /**
   * lines  — masked line reveal
   * words  — word-by-word reveal
   * chars  — character-by-character reveal
   * stagger — staggered (unmasked) line fade
   */
  variant?: TextVariant;
  mask?: boolean;
}

/**
 * Text reveal powered by GSAP SplitText. The real text is server-rendered,
 * so headings stay crawlable and readable without JavaScript.
 *
 * <TextReveal as="h2" variant="lines">Heading</TextReveal>
 */
export function TextReveal({
  as: Tag = "div",
  variant = "lines",
  mask,
  duration,
  delay,
  stagger,
  ease,
  scroll,
  start,
  once,
  children,
  ...rest
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      markReady(el);
      const mm = motionSafe(() => {
        const split = textReveal(el, variant, {
          mask,
          duration,
          delay,
          stagger,
          ease,
          scroll,
          start,
          once,
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-anim="" data-anim-text="" {...rest}>
      {children}
    </Tag>
  );
}
