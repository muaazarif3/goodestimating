"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/navigation";

export function DesktopNav() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/about/") return pathname.startsWith("/about");
    if (href === "/contact/") return pathname.startsWith("/contact");
    if (href === "/#trades") {
      return pathname.startsWith("/mechanical-estimating-services");
    }
    return false;
  }

  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      {navigation.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={active ? "is-active" : undefined}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
