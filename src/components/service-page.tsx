import Link from "next/link";
import type { ServiceContent } from "@/content/services";
import { Breadcrumbs } from "@/lib/seo";
import { FAQ, QuoteCTA } from "./shared";
import { MagneticButton } from "@/components/animation";
import { sampleHref } from "@/content/business";
export function ServicePage({ service }: { service: ServiceContent }) {
  return (
    <>
      <div className="page-hero-band">
        <div className="container">
          <Breadcrumbs label={service.name} path={`/${service.slug}/`} />
        </div>
        <section className="inner-hero container">
          <p className="eyebrow">Trade expertise / {service.name}</p>
          <h1>{service.title}</h1>
          <p className="lead">{service.intro}</p>
          <MagneticButton fill="dark">
            <Link className="button" href="/get-a-quote/">
              Request a Project Quote ↗
            </Link>
          </MagneticButton>
        </section>
      </div>
      <section className="scope-section">
        <div className="container split">
          <div>
            <p className="eyebrow">Choose the support you need</p>
            <h2>
              Quantities first.
              <br />
              Costs when you need them.
            </h2>
          </div>
          <div>
            <h3>Mechanical quantity takeoff</h3>
            <p>
              A takeoff measures the mechanical work shown in your supplied
              plans within the agreed boundaries. It gives you quantities to use
              in your own pricing and bid review.
            </p>
            <h3>A priced mechanical estimate</h3>
            <p>
              A priced estimate adds material and labor cost estimates to the
              agreed scope. Tell us which level of support you need so the
              proposed work and fee reflect your project.
            </p>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">Mechanical scope</p>
          <h2>
            The systems.
            <br />
            <em>And the details between.</em>
          </h2>
          <p>
            Each project is different. These items are considered only where
            included in the supplied plans and agreed scope.
          </p>
        </div>
        <div className="scope-grid">
          {service.scopes.map(([title, description], i) => (
            <article key={title}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section container split ruled">
        <div>
          <p className="eyebrow">Before work begins</p>
          <h2>
            A shared understanding
            <br />
            of the work.
          </h2>
          <p>
            We agree the inclusions, exclusions and assumptions before
            proceeding. Identify any areas, systems or bid packages that should
            be separated or left out.
          </p>
        </div>
        <div>
          <h3>What to send</h3>
          <ul className="check-list">
            <li>Relevant mechanical plans and specifications</li>
            <li>Equipment and system schedules</li>
            <li>Available addenda and document revisions</li>
            <li>Project location and required scope</li>
            <li>Bid deadline, where available</li>
          </ul>
          <p>
            The agreed deliverables cover quantities and, when requested,
            material and labor cost breakdowns. Any required organization or
            file format should be discussed during scope confirmation.
          </p>
        </div>
      </section>
      <section className="scope-section">
        <div className="container split">
          <div>
            <p className="eyebrow">Fees & timing</p>
            <h2>Quoted for your project.</h2>
          </div>
          <div>
            <p className="lead">
              Pricing and turnaround depend on scope of work, complexity of the
              plans and trades required.
            </p>
            <p>
              Send your plans to receive a project-specific quote and estimated
              turnaround time. If you have a bid deadline, include it in your
              enquiry so it can be considered before work is agreed.
            </p>
            <a className="text-link" href={sampleHref}>
              Request a Sample ↗
            </a>
          </div>
        </div>
      </section>
      <section className="section container faq-section">
        <div>
          <p className="eyebrow">Mechanical estimating FAQs</p>
          <h2>Clarify the details.</h2>
        </div>
        <FAQ items={service.faqs} />
      </section>
      <QuoteCTA />
    </>
  );
}
