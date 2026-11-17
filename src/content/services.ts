export type ServiceContent = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  scopes: readonly (readonly [string, string])[];
  faqs: readonly (readonly [string, string])[];
};
export const mechanical: ServiceContent = {
  slug: "mechanical-estimating-services",
  name: "Mechanical estimating",
  title: "Mechanical Estimating & Takeoff Services",
  intro:
    "A detailed view of your mechanical scope, from measured quantities to material and labor costs. Built around the plans you provide and the work you need to price.",
  scopes: [
    [
      "Ductwork & air distribution",
      "HVAC takeoff and ductwork takeoff can cover ducts, fittings and related accessories identified in the supplied drawings and agreed scope.",
    ],
    [
      "Mechanical piping",
      "Quantities for specified mechanical piping, fittings and accessories, with system boundaries established before estimating begins.",
    ],
    [
      "Equipment",
      "Mechanical equipment shown in the relevant plans and schedules, considered within the required estimating scope.",
    ],
    [
      "Insulation & associated items",
      "Duct and pipe insulation and other related items where called for in the supplied documents and included in the agreement.",
    ],
  ],
  faqs: [
    [
      "Can I request an HVAC or ductwork takeoff only?",
      "Yes. A mechanical quantity takeoff can focus on HVAC or ductwork rather than the full mechanical scope. Identify the systems and areas you need included when you send your plans.",
    ],
    [
      "Are all mechanical systems included automatically?",
      "No. Ductwork, piping, equipment, insulation, fittings and accessories are included only where supported by the supplied documents and agreed scope. We clarify the boundaries before work begins.",
    ],
    [
      "What if drawings or specifications are incomplete?",
      "Share the documents you have and identify any known gaps. Missing information, assumptions and exclusions need to be discussed as part of scope agreement; changes to the documents may affect the fee and timing.",
    ],
    [
      "Can the takeoff include material and labor costs?",
      "Yes. Request a priced estimate when you need material and labor costs alongside quantities. A quantity-only takeoff does not include pricing unless it is agreed.",
    ],
    [
      "How do addenda affect the estimate?",
      "Send relevant addenda with the initial documents. If new information arrives after the scope is agreed, contact us to review the changes and any effect on the work, fee or estimated turnaround.",
    ],
  ],
};
