/**
 * Single GSAP entry point. Import gsap and its plugins from here (only inside
 * client components) so plugins are registered exactly once with shared defaults.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { DURATION, EASE } from "./config";

let registered = false;

export function registerGSAP() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
  gsap.defaults({ ease: EASE.default, duration: DURATION.fadeUp });
  // Avoid refresh jumps when the mobile address bar shows/hides.
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

registerGSAP();

export { gsap, ScrollTrigger, SplitText, useGSAP };
