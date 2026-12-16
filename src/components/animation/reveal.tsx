"use client";

import { useRef, type ElementType, type HTMLAttributes } from "react";
import { useGSAP } from "@/lib/animation/gsap";
import {
  fadeReveal,
  markReady,
  motionSafe,
  type FadeVariant,
  type TimingOptions,
  type TriggerOptions,
} from "@/lib/animation/effects";
import { STAGGER } from "@/lib/animation/config";

export interface RevealProps
  extends HTMLAttributes<HTMLElement>,
    TimingOptions,
    TriggerOptions {
  as?: ElementType;
  /** fade | fade-up | fade-down | fade-left | fade-right | card */
  variant?: FadeVariant;
  /** Animate direct children one after another (true = default stagger). */
  staggerChildren?: boolean | number;
}

/**
 * Fade Up / Down / Left / Right, Card Reveal, Staggered children and
 * scroll-based reveal in one component.
 *
 * <Reveal variant="fade-up">…</Reveal>
 * <Reveal as="ul" variant="card" staggerChildren>…</Reveal>
 */
export function Reveal({
  as: Tag = "div",
  variant = "fade-up",
  staggerChildren,
  duration,
  delay,
  stagger,
  ease,
  scroll,
  start,
  once,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      markReady(el);
      const mm = motionSafe(() => {
        const targets = staggerChildren ? Array.from(el.children) : el;
        const staggerValue = staggerChildren
          ? typeof staggerChildren === "number"
            ? staggerChildren
            : (stagger ?? STAGGER.items)
          : 0;
        fadeReveal(targets, el, variant, {
          duration,
          delay,
          stagger: staggerValue,
          ease,
          scroll,
          start,
          once,
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-anim="" {...rest}>
      {children}
    </Tag>
  );
}
