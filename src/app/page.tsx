import Link from "next/link";
import { Blueprint, FAQ, QuoteCTA, Software } from "@/components/shared";
import { sampleHref } from "@/content/business";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Construction Estimating & Takeoff Services | Good Estimating LLC",
  "Detailed construction quantity takeoffs and material and labor cost estimates for US contractors. Mechanical, electrical, plumbing and combined MEP support.",
  "/",
);
const faqs = [
  [
    "What documents should I send?",
    "Share the relevant drawings, specifications, schedules and addenda you have, together with the project location, required trades and bid deadline. We use these to confirm the estimating scope.",
  ],
  [
    "Can you estimate a single trade?",
    "Yes. Request support for mechanical, electrical or plumbing work individually, or discuss a combined MEP scope.",
  ],
  [
    "Do you provide quantities and cost estimates?",
    "Yes. We provide construction quantity takeoffs and material and labor cost estimates. Tell us whether you need quantities, a priced estimate, or both so the quote reflects your needs.",
  ],
  [
    "How are fees and turnaround determined?",
    "Both depend on scope of work, complexity of the plans and trades required. Send your plans to receive a project-specific quote and estimated turnaround time.",
  ],
  [
    "Can I request a sample?",
    "Yes. Email info@goodestimatings.com with the trade you are interested in to request a sample. Real estimate samples will be added to this website when available.",
  ],
] as const;
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              Good Estimating LLC / Built around your bid
            </p>
            <h1>
              Construction Estimating &amp; Takeoff Services{" "}
              <em>for US Contractors</em>
            </h1>
            <p className="lead">
              Detailed quantity takeoffs and material and labor cost estimates,
              with expertise in mechanical, electrical, and plumbing trades.
            </p>
            <div className="actions">
              <Link className="button" href="/get-a-quote/">
                Request a Project Quote <span aria-hidden="true">↗</span>
              </Link>
              <a className="text-link" href="#services">
                Explore Our Services <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="hero-note">
              Your plans. Your scope. A project-specific estimate.
            </p>
          </div>
          <Blueprint />
        </div>
      </section>
      <div className="deliverables container">
        {[
          ["01", "Quantity takeoffs", "Know what the plans call for."],
          [
            "02",
            "Material & labor estimates",
            "Understand the cost behind the scope.",
          ],
          [
            "03",
            "Project-specific approach",
            "Agree the work, fee and timing upfront.",
          ],
        ].map(([n, t, d]) => (
          <div key={n}>
            <span>{n}</span>
            <div>
              <h2>{t}</h2>
              <p>{d}</p>
            </div>
          </div>
        ))}
      </div>
      <section id="services" className="section container">
        <div className="section-heading">
          <p className="eyebrow">Our expertise</p>
          <h2>
            Separate trades.
            <br />
            <em>A coordinated view.</em>
          </h2>
          <p>
            Estimating support for general contractors and subcontractors,
            focused on the systems that make a building work.
          </p>
        </div>
        <div className="service-list">
          {[
            [
              "01",
              "Mechanical",
              "From ductwork and piping to equipment and insulation, a detailed look at the mechanical scope shown in your plans.",
              "/mechanical-estimating-services/",
              "Explore mechanical",
            ],
            [
              "02",
              "Electrical",
              "Quantity takeoffs and material and labor estimates for the electrical work included in your agreed project scope.",
              "/get-a-quote/",
              "Discuss electrical",
            ],
            [
              "03",
              "Plumbing",
              "Understand the quantities and costs for plumbing systems, piping, fixtures and related items where included in the scope.",
              "/get-a-quote/",
              "Discuss plumbing",
            ],
            [
              "04",
              "Combined MEP",
              "Bring mechanical, electrical and plumbing estimating into one agreed engagement, with the required trades clearly defined.",
              "/get-a-quote/",
              "Discuss MEP",
            ],
          ].map(([n, t, d, url, label]) => (
            <article className="service-row" key={n}>
              <span className="service-number">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <a href={url}>
                {label} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="scope-section">
        <div className="container split">
          <div>
            <p className="eyebrow">Beyond a list of quantities</p>
            <h2>
              See what goes
              <br />
              into your estimate.
            </h2>
            <a className="text-link" href={sampleHref}>
              Request a Sample ↗
            </a>
          </div>
          <div>
            <p className="lead">
              A useful estimate starts with a clearly defined scope.
            </p>
            <p>
              We work from your supplied plans and agreed requirements to
              quantify construction work. When a priced estimate is requested,
              material and labor costs add another layer to those quantities.
            </p>
            <p>
              Before work begins, we clarify the trades, documents, inclusions
              and exclusions. That gives you a clear basis for reviewing the
              estimate alongside your bid requirements.
            </p>
            <div className="scope-tags">
              <span>Defined scope</span>
              <span>Measured quantities</span>
              <span>Cost breakdowns</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">How it works</p>
          <h2>
            From plans to
            <br />
            <em>a clear next step.</em>
          </h2>
        </div>
        <div className="steps">
          {[
            [
              "Share your project",
              "Send the plans, required trades, project location and bid deadline. Include specifications and addenda where available.",
            ],
            [
              "Agree the scope",
              "Receive scope confirmation, a project-specific fee and an estimated turnaround time based on the work required.",
            ],
            [
              "Move the estimate forward",
              "Proceed with the agreed estimating work, with quantities and material and labor estimates as specified in your scope.",
            ],
          ].map(([t, d], i) => (
            <div key={t}>
              <span className="step-number">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <Software />
      <section className="coverage container">
        <p className="eyebrow">Project experience</p>
        <h2>Supporting bids across state lines.</h2>
        <p>
          Our work has included projects in Florida, California, Texas, Maine,
          Vermont, and New York. Share your project location so we can review it
          as part of your estimating scope.
        </p>
      </section>
      <section className="section container faq-section">
        <div>
          <p className="eyebrow">A few useful answers</p>
          <h2>
            Before you
            <br />
            <em>send your plans.</em>
          </h2>
        </div>
        <FAQ items={faqs} />
      </section>
      <QuoteCTA />
    </>
  );
}
