import { ServicePage } from "@/components/service-page";
import { mechanical } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Mechanical Estimating & Takeoff Services | Good Estimating LLC",
  "Mechanical quantity takeoffs and material and labor estimates for HVAC, ductwork, piping and equipment within your agreed project scope.",
  "/mechanical-estimating-services/",
);
export default function Page() {
  return <ServicePage service={mechanical} />;
}
