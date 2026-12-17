import { business } from "./business";

export interface ServiceShowcaseItem {
  code: string;
  number: string;
  badge: string;
  title: string;
  description: string;
  tags: readonly [string, string, string];
  turnaround: string;
  deliverable: string;
  href: string;
  icon: "ruler" | "calculator" | "clock" | "map-pin" | "layers" | "users";
  image: string;
  alt: string;
  hotspots: readonly {
    label: string;
    top: string;
    left: string;
    align: "left" | "right";
  }[];
}

export const estimatingServices: readonly ServiceShowcaseItem[] = [
  {
    code: "ES-01",
    number: "01",
    badge: "MOST REQUESTED",
    title: "Quantity Takeoffs",
    description:
      "Measured quantities for the agreed scope, based on the drawings and project information you provide. A clear starting point when you plan to handle pricing yourself.",
    tags: ["CSI Div 01–48", "Color-Coded Plans", "Excel Takeoff"],
    turnaround: "24–48 hrs",
    deliverable: "Excel + PDF",
    href: "/get-a-quote/",
    icon: "ruler",
    image: "/images/service-01-takeoffs.jpg",
    alt: "Construction blueprints with highlighted quantity takeoffs and digital measurement software",
    hotspots: [
      { label: "Digital Plan Scaling", top: "24%", left: "58%", align: "left" },
      { label: "Highlighted Quantities", top: "54%", left: "34%", align: "right" },
      { label: "CSI Division Grouping", top: "76%", left: "64%", align: "left" },
    ],
  },
  {
    code: "ES-02",
    number: "02",
    badge: "PRICED SCOPE",
    title: "Cost Estimating",
    description:
      "Detailed construction cost estimates pairing measured quantities with current material and labor pricing, wastage allowances, and clear CSI line-item breakdowns.",
    tags: ["Material Pricing", "Wastage Factors", "CSI Breakdown"],
    turnaround: "24–48 hrs",
    deliverable: "Priced BOQ",
    href: "/get-a-quote/",
    icon: "calculator",
    image: "/images/service-02-cost.jpg",
    alt: "Construction cost estimate spreadsheet, material pricing sheets, calculator, and drawings",
    hotspots: [
      { label: "CSI Cost Spreadsheet", top: "28%", left: "52%", align: "left" },
      { label: "Material Unit Rates", top: "56%", left: "32%", align: "right" },
      { label: "Line-Item Totals", top: "78%", left: "62%", align: "left" },
    ],
  },
  {
    code: "ES-03",
    number: "03",
    badge: "MAN-HOURS",
    title: "Labor-Hour Estimating",
    description:
      "Trade-specific man-hour calculations and crew productivity analysis built around your project conditions so you can schedule crews and protect labor margins.",
    tags: ["Man-Hour Tables", "Crew Productivity", "Trade Wage Rates"],
    turnaround: "24–48 hrs",
    deliverable: "Labor Sheet",
    href: "/get-a-quote/",
    icon: "clock",
    image: "/images/service-03-labor.jpg",
    alt: "Commercial construction workers with man-hour labor calculation and crew productivity sheet",
    hotspots: [
      { label: "Crew Productivity", top: "26%", left: "56%", align: "left" },
      { label: "Unit Labor Hours", top: "58%", left: "36%", align: "right" },
      { label: "Trade Wage Basis", top: "79%", left: "60%", align: "left" },
    ],
  },
  {
    code: "ES-04",
    number: "04",
    badge: "BID READY",
    title: "Final Bid / Local Pricing",
    description:
      "Bid-ready proposals priced with localized U.S. ZIP-code labor and material rates, vendor-aligned allowances, and a second-estimator review before submission.",
    tags: ["ZIP-Code Rates", "Bid Summary", "2nd QA Review"],
    turnaround: "24–48 hrs",
    deliverable: "Bid Package",
    href: "/get-a-quote/",
    icon: "map-pin",
    image: "/images/service-04-bid.jpg",
    alt: "Construction bid proposal documents, regional pricing breakdown, and U.S. cost index summary",
    hotspots: [
      { label: "Regional ZIP Pricing", top: "27%", left: "54%", align: "left" },
      { label: "Bid-Ready Summary", top: "55%", left: "34%", align: "right" },
      { label: "Inclusions & Exclusions", top: "77%", left: "62%", align: "left" },
    ],
  },
  {
    code: "ES-05",
    number: "05",
    badge: "EARLY STAGE",
    title: "Budget / Preliminary Estimates",
    description:
      "Early-stage schematic and design-development cost plans that help developers and GCs validate feasibility, compare options, and control budgets before final drawings.",
    tags: ["Conceptual Budget", "Sq. Ft. Benchmarks", "Value Options"],
    turnaround: "48 hrs",
    deliverable: "Budget Plan",
    href: "/get-a-quote/",
    icon: "layers",
    image: "/images/service-05-budget.jpg",
    alt: "Preliminary architectural floor plans and conceptual construction project budget breakdown",
    hotspots: [
      { label: "Schematic Drawings", top: "28%", left: "36%", align: "right" },
      { label: "Budget Allocation", top: "52%", left: "62%", align: "left" },
      { label: "Cost / SF Benchmarks", top: "78%", left: "44%", align: "right" },
    ],
  },
  {
    code: "ES-06",
    number: "06",
    badge: "DEDICATED TEAM",
    title: "Ongoing Estimating Support",
    description:
      "An on-demand estimating desk for contractors bidding multiple projects every month — scale your bid volume without the overhead of hiring full-time in-house staff.",
    tags: ["Dedicated Desk", "Addenda Updates", "Multi-Bid Support"],
    turnaround: "Priority",
    deliverable: "Full Pipeline",
    href: "/get-a-quote/",
    icon: "users",
    image: "/images/service-06-support.jpg",
    alt: "Two construction estimators collaborating at a dual-monitor workstation with CAD plans",
    hotspots: [
      { label: "Dedicated Estimators", top: "25%", left: "56%", align: "left" },
      { label: "Dual-Monitor CAD QA", top: "54%", left: "35%", align: "right" },
      { label: "Ongoing Addenda Sync", top: "77%", left: "63%", align: "left" },
    ],
  },
];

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
export interface TradeShowcaseItem {
  division: string;
  name: string;
  description: string;
  href: string;
  image: string;
  alt: string;
}

