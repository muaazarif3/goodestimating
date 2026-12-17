"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { MagneticButton, Reveal, ScrollFillText } from "@/components/animation";
import { prefersReducedMotion } from "@/lib/animation/effects";
import { sampleHref } from "@/content/business";

const CHECKLIST_ITEMS = [
  "Material quantities and descriptions",
  "Labor cost breakdowns, where applicable",
  "Equipment and related cost components, where applicable",
  "Trade-specific quantity calculations",
  "Itemized cost estimates",
  "Bill of Quantities (BOQ)",
  "Project-specific measurement details",
  "Organized estimating spreadsheets",
  "Supporting notes and assumptions",
] as const;

const SAMPLE_TAGS = [
  "Construction Cost Estimate Samples",
  "Material Takeoff Samples",
  "Quantity Takeoff Samples",
  "BOQ Samples",
  "Residential & Commercial Samples",
] as const;

interface SampleTab {
  id: string;
  label: string;
  format: string;
  valuesNote: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  footerLabel: string;
  footerValue: string;
}

const SAMPLE_TABS: readonly SampleTab[] = [
  {
    id: "cost-estimate",
    label: "Cost Estimate Sample",
    format: "Format: Itemized Cost Breakdown (.XLSX)",
    valuesNote: "Values: [Illustrative Template Structure]",
    headers: [
      "CSI Div",
      "Work Item Description",
      "Qty / Unit",
      "Material",
      "Labor",
      "Line Total",
    ],
    rows: [
      [
        "03 30 00",
        "Cast-in-Place Concrete Slab on Grade",
        "[Qty] CY",
        "$[Unit]",
        "$[Unit]",
        "$[Subtotal]",
      ],
      [
        "04 20 00",
        "Unit Masonry / Exterior CMU Wall Assembly",
        "[Qty] SF",
        "$[Unit]",
        "$[Unit]",
        "$[Subtotal]",
      ],
      [
        "06 10 00",
        "Rough Carpentry & Structural Framing",
        "[Qty] BF",
        "$[Unit]",
        "$[Unit]",
        "$[Subtotal]",
      ],
      [
        "09 29 00",
        "Gypsum Board Assemblies & Finishing",
        "[Qty] SF",
        "$[Unit]",
        "$[Unit]",
        "$[Subtotal]",
      ],
    ],
    footerLabel: "Estimated Direct Construction Cost + Notes & Assumptions:",
    footerValue: "$[Project Total]",
  },
  {
    id: "quantity-takeoff",
    label: "Material & Quantity Takeoff",
    format: "Format: Measured Quantity Takeoff (.XLSX + Marked-Up PDF)",
    valuesNote: "Values: [Illustrative Template Structure]",
    headers: [
      "CSI Div",
      "Measured Assembly",
      "Net Qty",
      "Waste %",
      "Order Qty",
      "Unit",
    ],
    rows: [
      [
        "03 30 00",
        "Slab-on-Grade Concrete & Rebar Grid",
        "[Net]",
        "5%",
        "[Order]",
        "CY",
      ],
      [
        "07 54 00",
        "TPO Membrane & Rigid Insulation Boards",
        "[Net]",
        "8%",
        "[Order]",
        "SF",
      ],
      [
        "09 29 00",
        '5/8" Type X Gypsum Board & Metal Studs',
        "[Net]",
        "10%",
        "[Order]",
        "SF",
      ],
      [
        "23 31 00",
        "Galvanized Rectangular HVAC Ductwork",
        "[Net]",
        "7%",
        "[Order]",
        "LB",
      ],
    ],
    footerLabel: "Color-Coded Markup Plans + Trade Quantity Summary:",
    footerValue: "[Verified Qty]",
  },
  {
    id: "boq-sample",
    label: "BOQ Sample",
    format: "Format: Bill of Quantities (.XLSX / .PDF)",
    valuesNote: "Values: [Illustrative Template Structure]",
    headers: [
      "Item #",
      "CSI Section & Scope Description",
      "Spec Ref",
      "Qty",
      "Unit",
      "Rate / Total",
    ],
    rows: [
      [
        "01",
        "Div 01 — General Requirements & Mobilization",
        "01 10 00",
        "1",
        "LS",
        "$[Rate]",
      ],
      [
        "02",
        "Div 05 — Structural Steel Framing & Deck",
        "05 12 00",
        "[Qty]",
        "TON",
        "$[Rate]",
      ],
      [
        "03",
        "Div 22 — Domestic Water & DWV Piping",
        "22 11 00",
        "[Qty]",
        "LF",
        "$[Rate]",
      ],
      [
        "04",
        "Div 26 — Switchgear, Panels & Branch Circuits",
        "26 05 00",
        "[Qty]",
        "EA",
        "$[Rate]",
      ],
    ],
    footerLabel: "Complete Tender-Ready BOQ + Inclusions & Exclusions:",
    footerValue: "$[Bid Total]",
  },
];

