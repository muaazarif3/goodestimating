import { business } from "./business";

export const coreServices = [
  {
    title: "Quantity Takeoffs",
    description:
      "Measured quantities for the agreed scope, based on the drawings and project information you provide. A clear starting point when you plan to handle pricing yourself.",
    href: "/get-a-quote/",
    link: "Request a quantity takeoff",
  },
  {
    title: "Material & Labor Cost Estimates",
    description:
      "Quantities with material and labor costs where included in your quotation. Define what needs pricing before the estimating work begins.",
    href: "/get-a-quote/",
    link: "Discuss a priced estimate",
  },
  {
    title: "Single-Trade & Combined MEP Support",
    description:
      "Mechanical, electrical or plumbing estimating for a selected trade, or a combined MEP package with the included scopes agreed upfront.",
    href: "#trades",
    link: "Explore the trades we cover",
  },
] as const;
export const priorityTrades = [
  {
    name: "Mechanical",
    description:
      "Ductwork, equipment, fittings, insulation and mechanical piping where shown in your plans and included in the agreed scope.",
    href: "/mechanical-estimating-services/",
    link: "Explore mechanical estimating",
  },
  {
    name: "Electrical",
    description:
      "Conduit, wiring, fixtures, devices, panels and equipment where identified in the supplied documents and agreed scope.",
    href: "/get-a-quote/",
    link: "Request an electrical quote",
  },
  {
    name: "Plumbing",
    description:
      "Piping, fittings, fixtures and related scheduled equipment within the boundaries of your plans and agreed estimating scope.",
    href: "/get-a-quote/",
    link: "Request a plumbing quote",
  },
  {
    name: "Combined MEP",
    description:
      "Coordinated estimating support for the selected mechanical, electrical and plumbing scopes, with the included trades clearly defined.",
    href: "/get-a-quote/",
    link: "Discuss combined MEP support",
  },
] as const;
export const processSteps = [
  [
    "Share your project",
    "Send drawings, specifications, required trades, project location and bid deadline. Include available addenda so the scope review uses the relevant documents.",
  ],
  [
    "Review your quote",
    "Receive the proposed scope, deliverables, fee and estimated delivery schedule for review before work begins.",
  ],
  [
    "Estimating work begins",
    "The agreed quantity takeoff or priced estimate is prepared from the supplied project information.",
  ],
  [
    "Receive your deliverables",
    "Receive the agreed deliverables in the format confirmed in your quotation.",
  ],
] as const;
export const homepageFaqs = [
  [
    "What information do you need for a quote?",
    "Share your drawings, specifications, required trades, project location and bid deadline. Include available schedules and addenda, and tell us whether you need quantities only or material and labor costs as well.",
  ],
  [
    "Can you estimate a single trade?",
    "Yes. You can request mechanical, electrical or plumbing estimating for a single trade, or a combined MEP package. The included work is confirmed in your quotation.",
  ],
  [
    "Do you provide material and labor costs?",
    "Yes. Material and labor cost estimates are available alongside quantities where ordered. Quantity-only takeoffs and priced estimates are distinct scopes; your quotation confirms which you will receive.",
  ],
  [
    "How much do your services cost?",
    "Fees depend on the scope, drawing complexity, required trades and project requirements. Send your project information so we can review the work and confirm a project-specific price.",
  ],
  [
    "How long will my estimate take?",
    "Turnaround depends on the scope, complexity and project requirements. Include your bid deadline when you enquire; the estimated delivery schedule is confirmed after reviewing the project.",
  ],
  [
    "Which software do you use?",
    `We use ${business.software.slice(0, -1).join(", ")}, and ${business.software.at(-1)}.`,
  ],
  [
    "Can I request a sample?",
    `Yes. Email ${business.email} with the trade you are interested in and request a sample.`,
  ],
  [
    "What should I send if drawings or addenda change?",
    "Send the revised documents so we can review whether the changes affect the agreed scope, fee, or delivery schedule.",
  ],
] as const;
