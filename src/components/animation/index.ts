/**
 * Animation toolkit barrel. Client components carry their own "use client";
 * Marquee is a server component (CSS only).
 *
 * Pure-CSS utilities in globals.css (no JS needed):
 *   .btn-anim  — button hover fill animation (300ms)
 *   .img-zoom  — image hover zoom (500ms)
 */
export { Reveal } from "./reveal";
export { TextReveal } from "./text-reveal";
export { ImageReveal } from "./image-reveal";
export { Parallax } from "./parallax";
export { Counter } from "./counter";
export { Marquee } from "./marquee";
export { PageTransition } from "./page-transition";
export { Preloader } from "./preloader";
export { SmoothScroll, getLenis } from "./smooth-scroll";
export { CustomCursor } from "./custom-cursor";
export { NavbarMotion } from "./navbar-motion";
export { ScrollFillText } from "./scroll-fill-text";
export { MagneticButton } from "./magnetic-button";
