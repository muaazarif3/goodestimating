import Link from "next/link";
import { FAQ, Software } from "@/components/shared";
import { QuoteForm } from "@/components/quote-form";
import { HeroQuoteForm } from "@/components/hero-quote-form";
import { EstimateSheet } from "@/components/estimate-sheet";
import { business, sampleHref } from "@/content/business";
import {
  coreServices,
  priorityTrades,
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
      <section className="hero home-hero">
        <svg
          className="hero-waves"
          viewBox="0 0 1440 720"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-60 440 C 260 560, 560 450, 940 240 C 1160 118, 1340 80, 1520 110 L 1520 760 L -60 760 Z"
            className="hero-wave-1"
          />
          <path
            d="M-60 545 C 280 650, 620 530, 1020 325 C 1220 225, 1360 190, 1520 215 L 1520 760 L -60 760 Z"
            className="hero-wave-2"
          />
          <path
            d="M-60 640 C 340 715, 760 630, 1180 495 C 1320 450, 1420 440, 1520 455 L 1520 760 L -60 760 Z"
            className="hero-wave-3"
          />
        </svg>

        <div className="hero-container hero-grid">
          <div className="hero-copy">
            <h1>
              Construction estimates <em>built for your bid.</em>
            </h1>
            <p className="hero-lead">
              Get detailed cost estimates, material takeoffs, quantity takeoffs,
              and bills of quantities for your next project.
            </p>
            <a className="hero-explore-link" href="#services">
              Explore Estimating Services <span aria-hidden="true">→</span>
            </a>
            <EstimateSheet />
          </div>

          <aside
            className="hero-quote-card"
            aria-labelledby="enquiry-title"
          >
            <h2 id="enquiry-title">Get a Project Quote</h2>
            <p className="hero-quote-sub">
              Tell us what you’re bidding and upload your plans if you have
              them.
            </p>
            <HeroQuoteForm />
          </aside>
        </div>
      </section>

      <div className="capability-strip">
        <ul className="container" aria-label="Estimating capabilities">
          {[
            "Mechanical, Electrical & Plumbing",
            "Quantity Takeoffs",
            "Material & Labor Estimates",
            "Project-Specific Quotes",
          ].map((text) => (
            <li key={text}>
              <span aria-hidden="true">✦</span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <section id="services" className="section container">
        <div className="home-heading">
          <p className="eyebrow">The support you need</p>
          <h2>Construction Estimating Support for Your Project Scope</h2>
          <p>
            Start with the work you need measured or priced. We confirm the
            included trades and deliverables before proceeding.
          </p>
        </div>
        <div className="core-services">
          {coreServices.map((service, index) => (
            <article key={service.title}>
              <span className="service-number">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link className="text-link" href={service.href}>
                {service.link} <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="trades" className="home-trades">
        <div className="container">
          <div className="home-heading">
            <p className="eyebrow">Our priority trades</p>
            <h2>Mechanical, Electrical &amp; Plumbing Estimating</h2>
            <p>
              Each trade is reviewed against your supplied plans and agreed
              scope. Not every project includes every system.
            </p>
          </div>
          <div className="service-list">
            {priorityTrades.map((trade, index) => (
              <article className="service-row" key={trade.name}>
                <span className="service-number">0{index + 1}</span>
                <h3>{trade.name}</h3>
                <p>{trade.description}</p>
                <Link href={trade.href}>
                  {trade.link} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="deliverables"
        className="section container split home-deliverables"
      >
        <div>
          <p className="eyebrow">Quantities, costs &amp; scope</p>
          <h2>Understand What Your Estimate Includes</h2>
          <p>
            Know what you are ordering before the estimating work starts. Your
            quotation defines the deliverables for your project.
          </p>
          <a className="text-link" href={sampleHref}>
            Request a Sample <span aria-hidden="true">↗</span>
          </a>
        </div>
        <dl className="deliverable-list">
          <div>
            <dt>Itemized quantities</dt>
            <dd>
              Measured quantities for the agreed scope, based on the supplied
              project information.
            </dd>
          </div>
          <div>
            <dt>Material &amp; labor pricing</dt>
            <dd>
              Cost estimates where ordered, alongside the quantities included in
              the quotation.
            </dd>
          </div>
          <div>
            <dt>Agreed deliverables &amp; format</dt>
            <dd>
              Deliverables and format are confirmed in the quotation. Tell us
              any specific requirements when you enquire.
            </dd>
          </div>
        </dl>
      </section>

      <section id="process" className="home-process">
        <div className="container">
          <div className="home-heading">
            <p className="eyebrow">From enquiry to delivery</p>
            <h2>How Our Estimating Process Works</h2>
          </div>
          <ol className="process-list">
            {processSteps.map(([title, description], index) => (
              <li key={title}>
                <span className="step-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="section container split home-pricing">
        <div>
          <p className="eyebrow">Project-specific pricing</p>
          <h2>Estimating Fees Based on Your Project Scope</h2>
          <a className="button" href="#quote">
            Request Project Pricing <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div>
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
        </div>
      </section>

      <section className="home-approach">
        <div className="container split">
          <div>
            <p className="eyebrow">How we approach the work</p>
            <h2>A Clear Approach to Construction Estimating</h2>
            <Link className="text-link" href="/about/">
              About Good Estimating LLC <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div>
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
          </div>
        </div>
        <Software />
      </section>

      <section className="coverage container">
        <p className="eyebrow">Project experience</p>
        <h2>Supporting Construction Projects Across the USA</h2>
        <p>
          Our experience includes projects in{" "}
          {business.states.slice(0, -1).join(", ")}, and{" "}
          {business.states.at(-1)}. Include your project location when you
          enquire so we can review it as part of your scope.
        </p>
      </section>

      <section id="faq" className="section container faq-section">
        <div>
          <p className="eyebrow">Before you send your plans</p>
          <h2>Questions About Our Estimating Services</h2>
          <p className="small">
            Need to discuss a specific requirement?{" "}
            <Link href="/contact/">Contact us</Link>.
          </p>
        </div>
        <FAQ items={homepageFaqs} />
      </section>

      <section id="quote" className="home-quote">
        <div className="container home-quote-grid">
          <div className="quote-introduction">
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
          </div>
          <div className="home-form-panel">
            <QuoteForm />
          </div>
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
