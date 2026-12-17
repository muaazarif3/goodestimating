import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building,
  Building2,
  Compass,
  Factory,
  HardHat,
  Home,
  Landmark,
  Wrench,
} from "lucide-react";
import { MagneticButton, Reveal } from "@/components/animation";

const CLIENT_ROLES = [
  {
    num: "01",
    title: "General contractors",
    description:
      "Price full projects or overflow bids without adding headcount.",
    icon: HardHat,
  },
  {
    num: "02",
    title: "Subcontractors and specialty trades",
    description: "Trade-specific takeoffs and pricing for your scope.",
    icon: Wrench,
  },
  {
    num: "03",
    title: "Builders and developers",
    description:
      "Preliminary and construction-document estimates for budgeting and lenders.",
    icon: Building2,
  },
  {
    num: "04",
    title: "Architects and engineers",
    description:
      "Design-stage cost checks from schematic design through construction documents.",
    icon: Compass,
  },
  {
    num: "05",
    title: "Owners and investors",
    description: "Independent numbers to check bids and budgets.",
    icon: Briefcase,
  },
] as const;

const PROJECT_SECTORS = [
  {
    code: "SEC-01",
    title: "Residential",
    description:
      "Single-family and custom homes, townhomes, multifamily, renovations, and additions.",
    icon: Home,
  },
  {
    code: "SEC-02",
    title: "Commercial",
    description:
      "Offices, retail, restaurants, hotels, mixed-use, banks, medical offices, auto dealerships, and tenant improvements.",
    icon: Building,
  },
  {
    code: "SEC-03",
    title: "Industrial and logistics",
    description:
      "Warehouses, distribution centers, cold storage, manufacturing plants, and data centers.",
    icon: Factory,
  },
  {
    code: "SEC-04",
    title: "Civil and institutional",
    description:
      "Roads and site development, schools, hospitals and clinics, government buildings, parking structures, and places of worship.",
    icon: Landmark,
  },
] as const;

export function WhoWeServe() {
  return (
    <section
      id="who-we-serve"
      className="wws-section"
      aria-labelledby="wws-heading"
    >
      <div className="wws-grid-bg" aria-hidden="true" />
      <div className="wws-glow" aria-hidden="true" />

      <div className="wws-container">
        {/* Top Header */}
        <div className="wws-header">
          <div className="wws-header-left">
            <div className="wws-eyebrow-row">
              <span className="wws-pill-badge">WHO WE SERVE</span>
              <span className="wws-section-index">05 / CLIENTS &amp; SECTORS</span>
            </div>
            <h2 id="wws-heading" className="wws-heading">
              Residential and commercial{" "}
              <span className="wws-accent">construction estimating</span>
            </h2>
          </div>

          <div className="wws-header-cta">
            <MagneticButton fill="dark">
              <Link className="hero-cta-primary" href="/get-a-quote/">
                <span>Get an Estimate for Your Project</span>
                <span className="hero-cta-circle" aria-hidden="true">
                  <ArrowUpRight size={17} strokeWidth={2.4} />
                </span>
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Block 1: Projects we estimate (4-column sector grid) */}
        <div className="wws-block">
          <div className="wws-subhead">
            <span className="wws-sub-num">01 / PROJECT TYPES</span>
            <h3>Projects we estimate</h3>
          </div>

          <Reveal
            variant="card"
            staggerChildren
            className="wws-sectors-grid"
          >
            {PROJECT_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <article key={sector.code} className="wws-sector-card">
                  <div className="wws-card-top">
                    <span className="wws-icon-box" aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="wws-code">{sector.code}</span>
                  </div>
                  <h4>{sector.title}</h4>
                  <p>{sector.description}</p>
                </article>
              );
            })}
          </Reveal>
        </div>

        <div className="wws-divider" aria-hidden="true" />

        {/* Block 2: Who we work with (5-column role grid) */}
        <div className="wws-block">
          <div className="wws-subhead">
            <span className="wws-sub-num">02 / BUILT FOR PROFESSIONALS</span>
            <h3>Who we work with</h3>
          </div>

          <Reveal
            variant="card"
            staggerChildren
            className="wws-roles-grid"
          >
            {CLIENT_ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <article key={role.num} className="wws-role-card">
                  <div className="wws-card-top">
                    <span className="wws-icon-box is-subtle" aria-hidden="true">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span className="wws-code">{role.num}</span>
                  </div>
                  <h4>{role.title}</h4>
                  <p>{role.description}</p>
                </article>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
