"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  Clock,
  Layers,
  MapPin,
  Ruler,
  Users,
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { MOTION_OK_QUERY } from "@/lib/animation/config";
import { ScrollFillText } from "@/components/animation";
import {
  estimatingServices,
  type ServiceShowcaseItem,
} from "@/content/homepage";

function ServiceIcon({ name }: { name: ServiceShowcaseItem["icon"] }) {
  switch (name) {
    case "ruler":
      return <Ruler size={20} strokeWidth={2} aria-hidden="true" />;
    case "calculator":
      return <Calculator size={20} strokeWidth={2} aria-hidden="true" />;
    case "clock":
      return <Clock size={20} strokeWidth={2} aria-hidden="true" />;
    case "map-pin":
      return <MapPin size={20} strokeWidth={2} aria-hidden="true" />;
    case "layers":
      return <Layers size={20} strokeWidth={2} aria-hidden="true" />;
    case "users":
      return <Users size={20} strokeWidth={2} aria-hidden="true" />;
  }
}

export function ServicesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const currentStepRef = useRef(0);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const scanLine = scanLineRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      // Desktop (>= 961px) + motion allowed: native CSS sticky + silky ScrollTrigger step wipe
      mm.add(`(min-width: 961px) and ${MOTION_OK_QUERY}`, () => {
        currentStepRef.current = 0;

        layerRefs.current.forEach((layer, idx) => {
          if (!layer) return;
          gsap.set(layer, {
            clipPath:
              idx === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
            zIndex: idx + 1,
          });
        });

        if (scanLine) {
          gsap.set(scanLine, { top: "0%", autoAlpha: 0 });
        }

        const transitionToStep = (nextIdx: number) => {
          const prevIdx = currentStepRef.current;
          if (nextIdx === prevIdx) return;

          const goingForward = nextIdx > prevIdx;
          currentStepRef.current = nextIdx;
          setActiveIndex(nextIdx);

          activeTlRef.current?.kill();

          // Normalize non-transitioning layers cleanly so fast trackpad swipes never glitch
          layerRefs.current.forEach((layer, idx) => {
            if (!layer) return;
            if (goingForward) {
              if (idx < nextIdx) {
                gsap.set(layer, { clipPath: "inset(0% 0% 0% 0%)" });
              } else if (idx > nextIdx) {
                gsap.set(layer, { clipPath: "inset(0% 0% 100% 0%)" });
              }
            } else {
              if (idx <= nextIdx) {
                gsap.set(layer, { clipPath: "inset(0% 0% 0% 0%)" });
              } else if (idx !== prevIdx) {
                gsap.set(layer, { clipPath: "inset(0% 0% 100% 0%)" });
              }
            }
          });

          const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
          activeTlRef.current = tl;

          if (goingForward) {
            const incomingLayer = layerRefs.current[nextIdx];
            if (incomingLayer) {
              tl.fromTo(
                incomingLayer,
                { clipPath: "inset(0% 0% 100% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55 },
                0,
              );
            }
            if (scanLine) {
              tl.fromTo(
                scanLine,
                { top: "0%", autoAlpha: 0.95 },
                { top: "100%", autoAlpha: 0.95, duration: 0.55 },
                0,
              ).to(scanLine, { autoAlpha: 0, duration: 0.14 }, 0.48);
            }
          } else {
            const outgoingLayer = layerRefs.current[prevIdx];
            if (outgoingLayer) {
              tl.fromTo(
                outgoingLayer,
                { clipPath: "inset(0% 0% 0% 0%)" },
                { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55 },
                0,
              );
            }
            if (scanLine) {
              tl.fromTo(
                scanLine,
                { top: "100%", autoAlpha: 0.95 },
                { top: "0%", autoAlpha: 0.95, duration: 0.55 },
                0,
              ).to(scanLine, { autoAlpha: 0, duration: 0.14 }, 0.48);
            }
          }
        };

        const triggers: ScrollTrigger[] = [];
        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          triggers.push(
            ScrollTrigger.create({
              trigger: card,
              start: "top 58%",
              end: "bottom 42%",
              onEnter: () => transitionToStep(idx),
              onEnterBack: () => transitionToStep(idx),
            }),
          );
        });

        return () => {
          activeTlRef.current?.kill();
          activeTlRef.current = null;
          triggers.forEach((t) => t.kill());
        };
      });

      // Tablet/Mobile (<= 960px): lightweight active highlight on scroll
      mm.add("(max-width: 960px)", () => {
        const triggers: ScrollTrigger[] = [];
        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          triggers.push(
            ScrollTrigger.create({
              trigger: card,
              start: "top 68%",
              end: "bottom 32%",
              onEnter: () => setActiveIndex(idx),
              onEnterBack: () => setActiveIndex(idx),
            }),
          );
        });
        return () => {
          triggers.forEach((t) => t.kill());
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const activeService = estimatingServices[activeIndex] ?? estimatingServices[0];

  function jumpToService(index: number) {
    cardRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-showcase"
      aria-labelledby="services-heading"
    >
      <div className="services-container">
        {/* Top Header Row */}
        <div className="services-header">
          <div className="services-header-left">
            <div className="services-eyebrow-row">
              <span className="about-pill-badge">OUR SERVICES</span>
              <span className="about-section-index">03 / WHAT WE DO</span>
            </div>
            <ScrollFillText
              as="h2"
              id="services-heading"
              className="services-heading"
            >
              Construction Estimating Support{" "}
              <span data-accent className="about-heading-accent">
                for Your Project Scope
              </span>
            </ScrollFillText>
          </div>

          <div className="services-header-right">
            <p>
              Start with the work you need measured or priced. We confirm the
              included trades and deliverables before proceeding.
            </p>
            <div className="services-scroll-cue" aria-hidden="true">
              <span className="services-mouse-pill">
                <span className="services-mouse-dot" />
              </span>
              <span>SCROLL TO INSPECT EACH SERVICE</span>
            </div>
          </div>
        </div>

        {/* 2-Column Native Sticky Showcase (butter-smooth on trackpads + Lenis) */}
        <div className="services-split">
          {/* Left Sticky Live-Inspection Panel (Desktop) */}
          <div className="services-sticky-col">
            <div className="services-viewport-frame">
              <div className="services-viewport-top">
                <div className="services-live-status">
                  <span className="services-live-dot" aria-hidden="true" />
                  <span className="services-live-label">LIVE SCOPE</span>
                  <span className="services-live-code">
                    {activeService.code}
                  </span>
                </div>

                <div
                  className="services-progress-bars"
                  role="tablist"
                  aria-label="Inspect service preview"
                >
                  {estimatingServices.map((svc, idx) => (
                    <button
                      key={svc.code}
                      type="button"
                      role="tab"
                      aria-selected={activeIndex === idx}
                      aria-label={`Jump to ${svc.number} ${svc.title}`}
                      className={activeIndex === idx ? "is-active" : undefined}
                      onClick={() => jumpToService(idx)}
                    />
                  ))}
                </div>
              </div>

              <div className="services-viewport-stage">
                {estimatingServices.map((svc, idx) => (
                  <div
                    key={svc.code}
                    ref={(el) => {
                      layerRefs.current[idx] = el;
                    }}
                    className={`services-img-layer${
                      activeIndex === idx ? " is-active" : ""
                    }`}
                  >
                    <Image
                      src={svc.image}
                      alt={svc.alt}
                      fill
                      sizes="(max-width: 960px) 100vw, 48vw"
                      className="services-stage-img"
                      priority={idx === 0}
                    />
                  </div>
                ))}

                {/* Technical CAD grid + viewfinder corners */}
                <div className="services-hud-grid" aria-hidden="true" />
                <span className="hud-corner hud-tl" aria-hidden="true" />
                <span className="hud-corner hud-tr" aria-hidden="true" />
                <span className="hud-corner hud-bl" aria-hidden="true" />
                <span className="hud-corner hud-br" aria-hidden="true" />

                {/* Glowing orange scanning laser line */}
                <div
                  ref={scanLineRef}
                  className="services-scan-line"
                  aria-hidden="true"
                />

                {/* Animated technical hotspots for active service */}
                <div
                  key={activeService.code}
                  className="services-hotspots"
                  aria-hidden="true"
                >
                  {activeService.hotspots.map((spot, i) => (
                    <div
                      key={spot.label}
                      className={`services-hotspot is-${spot.align}`}
                      style={{
                        top: spot.top,
                        left: spot.left,
                        animationDelay: `${i * 110}ms`,
                      }}
                    >
                      <span className="hotspot-label">{spot.label}</span>
                      <span className="hotspot-line" />
                      <span className="hotspot-dot" />
                    </div>
                  ))}
                </div>

                {/* Bottom active caption pill */}
                <div className="services-viewport-caption">
                  <span>{activeService.number}</span>
                  <strong>{activeService.title}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Natural-Scroll 6 Service Cards */}
          <div className="services-cards-col">
            {estimatingServices.map((svc, idx) => {
              const isActive = activeIndex === idx;
              return (
                <article
                  key={svc.code}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`service-ticket${isActive ? " is-active" : ""}`}
                >
                  {/* Mobile/Tablet inline image preview */}
                  <div className="service-ticket-mobile-img">
                    <Image
                      src={svc.image}
                      alt={svc.alt}
                      width={720}
                      height={480}
                      sizes="(max-width: 960px) 92vw, 1px"
                    />
                    <span className="service-ticket-mobile-code">
                      {svc.code} · {svc.badge}
                    </span>
                  </div>

                  <div className="service-ticket-body">
                    <div className="service-ticket-meta">
                      <span className="service-ticket-code">{svc.code}</span>
                      <span className="service-ticket-badge">{svc.badge}</span>
                    </div>

                    <div className="service-ticket-head">
                      <span className="service-ticket-icon">
                        <ServiceIcon name={svc.icon} />
                      </span>
                      <h3>
                        <span className="service-ticket-num">{svc.number}</span>{" "}
                        — {svc.title}
                      </h3>
                    </div>

                    <p className="service-ticket-desc">{svc.description}</p>

                    <ul
                      className="service-ticket-tags"
                      aria-label="Included deliverables"
                    >
                      {svc.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>

                    <div className="service-ticket-divider" aria-hidden="true" />

                    <div className="service-ticket-footer">
                      <div className="service-ticket-specs">
                        <div>
                          <span>TURNAROUND</span>
                          <strong>{svc.turnaround}</strong>
                        </div>
                        <div>
                          <span>DELIVERABLE</span>
                          <strong>{svc.deliverable}</strong>
                        </div>
                      </div>

                      <div className="service-ticket-end">
                        <svg
                          className="service-ticket-barcode"
                          viewBox="0 0 64 22"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <rect x="0" y="0" width="2" height="22" />
                          <rect x="4" y="0" width="1" height="22" />
                          <rect x="7" y="0" width="3" height="22" />
                          <rect x="13" y="0" width="1" height="22" />
                          <rect x="16" y="0" width="2" height="22" />
                          <rect x="21" y="0" width="4" height="22" />
                          <rect x="27" y="0" width="1" height="22" />
                          <rect x="30" y="0" width="2" height="22" />
                          <rect x="35" y="0" width="1" height="22" />
                          <rect x="39" y="0" width="3" height="22" />
                          <rect x="44" y="0" width="1" height="22" />
                          <rect x="48" y="0" width="2" height="22" />
                          <rect x="53" y="0" width="3" height="22" />
                          <rect x="59" y="0" width="1" height="22" />
                          <rect x="62" y="0" width="2" height="22" />
                        </svg>

                        <Link
                          href={svc.href}
                          className="service-ticket-link"
                          aria-label={`Request quote for ${svc.title}`}
                        >
                          <ArrowUpRight size={17} strokeWidth={2.4} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