const TAB_INTERVAL_MS = 5200;

export function DeliverablesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SAMPLE_TABS.length);
    }, TAB_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const activeTab = SAMPLE_TABS[activeIndex] ?? SAMPLE_TABS[0];

  return (
    <section
      id="deliverables"
      className="deliv-section"
      aria-labelledby="deliv-heading"
    >
      <div className="deliv-container deliv-grid">
        {/* Left Column: Deliverable Breakdown + Animated Checklist Cells */}
        <div className="deliv-left">
          <div className="deliv-eyebrow-row">
            <span className="about-pill-badge">DELIVERABLE BREAKDOWN</span>
            <span className="about-section-index">06 / WHAT&apos;S INCLUDED</span>
          </div>

          <ScrollFillText as="h2" id="deliv-heading" className="deliv-heading">
            What&apos;s Included in Our{" "}
            <span data-accent className="about-heading-accent">
              Construction Estimates?
            </span>
          </ScrollFillText>

          <p className="deliv-intro">
            A useful construction estimate should provide clear information
            about project quantities and anticipated costs. Depending on your
            selected service and project requirements, Good Estimating can
            organize the following information:
          </p>

          <Reveal
            as="ul"
            variant="fade-up"
            staggerChildren={0.055}
            className="deliv-checklist"
          >
            {CHECKLIST_ITEMS.map((item) => (
              <li key={item} className="deliv-cell">
                <span className="deliv-cell-icon" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </Reveal>

          <p className="deliv-footnote">
            The exact deliverables depend on the project scope, available
            drawings, specifications, and requested estimating format. Our
            objective is to provide organized documentation that helps you
            understand your project&apos;s estimating requirements.
          </p>
        </div>

        {/* Right Column: Auto-Cycling 3-Tab Deliverable Preview Card */}
        <Reveal variant="card" className="deliv-right">
          <div
            className="deliv-card"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="deliv-card-head">
              <div className="deliv-card-meta">
                <span className="deliv-preview-tag">
                  ILLUSTRATIVE DELIVERABLE FORMAT PREVIEW
                </span>
                <span className="deliv-csi-label">CSI-Structured Layout</span>
              </div>
              <h3>Review Our Construction Estimate Samples</h3>
              <p>
                Understanding the format and level of detail in an estimating
                deliverable can help you decide which service is appropriate for
                your project.
              </p>
            </div>

            {/* 3-Tab Bar with Running Orange Progress Line */}
            <div
              className="deliv-tabs"
              role="tablist"
              aria-label="Estimate sample formats"
            >
              {SAMPLE_TABS.map((tab, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`deliv-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`deliv-panel-${tab.id}`}
                    className={`deliv-tab${isActive ? " is-active" : ""}${
                      paused ? " is-paused" : ""
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span>{tab.label}</span>
                    <span className="deliv-tab-track" aria-hidden="true">
                      <span
                        key={isActive ? `bar-${tab.id}-${activeIndex}` : tab.id}
                        className="deliv-tab-fill"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Animated Tab Panel */}
            <div
              key={activeTab.id}
              role="tabpanel"
              id={`deliv-panel-${activeTab.id}`}
              aria-labelledby={`deliv-tab-${activeTab.id}`}
              className="deliv-panel"
            >
              <div className="deliv-format-bar">
                <span>{activeTab.format}</span>
                <span>{activeTab.valuesNote}</span>
              </div>

              <div className="deliv-table-wrap">
                <table className="deliv-table">
                  <thead>
                    <tr>
                      {activeTab.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeTab.rows.map((row, rowIdx) => (
                      <tr
                        key={row[0] + row[1]}
                        style={{ animationDelay: `${rowIdx * 65}ms` }}
                      >
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={
                              cellIdx === 0
                                ? "col-code"
                                : cellIdx === 1
                                  ? "col-desc"
                                  : cellIdx === row.length - 1
                                    ? "col-total"
                                    : "col-num"
                            }
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={5} className="tfoot-label">
                        {activeTab.footerLabel}
                      </td>
                      <td className="tfoot-total">{activeTab.footerValue}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <ul className="deliv-tags" aria-label="Available sample types">
                {SAMPLE_TAGS.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className="deliv-pack-box">
                <p>
                  <strong>Sample Deliverable Pack:</strong> Request genuine
                  redacted sample files tailored to your trade or project
                  category.
                </p>
                <MagneticButton fill="dark">
                  <a className="deliv-pack-btn" href={sampleHref}>
                    View Estimating Samples
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
