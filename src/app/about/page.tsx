import Link from "next/link";
import { Breadcrumbs, pageMetadata } from "@/lib/seo";
import { QuoteCTA, Software } from "@/components/shared";
export const metadata = pageMetadata(
  "About Good Estimating LLC | Construction & MEP Estimating",
  "Learn about Good Estimating LLC’s construction takeoff and estimating focus, MEP expertise and project-specific approach for US contractors.",
  "/about/",
);
export default function Page() {
  return (
    <>
      <div className="page-hero-band">
        <div className="container">
          <Breadcrumbs label="About" path="/about/" />
        </div>
        <section className="inner-hero container">
          <p className="eyebrow">About Good Estimating LLC</p>
          <h1>
            Focused on the details
            <br />
            <em>behind your bid.</em>
          </h1>
          <p className="lead">
            We provide construction quantity takeoffs and material and labor cost
            estimates for US contractors, with primary expertise in mechanical,
            electrical and plumbing.
          </p>
        </section>
      </div>
      <section className="scope-section">
        <div className="container split">
          <h2>
            Practical support.
            <br />
            Clearly defined work.
          </h2>
          <div>
            <p>
              Preparing a construction bid means making sense of drawings,
              specifications and the boundaries of your work. Good Estimating
              LLC supports that process with scope-based quantities and cost
              estimates.
            </p>
            <p>
              We work with general contractors and subcontractors who need a
              single trade reviewed or combined MEP estimating support. The
              starting point is always the project: its documents, location,
              required trades and bid deadline.
            </p>
            <p>
              Before estimating begins, we confirm the scope, fee and estimated
              turnaround. Pricing and timing depend on the work required and the
              complexity of the supplied plans.
            </p>
          </div>
        </div>
      </section>
      <section className="section container split">
        <div>
          <p className="eyebrow">Our focus</p>
          <h2>
            Mechanical.
            <br />
            Electrical.
            <br />
            Plumbing.
          </h2>
        </div>
        <div>
          <p className="lead">
            Individual trade detail, with room for combined MEP support.
          </p>
          <p>
            Our project experience includes Florida, California, Texas, Maine,
            Vermont, and New York. We review each new enquiry on its own scope
            and requirements.
          </p>
          <Link className="text-link" href="/mechanical-estimating-services/">
            Explore our mechanical estimating service ↗
          </Link>
        </div>
      </section>
      <Software />
      <QuoteCTA />
    </>
  );
}
