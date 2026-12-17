"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, SplitText, useGSAP } from "@/lib/animation/gsap";
import { DURATION, EASE, STAGGER } from "@/lib/animation/config";
import { motionSafe, prefersReducedMotion } from "@/lib/animation/effects";
import { MagneticButton } from "@/components/animation";
import { HeroQuoteForm } from "./hero-quote-form";

const HERO_TIMINGS = [
  {
    num: "01",
    heading: "First reply",
    detail: "15 to 30 minutes during business hours",
  },
  {
    num: "02",
    heading: "Estimate in",
    detail: "24 to 48 hours",
  },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const followGlowRef = useRef<HTMLDivElement>(null);
  const [activeTiming, setActiveTiming] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActiveTiming((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const heading = headingRef.current;
      if (!section || !heading) return;

      const mm = motionSafe(() => {
        // 1. Continuous drifting orange ambient glow behind the dark grid
        if (ambientGlowRef.current) {
          gsap.to(ambientGlowRef.current, {
            xPercent: -12,
            yPercent: 10,
            scale: 1.12,
            duration: 6.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // 2. Smooth pointer-following orange glow inside the hero section
        let cleanupMove: (() => void) | undefined;
        if (
          followGlowRef.current &&
          window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          const glow = followGlowRef.current;
          gsap.set(glow, { xPercent: -50, yPercent: -50 });
          const moveX = gsap.quickTo(glow, "x", {
            duration: 0.9,
            ease: EASE.default,
          });
          const moveY = gsap.quickTo(glow, "y", {
            duration: 0.9,
            ease: EASE.default,
          });

          const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const rect = section.getBoundingClientRect();
            moveX(e.clientX - rect.left);
            moveY(e.clientY - rect.top);
            gsap.to(glow, { autoAlpha: 1, duration: 0.4, overwrite: "auto" });
          };

          const onLeave = () => {
            gsap.to(glow, { autoAlpha: 0, duration: 0.6, overwrite: "auto" });
          };

          section.addEventListener("pointermove", onMove, { passive: true });
          section.addEventListener("pointerleave", onLeave);
          cleanupMove = () => {
            section.removeEventListener("pointermove", onMove);
            section.removeEventListener("pointerleave", onLeave);
          };
        }

        // 3. SplitText masked line reveal for H1
        const split = SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: DURATION.textLine,
              stagger: STAGGER.lines,
              ease: EASE.default,
              delay: 0.12,
            });
          },
        });

        // 4. Staggered reveal for hero copy, actions, timings, and quote card
        const tl = gsap.timeline({ defaults: { ease: EASE.default } });
        tl.from(".hero-stagger", {
          y: 24,
          autoAlpha: 0,
          duration: DURATION.fadeUp,
          stagger: 0.08,
          delay: 0.08,
        }).from(
          ".hero-quote-card",
          {
            y: 30,
            autoAlpha: 0,
            duration: DURATION.card,
          },
          0.2,
        );

        return () => {
          cleanupMove?.();
          split.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="hero home-hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div
        ref={ambientGlowRef}
        className="hero-ambient-glow"
        aria-hidden="true"
      />
      <div
        ref={followGlowRef}
        className="hero-follow-glow"
        aria-hidden="true"
      />

      <div className="hero-container hero-grid">
        <div className="hero-copy">
          <p className="hero-label hero-stagger">
            OUTSOURCED ESTIMATING · NATIONWIDE
          </p>

          <h1 ref={headingRef} className="hero-title">
            Construction Estimating.{" "}
            <span className="hero-title-accent">Bid with Confidence.</span>
          </h1>

          <p className="hero-lead hero-stagger">
            Accurate cost estimates and quantity takeoffs for U.S. contractors,
            subcontractors, and developers. Get CSI-organized estimates in 24–48
            hours for most projects.
          </p>

          <div className="hero-actions hero-stagger">
            <MagneticButton fill="dark">
              <a className="hero-cta-primary" href="#hero-quote-form">
                <span>Get My Free Quote</span>
                <span className="hero-cta-circle" aria-hidden="true">
                  <ArrowUpRight size={17} strokeWidth={2.4} />
                </span>
              </a>
            </MagneticButton>
            <a className="hero-cta-secondary" href="#deliverables">
              <span>See What&apos;s Included</span>
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-timings hero-stagger">
            {HERO_TIMINGS.map((item, index) => {
              const isActive = activeTiming === index;
              return (
                <button
                  key={item.num}
                  type="button"
                  className={`hero-timing-item${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveTiming(index)}
                  onMouseEnter={() => setActiveTiming(index)}
                >
                  <span className="hero-timing-head">
                    <span className="hero-timing-num">{item.num}</span>
                    <span className="hero-timing-title">{item.heading}</span>
                  </span>
                  <span className="hero-timing-track" aria-hidden="true">
                    <span className="hero-timing-fill" />
                  </span>
                  <span className="hero-timing-detail">{item.detail}</span>
                </button>
              );
            })}
          </div>
        </div>

        <aside
          className="hero-quote-card"
          aria-labelledby="enquiry-title"
        >
          <div className="hq-card-header">
            <div>
              <p className="hq-card-eyebrow">PROJECT SCOPE SUBMISSION</p>
              <h2 id="enquiry-title">Submit Plans for a Project Quote</h2>
            </div>
            <span className="hq-card-badge">PDF • CAD • DWG</span>
          </div>
          <div className="hq-card-body">
            <HeroQuoteForm />
          </div>
        </aside>
      </div>
    </section>
  );
}
