"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { DURATION, SCROLL } from "@/lib/animation/config";
import { motionSafe } from "@/lib/animation/effects";
import { MagneticButton, Reveal, ScrollFillText } from "@/components/animation";

interface AboutTab {
  id: string;
  label: string;
  summary: string;
  points: readonly [string, string];
}

const ABOUT_TABS: readonly AboutTab[] = [
  {
    id: "mission",
    label: "Our Mission",
    summary:
      "To give U.S. contractors clear, CSI-organized quantity takeoffs and cost estimates they can bid with confidence — with transparent scope and fees agreed before work begins.",
    points: [
      "Quantity-only takeoffs or full material & labor pricing",
      "Fixed scope, fee, and delivery schedule upfront",
    ],
  },
  {
    id: "vision",
    label: "Our Vision",
    summary:
      "To be the dependable outsourced estimating partner for busy general contractors, MEP subcontractors, and developers bidding commercial and residential work nationwide.",
    points: [
      "Single-trade MEP or combined multi-trade packages",
      "Consistent CSI-structured deliverables ready for bid day",
    ],
  },
  {
    id: "values",
    label: "Our Values",
    summary:
      "Every estimate starts with careful plan review — checking drawings, specifications, schedules, and addenda line by line so inclusions and exclusions stay crystal clear.",
    points: [
      "Prepared with Bluebeam, PlanSwift & Xactimate",
      "Strict confidentiality for every set of project plans",
    ],
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(ABOUT_TABS[0].id);
  const activeTab =
    ABOUT_TABS.find((tab) => tab.id === activeId) ?? ABOUT_TABS[0];

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stamp = stampRef.current;
      const countEl = countRef.current;
      if (!section || !stamp || !countEl) return;

      const mm = motionSafe(() => {
        // Smooth pop-up entrance for the orange 10+ years circle (SEO-safe)
        gsap.from(stamp, {
          scale: 0.7,
          y: 20,
          opacity: 0,
          duration: 0.85,
          ease: "back.out(1.55)",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: SCROLL.start,
            once: true,
          },
        });

        // Smooth 0 -> 10+ counter when scrolled into view
        const state = { value: 0 };
        gsap.to(state, {
          value: 10,
          duration: DURATION.counter,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: SCROLL.start,
            once: true,
            onEnter: () => {
              countEl.textContent = "0+";
            },
          },
          onUpdate: () => {
            countEl.textContent = `${Math.round(state.value)}+`;
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="home-about"
      aria-labelledby="about-heading"
    >
      <div className="home-about-blush" aria-hidden="true" />

      <div className="about-container about-grid">
        {/* Left: Architectural photo composition */}
        <Reveal variant="fade-up" className="about-media">
          <div className="about-dim-line" aria-hidden="true">
            <span className="about-dim-tick" />
            <span className="about-dim-bar" />
            <span className="about-dim-text">CSI DIV 01–48 · TAKEOFF</span>
            <span className="about-dim-bar" />
            <span className="about-dim-tick" />
          </div>

          <div className="about-media-stage">
            <div className="about-dots" aria-hidden="true" />

            <div className="about-photo-main img-zoom">
              <Image
                src="/images/about-blueprints.jpg"
                alt="Construction estimator measuring architectural and MEP blueprints with a scale ruler"
                width={900}
                height={1200}
                sizes="(max-width: 960px) 92vw, 440px"
                className="about-img"
              />
            </div>

            <div
              ref={stampRef}
              className="about-stamp"
              aria-label="10+ years of estimating experience"
            >
              <div className="about-stamp-inner">
                <strong ref={countRef}>10+</strong>
                <span>YEARS OF EXPERIENCE</span>
              </div>
            </div>

            <div className="about-photo-inset img-zoom">
              <Image
                src="/images/about-site.jpg"
                alt="Commercial construction engineers reviewing building plans on an active job site"
                width={800}
                height={800}
                sizes="(max-width: 960px) 46vw, 220px"
                className="about-img"
              />
            </div>

            <div className="about-trust-pill">
              <div className="about-trade-circles" aria-hidden="true">
                <span className="trade-c1">M</span>
                <span className="trade-c2">E</span>
                <span className="trade-c3">P</span>
              </div>
              <div className="about-trust-text">
                <strong>MEP &amp; Multi-Trade</strong>
                <span>Bluebeam · PlanSwift · Xactimate</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Editorial content + interactive tabs */}
        <Reveal variant="fade-up" delay={0.08} className="about-content">
          <div className="about-top-bar">
            <span className="about-pill-badge">ABOUT GOOD ESTIMATING</span>
            <span className="about-section-index">02 / WHO WE ARE</span>
          </div>

          <ScrollFillText
            as="h2"
            id="about-heading"
            className="about-heading"
          >
            Bid deadlines don’t wait for your{" "}
            <span data-accent className="about-heading-accent">
              estimator’s calendar.
            </span>
          </ScrollFillText>

          <div className="about-copy">
            <p>
              Good Estimating is an on-demand estimating team for general
              contractors, subcontractors, and developers. Price more projects
              without hiring an in-house estimator.
            </p>
            <p>
              Our estimators measure quantity takeoffs from your drawings and
              specs, organize them by CSI division, and price them with current
              labor and material rates for your area. A second estimator checks
              every estimate before you get it. That review catches scope gaps,
              drawing conflicts, and pricing errors before they cost you a bid
              or your margin.
            </p>
            <p>
              Whether you need one trade priced by Friday or a full project
              budget before design is finished, you send the plans and we handle
              the numbers.
            </p>
          </div>

          <div
            className="about-tabs"
            role="tablist"
            aria-label="About Good Estimating LLC"
          >
            {ABOUT_TABS.map((tab) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`about-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`about-panel-${tab.id}`}
                  className={selected ? "is-active" : undefined}
                  onClick={() => setActiveId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`about-panel-${activeTab.id}`}
            aria-labelledby={`about-tab-${activeTab.id}`}
            className="about-tab-panel"
          >
            <p className="about-tab-summary">{activeTab.summary}</p>
            <ul className="about-points">
              {activeTab.points.map((point) => (
                <li key={point}>
                  <span className="about-check-badge" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-footer-row">
            <MagneticButton fill="accent">
              <Link className="about-cta-btn" href="/about/">
                <span>More About Us</span>
                <span className="about-cta-circle" aria-hidden="true">
                  <ArrowUpRight size={17} strokeWidth={2.4} />
                </span>
              </Link>
            </MagneticButton>

            <div className="about-signature">
              <span className="about-monogram" aria-hidden="true">
                GE
              </span>
              <div className="about-sig-text">
                <strong>Good Estimating LLC</strong>
                <span>US Construction &amp; MEP Estimating</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
