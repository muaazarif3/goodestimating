/**
 * Reusable, imperative animation effects. Each returns the created GSAP
 * instance so callers (or useGSAP contexts) can clean it up.
 * Client-only: import from client components or hooks.
 */
import { gsap, ScrollTrigger, SplitText } from "./gsap";
import {
  DISTANCE,
  DURATION,
  EASE,
  MOTION_OK_QUERY,
  SCROLL,
  STAGGER,
} from "./config";

export type FadeVariant =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "card";

export type TextVariant = "lines" | "words" | "chars" | "stagger";
export type ClipDirection = "up" | "down" | "left" | "right";

export interface TriggerOptions {
  /** Animate when scrolled into view (default) or immediately on mount. */
  scroll?: boolean;
  start?: string;
  once?: boolean;
  trigger?: Element;
}

export interface TimingOptions {
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
}

/** Marks an element as initialised so the pre-hydration CSS no longer hides it. */
export function markReady(el: Element | null | undefined) {
  el?.setAttribute("data-anim-ready", "");
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    !window.matchMedia(MOTION_OK_QUERY).matches
  );
}

/**
 * Runs `setup` only when the user allows motion. Returns the matchMedia
 * instance; call `.revert()` on cleanup (useGSAP does this when returned).
 */
export function motionSafe(setup: () => void | (() => void)) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK_QUERY, setup);
  return mm;
}

function scrollTriggerVars(
  el: Element,
  { scroll = true, start = SCROLL.start, once = SCROLL.once, trigger }: TriggerOptions,
): ScrollTrigger.Vars | undefined {
  if (!scroll) return undefined;
  return { trigger: trigger ?? el, start, once };
}

const FADE_FROM: Record<FadeVariant, gsap.TweenVars> = {
  fade: {},
  "fade-up": { y: DISTANCE.y },
  "fade-down": { y: -DISTANCE.y },
  "fade-left": { x: DISTANCE.x },
  "fade-right": { x: -DISTANCE.x },
  card: { y: DISTANCE.card },
};

/** Fade Up / Down / Left / Right, card reveal and staggered group reveal.
 *  SEO-safe: never sets visibility:hidden; uses transform + opacity with
 *  immediateRender:false so sections remain visible and never disappear. */
export function fadeReveal(
  targets: gsap.TweenTarget,
  triggerEl: Element,
  variant: FadeVariant = "fade-up",
  opts: TimingOptions & TriggerOptions = {},
) {
  const isCard = variant === "card";
  return gsap.from(targets, {
    opacity: 0,
    ...FADE_FROM[variant],
    duration: opts.duration ?? (isCard ? DURATION.card : DURATION.fadeUp),
    delay: opts.delay ?? 0,
    stagger: opts.stagger ?? 0,
    ease: opts.ease ?? EASE.default,
    immediateRender: false,
    clearProps: "opacity,transform",
    scrollTrigger: scrollTriggerVars(triggerEl, opts),
  });
}

/**
 * Masked line reveal, word-by-word, character-by-character and staggered
 * (unmasked) line reveal. Uses SplitText autoSplit so lines re-split on
 * resize/font load; the returned tween is managed by SplitText.
 */
export function textReveal(
  el: HTMLElement,
  variant: TextVariant = "lines",
  opts: TimingOptions & TriggerOptions & { mask?: boolean } = {},
) {
  const mask = opts.mask ?? variant !== "stagger";
  const type =
    variant === "chars" ? "words,chars" : variant === "words" ? "lines,words" : "lines";
  const maskType = variant === "chars" ? "chars" : variant === "words" ? "words" : "lines";
  const defaults = {
    lines: { duration: DURATION.textLine, stagger: STAGGER.lines },
    stagger: { duration: DURATION.textLine, stagger: STAGGER.lines },
    words: { duration: DURATION.word, stagger: STAGGER.words },
    chars: { duration: DURATION.char, stagger: STAGGER.chars },
  }[variant];

  return SplitText.create(el, {
    type,
    mask: mask ? maskType : undefined,
    linesClass: "split-line",
    autoSplit: true,
    onSplit(self) {
      const targets =
        variant === "chars" ? self.chars : variant === "words" ? self.words : self.lines;
      return gsap.from(targets, {
        ...(mask ? { yPercent: 110 } : { y: 24, autoAlpha: 0 }),
        duration: opts.duration ?? defaults.duration,
        stagger: opts.stagger ?? defaults.stagger,
        delay: opts.delay ?? 0,
        ease: opts.ease ?? EASE.default,
        scrollTrigger: scrollTriggerVars(el, opts),
      });
    },
  });
}

