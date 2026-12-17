"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { DURATION, SCROLL } from "@/lib/animation/config";
import { motionSafe } from "@/lib/animation/effects";

interface StatItem {
  id: string;
  end: number;
  suffix: string;
  title: string;
  subtitle: string;
}

const STATS: readonly StatItem[] = [
  {
    id: "years",
    end: 10,
    suffix: "+",
    title: "Years in business",
    subtitle: "Trusted by U.S. contractors",
  },
  {
    id: "projects",
    end: 360,
    suffix: "+",
    title: "Estimation projects",
    subtitle: "Commercial, residential & MEP",
  },
  {
    id: "response",
    end: 30,
    suffix: "min",
    title: "Emergency response",
    subtitle: "Half-hour reply during business hours",
  },
  {
    id: "retention",
    end: 80,
    suffix: "%",
    title: "Client retention",
    subtitle: "Contractors who bid with us again",
  },
];

export function StatsBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = motionSafe(() => {
        STATS.forEach((stat, index) => {
          const el = section.querySelector<HTMLElement>(
            `[data-banner-stat="${stat.id}"]`,
          );
          if (!el) return;

          const state = { value: 0 };
          gsap.to(state, {
            value: stat.end,
            duration: DURATION.counter,
            delay: index * 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: SCROLL.start,
              once: true,
              onEnter: () => {
                el.textContent = "0";
              },
            },
            onUpdate: () => {
              el.textContent = Math.round(state.value).toLocaleString("en-US");
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="stats-banner-section"
      aria-label="Company highlights"
    >
      <div className="about-container">
        <div className="stats-banner">
          <div className="stats-banner-hatch" aria-hidden="true" />
          <dl className="stats-banner-grid">
            {STATS.map((stat) => (
              <div key={stat.id} className="stats-banner-item">
                <span className="stats-banner-dash" aria-hidden="true" />
                <dd
                  className="stats-banner-value"
                  aria-label={`${stat.end}${stat.suffix}`}
                >
                  <span data-banner-stat={stat.id}>{stat.end}</span>
                  <sup className="stats-banner-suffix">{stat.suffix}</sup>
                </dd>
                <dt className="stats-banner-title">{stat.title}</dt>
                <p className="stats-banner-sub">{stat.subtitle}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
