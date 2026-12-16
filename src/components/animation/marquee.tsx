import type { CSSProperties, ReactNode } from "react";

export interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  /** Any CSS length, defaults to the --space-7 token. */
  gap?: string;
  className?: string;
  "aria-label"?: string;
}

/**
 * Infinite marquee. Server component — pure CSS animation, no client JS.
 * Content is duplicated once (hidden from assistive tech) for a seamless loop.
 * Stops automatically for prefers-reduced-motion.
 */
export function Marquee({
  children,
  duration = 30,
  direction = "left",
  pauseOnHover = true,
  gap,
  className,
  "aria-label": ariaLabel,
}: MarqueeProps) {
  const style = {
    "--marquee-duration": `${duration}s`,
    ...(gap ? { "--marquee-gap": gap } : {}),
  } as CSSProperties;

  return (
    <div
      className={["marquee", className].filter(Boolean).join(" ")}
      data-direction={direction}
      data-pause-on-hover={pauseOnHover ? "true" : "false"}
      style={style}
      aria-label={ariaLabel}
    >
      <div className="marquee-track">{children}</div>
      <div className="marquee-track" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