export const csiTrades: readonly TradeShowcaseItem[] = [
  {
    division: "DIV 31–33",
    name: "Sitework & Earthwork",
    description:
      "Grading, excavation, cut and fill, paving, site drainage, and site utilities.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-01-sitework.svg",
    alt: "Excavator grading sitework, cut and fill slopes, and underground site utilities",
  },
  {
    division: "DIV 03",
    name: "Concrete",
    description:
      "Concrete takeoffs for footings, foundations, slabs, walls, columns, formwork, and rebar.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-02-concrete.svg",
    alt: "Commercial concrete foundation slab, footings, formwork, and steel rebar grid",
  },
  {
    division: "DIV 04",
    name: "Masonry",
    description:
      "Brick, CMU block, stone, veneer, mortar, and reinforcement.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-03-masonry.svg",
    alt: "Architectural masonry CMU block and brick running bond elevation with reinforcement",
  },
  {
    division: "DIV 05",
    name: "Metals",
    description:
      "Steel takeoffs for structural steel, joists, metal deck, stairs, railings, and misc. metals.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-04-metals.svg",
    alt: "Structural steel I-beams, open-web joists, and metal deck framing",
  },
  {
    division: "DIV 06",
    name: "Wood, Framing & Millwork",
    description:
      "Lumber and framing takeoffs for walls, floors, roof trusses, sheathing, trim, and casework.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-05-wood.svg",
    alt: "Wood framing wall studs, roof trusses, engineered lumber, and sheathing",
  },
  {
    division: "DIV 07",
    name: "Roofing, Insulation & Waterproofing",
    description:
      "Roofing, insulation, waterproofing, siding, sealants, firestopping, and fireproofing.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-06-roofing.svg",
    alt: "Commercial roofing rigid insulation boards and TPO waterproofing membrane assembly",
  },
  {
    division: "DIV 08",
    name: "Doors, Windows & Glazing",
    description:
      "Doors, frames, hardware, windows, storefronts, curtain wall, and glass.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-07-glazing.svg",
    alt: "Commercial storefront glazing, aluminum curtain wall mullions, and architectural doors",
  },
  {
    division: "DIV 09",
    name: "Drywall & Finishes",
    description:
      "Drywall takeoffs plus metal studs, ceilings, flooring, tile, and paint.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-08-drywall.svg",
    alt: "Metal stud partition framing, gypsum drywall sheets, and acoustic ceiling grid",
  },
  {
    division: "DIV 21",
    name: "Fire Sprinklers",
    description:
      "Fire sprinkler systems, standpipes, and fire pumps.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-09-fire.svg",
    alt: "Commercial red fire sprinkler standpipe headers, risers, and overhead branch piping",
  },
  {
    division: "DIV 22",
    name: "Plumbing",
    description:
      "Plumbing estimates for domestic water, waste and vent, storm drainage, fixtures, and water heaters.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-10-plumbing.svg",
    alt: "Commercial plumbing domestic water, waste and vent risers, and water heater schematic",
  },
  {
    division: "DIV 23",
    name: "HVAC & Mechanical",
    description:
      "Ductwork, HVAC equipment, fittings, mechanical piping, insulation, and controls.",
    href: "/mechanical-estimating-services/",
    image: "/images/trades/trade-11-hvac.svg",
    alt: "Commercial HVAC air handling unit, supply ductwork, and ceiling diffuser layout",
  },
  {
    division: "DIV 26",
    name: "Electrical",
    description:
      "Conduit, wiring, switchgear, panels, lighting fixtures, devices, and low-voltage systems.",
    href: "/get-a-quote/",
    image: "/images/trades/trade-12-electrical.svg",
    alt: "Commercial electrical switchgear panels, EMT conduit feeders, and lighting circuits",
  },
];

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