const CLIP_FROM: Record<ClipDirection, string> = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
};

/** Image clip-path reveal with a subtle inner scale settle. */
export function clipReveal(
  el: HTMLElement,
  direction: ClipDirection = "up",
  opts: TimingOptions & TriggerOptions & { innerScale?: number } = {},
) {
  const tl = gsap.timeline({ scrollTrigger: scrollTriggerVars(el, opts), delay: opts.delay ?? 0 });
  const duration = opts.duration ?? DURATION.image;
  tl.fromTo(
    el,
    { clipPath: CLIP_FROM[direction] },
    { clipPath: "inset(0% 0% 0% 0%)", duration, ease: opts.ease ?? EASE.inOut },
  );
  const inner = el.querySelector("img, picture, video");
  if (inner) {
    tl.fromTo(
      inner,
      { scale: opts.innerScale ?? 1.15 },
      { scale: 1, duration, ease: EASE.default },
      0,
    );
  }
  return tl;
}

/** Image parallax. `speed` is the yPercent travel in each direction. */
export function parallax(target: Element, trigger: Element, speed = 10) {
  gsap.set(target, { scale: 1 + (speed * 2) / 100 });
  return gsap.fromTo(
    target,
    { yPercent: -speed },
    {
      yPercent: speed,
      ease: EASE.linear,
      scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}

export interface CounterOptions extends TimingOptions, TriggerOptions {
  from?: number;
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export function formatCounter(value: number, decimals = 0, prefix = "", suffix = "") {
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  return `${prefix}${formatted}${suffix}`;
}

/** Counter animation; writes formatted numbers into the element's text. */
export function countUp(el: HTMLElement, opts: CounterOptions) {
  const { from = 0, end, decimals = 0, prefix = "", suffix = "" } = opts;
  const state = { value: from };
  el.textContent = formatCounter(from, decimals, prefix, suffix);
  return gsap.to(state, {
    value: end,
    duration: opts.duration ?? DURATION.counter,
    delay: opts.delay ?? 0,
    ease: opts.ease ?? "power2.out",
    scrollTrigger: scrollTriggerVars(el, opts),
    onUpdate: () => {
      el.textContent = formatCounter(state.value, decimals, prefix, suffix);
    },
  });
}

/** Navbar reveal (slides down on load). */
export function navbarReveal(el: Element, opts: TimingOptions = {}) {
  return gsap.fromTo(
    el,
    { yPercent: -100, autoAlpha: 0 },
    {
      yPercent: 0,
      autoAlpha: 1,
      duration: opts.duration ?? DURATION.navbar,
      delay: opts.delay ?? 0,
      ease: opts.ease ?? EASE.default,
    },
  );
}

/** Page transition enter. */
export function pageEnter(el: Element, opts: TimingOptions = {}) {
  return gsap.fromTo(
    el,
    { autoAlpha: 0, y: 16 },
    {
      autoAlpha: 1,
      y: 0,
      duration: opts.duration ?? DURATION.pageTransition,
      ease: opts.ease ?? EASE.default,
      clearProps: "transform",
    },
  );
}

/** Refresh all ScrollTriggers (e.g. after images/fonts change layout). */
export function refreshScroll() {
  ScrollTrigger.refresh();
}
