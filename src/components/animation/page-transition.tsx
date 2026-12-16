"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@/lib/animation/gsap";
import { motionSafe, pageEnter } from "@/lib/animation/effects";

/**
 * Page transition: fades/slides page content in on every route change.
 * Intended for app/template.tsx or around {children} in the root layout.
 * Not mounted yet — enable in a later phase.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = motionSafe(() => {
        pageEnter(el);
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );

  return <div ref={ref}>{children}</div>;
}
