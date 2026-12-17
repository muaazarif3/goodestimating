"use client";

import { useRef, type ElementType, type HTMLAttributes } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/animation/gsap";
import { motionSafe } from "@/lib/animation/effects";

export interface ScrollFillTextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** ScrollTrigger start position (default: "top 88%"). */
  start?: string;
  /** ScrollTrigger end position (default: "top 36%"). */
  end?: string;
  /** Scrub smoothness in seconds (default: 0.55). */
  scrub?: boolean | number;
  /** CSS selector matching highlighted/accent spans inside the heading. */
  accentSelector?: string;
}

/**
 * Reusable scroll-scrubbed text fill animation.
 * Regular words start muted gray and fill to solid heading ink on scroll;
 * accent words (matching `accentSelector`) start as crisp orange outline
 * strokes and fill to solid brand orange as you scroll.
 *
 * SEO-safe: full semantic text is server-rendered and never hidden.
 *
 * Example:
 *   <ScrollFillText as="h2" className="about-heading">
 *     Bid deadlines don't wait for your{" "}
 *     <span data-accent>estimator's calendar.</span>
 *   </ScrollFillText>
 */
export function ScrollFillText({
  as: Tag = "h2",
  start = "top 88%",
  end = "top 36%",
  scrub = 0.55,
  accentSelector = "[data-accent], .about-heading-accent",
  children,
  ...rest
}: ScrollFillTextProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = motionSafe(() => {
        const styles = getComputedStyle(document.documentElement);
        const headingColor =
          styles.getPropertyValue("--color-heading").trim() || "#191919";
        const accentColor =
          styles.getPropertyValue("--color-accent").trim() || "#ff641e";

        const split = SplitText.create(el, {
          type: "words",
          wordsClass: "sft-word",
          autoSplit: true,
          onSplit(self) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start,
                end,
                scrub,
              },
            });

            self.words.forEach((word, index) => {
              const isAccent = Boolean(word.closest(accentSelector));
              if (isAccent) {
                gsap.set(word, {
                  color: "rgba(255, 100, 30, 0)",
                  webkitTextStroke: "1.5px rgba(255, 100, 30, 0.58)",
                });
                tl.to(
                  word,
                  {
                    color: accentColor,
                    webkitTextStroke: "1.5px rgba(255, 100, 30, 0)",
                    duration: 1,
                    ease: "none",
                  },
                  index * 0.45,
                );
              } else {
                gsap.set(word, {
                  color: "rgba(25, 25, 25, 0.2)",
                });
                tl.to(
                  word,
                  {
                    color: headingColor,
                    duration: 1,
                    ease: "none",
                  },
                  index * 0.45,
                );
              }
            });

            return tl;
          },
        });

        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [start, end, scrub, accentSelector] },
  );

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
