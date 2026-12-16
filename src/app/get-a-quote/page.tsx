import { Breadcrumbs, pageMetadata } from "@/lib/seo";
import { QuoteForm } from "@/components/quote-form";
import { business } from "@/content/business";
export const metadata = pageMetadata(
  "Request a Project Quote | Good Estimating LLC",
  "Share your plans, required trades and bid deadline to request a project-specific construction estimating quote and estimated turnaround time.",
  "/get-a-quote/",
);
export default function Page() {
  return (
    <>
      <div className="page-hero-band">
        <div className="container">
          <Breadcrumbs label="Request a Quote" path="/get-a-quote/" />
        </div>
        <section className="inner-hero container">
          <p className="eyebrow">Tell us what you’re bidding</p>
          <h1>
            Let’s put your plans
            <br />
            <em>in perspective.</em>
          </h1>
          <p className="lead">
            Send your plans to receive a project-specific quote and estimated
            turnaround time.
          </p>
        </section>
      </div>
      <section className="container quote-layout">
        <QuoteForm />
        <aside>
          <h2>A useful starting point</h2>
          <p>
            Include the relevant drawings, specifications, schedules and addenda
            where available.
          </p>
          <p>
            Fees and timing depend on scope of work, complexity of the plans and
            trades required.
          </p>
          <hr />
          <h3>Prefer to email directly?</h3>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <p>
            Send your plans and project details through your email app. No files
            are uploaded through this website.
          </p>
          <a href={business.tel}>{business.phone}</a>
        </aside>
      </section>
    </>
  );
}
