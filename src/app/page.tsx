import Link from "next/link";
import { FAQ, Software } from "@/components/shared";
import { QuoteForm } from "@/components/quote-form";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { StatsBanner } from "@/components/stats-banner";
import { ServicesShowcase } from "@/components/services-showcase";
import { TradesShowcase } from "@/components/trades-showcase";
import { WhoWeServe } from "@/components/who-we-serve";
import { DeliverablesSection } from "@/components/deliverables-section";
import { MagneticButton, Reveal } from "@/components/animation";
import { business } from "@/content/business";
import {
  processSteps,
  homepageFaqs,
} from "@/content/homepage";
import { JsonLd, pageMetadata } from "@/lib/seo";
import "./homepage.css";

export const metadata = pageMetadata(
  "Construction Estimating & Takeoff Services | Good Estimating LLC",
  "Construction quantity takeoffs and material and labor estimates for US contractors. Share your plans and scope for a project quote from Good Estimating LLC.",
  "/",
);

export default function Home() {
  return (
    <div className="homepage">
      <HeroSection />
      <StatsBanner />
      <AboutSection />
      <ServicesShowcase />
      <TradesShowcase />
      <WhoWeServe />
      <DeliverablesSection />

      <section id="process" className="home-process">
        <div className="container">
          <Reveal variant="fade-up" className="home-heading">
            <p className="eyebrow">From enquiry to delivery</p>
            <h2>How Our Estimating Process Works</h2>
          </Reveal>
          <Reveal as="ol" variant="card" staggerChildren className="process-list">
            {processSteps.map(([title, description], index) => (
              <li key={title}>
                <span className="step-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="pricing" className="section container split home-pricing">
        <Reveal variant="fade-up">
          <p className="eyebrow">Project-specific pricing</p>
          <h2>Estimating Fees Based on Your Project Scope</h2>
          <MagneticButton fill="dark">
            <a className="button" href="#quote">
              Request Project Pricing <span aria-hidden="true">↗</span>
            </a>
          </MagneticButton>
        </Reveal>
        <Reveal variant="fade-up" delay={0.1}>
          <p className="lead">
            Your fee and turnaround depend on the scope of work, drawing
            complexity, and trades you need estimated. Send your project
            information so we can confirm the proposed deliverables, price, and
            delivery schedule.
          </p>
          <h3>What shapes your quote</h3>
          <ul className="fee-factors">
            <li>Scope of work and required trades</li>
            <li>Drawing complexity and available project information</li>
            <li>Quantity-only or priced estimating work</li>
            <li>Requested deliverables and project deadline</li>
          </ul>
        </Reveal>
      </section>

      <section className="home-approach">
        <div className="container split">
          <Reveal variant="fade-up">
            <p className="eyebrow">How we approach the work</p>
            <h2>A Clear Approach to Construction Estimating</h2>
            <Link className="text-link" href="/about/">
              About Good Estimating LLC <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
          <Reveal variant="fade-up" delay={0.1}>
            <p className="lead">
              A useful estimate starts with a shared understanding of the scope.
            </p>
            <p>
              We confirm the work you need estimated, including the required
              trades and relevant boundaries. Quantity-only takeoffs are
              distinguished from estimates that include material and labor
              pricing.
            </p>
            <p>
              Deliverables and timing are agreed before work begins, so you know
              what the estimating engagement covers.
            </p>
          </Reveal>
        </div>
        <Software />
      </section>

      <section className="coverage container">
        <Reveal variant="fade-up">
          <p className="eyebrow">Project experience</p>
          <h2>Supporting Construction Projects Across the USA</h2>
          <p>
            Our experience includes projects in{" "}
            {business.states.slice(0, -1).join(", ")}, and{" "}
            {business.states.at(-1)}. Include your project location when you
            enquire so we can review it as part of your scope.
          </p>
        </Reveal>
      </section>

      <section id="faq" className="section container faq-section">
        <Reveal variant="fade-up">
          <p className="eyebrow">Before you send your plans</p>
          <h2>Questions About Our Estimating Services</h2>
          <p className="small">
            Need to discuss a specific requirement?{" "}
            <Link href="/contact/">Contact us</Link>.
          </p>
        </Reveal>
        <Reveal variant="fade-up" delay={0.08}>
          <FAQ items={homepageFaqs} />
        </Reveal>
      </section>

      <section id="quote" className="home-quote">
        <div className="container home-quote-grid">
          <Reveal variant="fade-up" className="quote-introduction">
            <p className="eyebrow">Your next project</p>
            <h2>Request a Quote for Your Project</h2>
            <p>
              Share your plans, required trades, project location and bid
              deadline. We’ll review the information and confirm the proposed
              deliverables, fee and estimated schedule.
            </p>
            <h3>Prefer to email your plans?</h3>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <p>
              Send your documents or a shareable link through your email
              application.
            </p>
            <a href={business.tel}>{business.phone}</a>
          </Reveal>
          <Reveal variant="card" delay={0.1} className="home-form-panel">
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${business.url}/#website`,
          url: `${business.url}/`,
          name: business.name,
          inLanguage: "en-US",
          publisher: { "@id": `${business.url}/#organization` },
        }}
      />
    </div>
  );
}
