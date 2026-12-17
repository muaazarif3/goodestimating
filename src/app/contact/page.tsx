import Link from "next/link";
import { Breadcrumbs, pageMetadata } from "@/lib/seo";
import { business, sampleHref } from "@/content/business";
import { MagneticButton } from "@/components/animation";
export const metadata = pageMetadata(
  "Contact Good Estimating LLC | Discuss Your Project",
  "Contact Good Estimating LLC by email or phone to discuss construction takeoffs, MEP estimates or a project-specific quote.",
  "/contact/",
);
export default function Page() {
  return (
    <>
      <div className="page-hero-band">
        <div className="container">
          <Breadcrumbs label="Contact" path="/contact/" />
        </div>
        <section className="inner-hero container">
          <p className="eyebrow">Let’s talk</p>
          <h1>
            A clear scope starts
            <br />
            <em>with a conversation.</em>
          </h1>
          <p className="lead">
            Share what you’re bidding, the trades you need and your deadline.
            We’ll review the requirements for a project-specific quote.
          </p>
        </section>
      </div>
      <section className="container contact-grid">
        <div>
          <p className="eyebrow">Email your plans</p>
          <a className="contact-link" href={`mailto:${business.email}`}>
            {business.email}
          </a>
          <p>
            Include a document link, project location and the work you need
            estimated.
          </p>
          <p className="eyebrow">Call us</p>
          <a className="contact-link" href={business.tel}>
            {business.phone}
          </a>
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
          <p>
            This is a mailing / virtual address, not a customer-facing or
            walk-in office.
          </p>
          <a className="text-link" href={sampleHref}>
            Request a Sample ↗
          </a>
        </div>
      </section>
      <section className="container contact-next">
        <div>
          <h2>Have a project ready?</h2>
          <p>Use our quote form to put the important details in one email.</p>
        </div>
        <MagneticButton fill="dark">
          <Link className="button" href="/get-a-quote/">
            Request a Quote ↗
          </Link>
        </MagneticButton>
      </section>
    </>
  );
}
