import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { NavbarMotion } from "./animation/navbar-motion";
import { MagneticButton } from "./animation/magnetic-button";
import { business, sampleHref } from "@/content/business";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="Good Estimating LLC home">
      <Image
        src="/brand/good-estimating-logo.png"
        alt="Good Estimating LLC"
        width={2400}
        height={1878}
        sizes="(max-width: 600px) 84px, 108px"
        className="brand-logo"
        priority
      />
    </Link>
  );
}

export function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <NavbarMotion>
          <div className="header-bar">
            <Wordmark />
            <DesktopNav />
            <div className="header-actions">
              <a className="header-phone" href={business.tel}>
                <span className="header-phone-icon" aria-hidden="true">
                  <Phone size={16} strokeWidth={2.2} />
                </span>
                <span className="header-phone-text">
                  <span className="header-phone-label">24/7 EXPERT LINE</span>
                  <span className="header-phone-number">{business.phone}</span>
                </span>
              </a>
              <MagneticButton fill="accent">
                <Link className="header-quote-btn" href="/get-a-quote/">
                  <span>Get a Quote</span>
                  <span className="header-quote-circle" aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={2.4} />
                  </span>
                </Link>
              </MagneticButton>
            </div>
            <MobileNav />
          </div>
        </NavbarMotion>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Wordmark />
          <p>
            Construction takeoffs.
            <br />
            Clear scope. Informed bids.
          </p>
        </div>
        <div>
          <h2>Let’s talk about your project</h2>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <a href={business.tel}>{business.phone}</a>
          <a href={sampleHref}>Request a Sample ↗</a>
        </div>
        <div>
          <h2>Mailing Address</h2>
          <address>
            {business.street}
            <br />
            {business.city}
            <br />
            {business.country}
          </address>
          <p className="small">Mailing / virtual address; no walk-in office.</p>
        </div>
      </div>
      <nav
        className="container footer-navigation"
        aria-label="Footer navigation"
      >
        <Link href="/#services">Services</Link>
        <Link href="/mechanical-estimating-services/">
          Mechanical estimating
        </Link>
        <Link href="/#pricing">Project pricing</Link>
        <Link href="/about/">About</Link>
        <Link href="/contact/">Contact</Link>
        <Link href="/get-a-quote/">Request a Quote</Link>
      </nav>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {business.name}
        </span>
        <span>Mechanical · Electrical · Plumbing</span>
      </div>
    </footer>
  );
}

export function QuoteCTA() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">Your next bid starts here</p>
          <h2>
            Bring the plans.
            <br />
            Let’s define the scope.
          </h2>
          <p>
            Send your plans to receive a project-specific quote and estimated
            turnaround time.
          </p>
        </div>
        <MagneticButton fill="dark">
          <Link className="button button-gold" href="/get-a-quote/">
            Request a Project Quote <span aria-hidden="true">↗</span>
          </Link>
        </MagneticButton>
      </div>
    </section>
  );
}

export function FAQ({
  items,
}: {
  items: readonly (readonly [string, string])[];
}) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Software() {
  return (
    <div className="software container">
      <p className="eyebrow">Tools we work with</p>
      <div>
        {business.software.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </div>
  );
}

export function Blueprint() {
  return (
    <div className="blueprint" aria-hidden="true">
      <div className="drawing-label">THE DETAILS MAKE THE DIFFERENCE</div>
      <svg viewBox="0 0 520 430" fill="none">
        <defs>
          <pattern
            id="grid"
            width="26"
            height="26"
            patternUnits="userSpaceOnUse"
          >
            <path d="M26 0H0V26" stroke="currentColor" strokeOpacity=".12" />
          </pattern>
        </defs>
        <rect width="520" height="430" fill="url(#grid)" />
        <g stroke="currentColor" strokeWidth="1.3">
          <path d="M75 90H437V350H75Z M85 100H427V340H85Z M250 100V205H427 M250 265V340 M85 205H175 M215 205H250 M175 205V340 M85 275H175" />
          <path
            d="M250 205v60a60 60 0 0 0 60-60 M175 205h40a40 40 0 0 0-40-40"
            strokeOpacity=".5"
          />
          <path
            d="M48 90V350 M40 90H57 M40 350H57 M75 375H437 M75 367V383 M437 367V383"
            strokeOpacity=".45"
          />
          <path
            d="M112 126h93v40h-93z M285 128h105v42H285z M280 285h100v28H280z"
            strokeOpacity=".5"
          />
        </g>
        <g className="blueprint-route" strokeWidth="3">
          <path d="M122 145H228V235H392 M228 235v73 M327 235v-85" />
          <circle className="blueprint-node" cx="122" cy="145" r="7" />
          <circle className="blueprint-node" cx="392" cy="235" r="7" />
          <circle className="blueprint-node" cx="228" cy="308" r="7" />
          <circle className="blueprint-node" cx="327" cy="150" r="7" />
        </g>
        <g stroke="currentColor" strokeOpacity=".5">
          <circle cx="460" cy="54" r="16" />
          <path d="M460 33v42 M439 54h42" />
        </g>
      </svg>
      <div className="drawing-footer">
        <span>QUANTITY / SCOPE / COST</span>
        <span>MEP</span>
      </div>
    </div>
  );
}
