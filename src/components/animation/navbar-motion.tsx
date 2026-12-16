"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/lib/animation/gsap";
import { motionSafe, navbarReveal } from "@/lib/animation/effects";

export function NavbarMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = motionSafe(() => {
        navbarReveal(el);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="header-motion">
      {children}
    </div>
  );
}
