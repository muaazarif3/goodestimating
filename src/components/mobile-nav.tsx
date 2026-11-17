"use client";
import Link from "next/link";
import { useRef } from "react";
export function MobileNav() {
  const details = useRef<HTMLDetailsElement>(null);
  return (
    <details
      className="mobile-nav"
      ref={details}
      onKeyDown={(event) => {
        if (event.key === "Escape" && details.current?.open) {
          details.current.open = false;
          details.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Menu <span aria-hidden="true">☰</span>
      </summary>
      <nav
        aria-label="Mobile navigation"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a") && details.current)
            details.current.open = false;
        }}
      >
        <Link href="/#services">All services</Link>
        <Link href="/mechanical-estimating-services/">
          Mechanical estimating
        </Link>
        <Link href="/about/">About</Link>
        <Link href="/contact/">Contact</Link>
        <Link href="/get-a-quote/">Request a Quote ↗</Link>
      </nav>
    </details>
  );
}
