/**
 * Central animation presets. Server-safe (no GSAP import) so any file can
 * read durations/easings, including CSS-in-JS or Swiper configuration.
 */

export const DURATION = {
  textLine: 1.0,
  word: 0.8,
  char: 0.8,
  fadeUp: 0.8,
  image: 1.2,
  navbar: 0.6,
  card: 0.7,
  counter: 1.8,
  buttonHover: 0.3,
  imageHover: 0.5,
  preloader: 1.2,
  pageTransition: 0.6,
} as const;

export const EASE = {
  /** Default GSAP easing for every tween. */
  default: "power3.out",
  inOut: "power3.inOut",
  linear: "none",
  /** Matches --ease-out in globals.css. */
  css: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

export const STAGGER = {
  lines: 0.12,
  words: 0.04,
  chars: 0.02,
  cards: 0.12,
  items: 0.08,
} as const;

/** Travel distances (px) for directional fades. Kept small for a calm feel. */
export const DISTANCE = {
  y: 40,
  x: 48,
  card: 32,
} as const;

export const SCROLL = {
  /** Element top hits 85% of the viewport height. */
  start: "top 85%",
  once: true,
} as const;

/** Mirrors the CSS breakpoints in globals.css. */
export const BREAKPOINTS = {
  mobile: 600,
  tablet: 1024,
  containerMax: 1440,
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";
