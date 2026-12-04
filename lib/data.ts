// VentureScope — sample data ONLY.
// Every company, person, amount, valuation and date in this file is
// fictional and is labelled as sample/demo data wherever it is shown.
// No real company, investor or funding data is used anywhere on this site.

export type FundingRound = {
  type: string; // e.g. "Seed", "Series A"
  amountM: number; // amount in millions of USD
  date: string; // ISO date
  leadInvestor: string; // investor slug
  note: string;
};

export type TeamMember = { name: string; role: string };
export type TimelineEvent = { date: string; event: string };

export type Company = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  industry: string;
  location: string;
  founded: number;
  employees: number;
  stage: string;
  valuationM: number | null; // null = undisclosed
  website: string;
  color: string; // logo tile colour
  initials: string;
  rounds: FundingRound[];
  team: TeamMember[];
  timeline: TimelineEvent[];
};

export type Investor = {
  slug: string;
  name: string;
  kind: string; // "Venture Capital", "Growth Equity", "Seed Fund"
  location: string;
  founded: number;
  focus: string[];
  description: string;
  color: string;
  initials: string;
  portfolio: string[]; // company slugs
};

export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  companySlug: string | null;
};

export const COMPANIES: Company[] = [
  {
    slug: "northbeam-ai",
    name: "Northbeam AI",
    tagline: "Contract copilots for in-house legal teams",
    description:
      "Northbeam AI builds reading and drafting assistants that help in-house legal teams review commercial contracts in minutes instead of days. Its models flag risky clauses, suggest plain-language redlines, and keep a full audit trail of every change a lawyer approves.",
    industry: "Artificial Intelligence",
    location: "San Francisco, CA",
    founded: 2021,
    employees: 84,
    stage: "Series B",
    valuationM: 210,
    website: "northbeam.ai",
    color: "#1D5BD8",
    initials: "NB",
    rounds: [
      { type: "Seed", amountM: 4, date: "2021-09-14", leadInvestor: "copperline-ventures", note: "First round, to build the contract-review prototype." },
      { type: "Series A", amountM: 14, date: "2023-03-02", leadInvestor: "meridian-ventures", note: "To hire the founding go-to-market team." },
      { type: "Series B", amountM: 30, date: "2025-06-18", leadInvestor: "meridian-ventures", note: "To expand into enterprise accounts and add redlining." },
    ],
    team: [
      { name: "Maya Okafor", role: "Co-founder & CEO" },
      { name: "Daniel Reyes", role: "Co-founder & CTO" },
      { name: "Priya Natarajan", role: "Head of Product" },
    ],
    timeline: [
      { date: "2021-04-01", event: "Founded in San Francisco by Maya Okafor and Daniel Reyes." },
      { date: "2021-09-14", event: "Raised a $4M Seed round led by Copperline Ventures." },
      { date: "2022-06-01", event: "Launched the first contract-review copilot for legal teams." },
      { date: "2023-03-02", event: "Raised a $14M Series A led by Meridian Ventures." },
      { date: "2025-06-18", event: "Raised a $30M Series B led by Meridian Ventures." },
    ],
  },
  {
    slug: "ledgerleaf",
    name: "Ledgerleaf",
    tagline: "Treasury automation for mid-market finance teams",
    description:
      "Ledgerleaf automates cash forecasting, payment approvals and bank reconciliation for mid-market finance teams. It connects to a company's banks and accounting tools, then turns scattered balances into one daily cash position the CFO can act on.",
    industry: "Fintech",
    location: "New York, NY",
    founded: 2020,
    employees: 210,
    stage: "Series C",
    valuationM: 480,
    website: "ledgerleaf.com",
    color: "#0E7A5F",
    initials: "LL",
    rounds: [
      { type: "Seed", amountM: 3, date: "2020-11-05", leadInvestor: "copperline-ventures", note: "To build the first cash-forecasting engine." },
      { type: "Series A", amountM: 12, date: "2022-02-10", leadInvestor: "meridian-ventures", note: "To launch bank connections in the US and UK." },
      { type: "Series B", amountM: 31, date: "2023-08-22", leadInvestor: "northpeak-capital", note: "To grow the sales team and add approvals." },
      { type: "Series C", amountM: 50, date: "2025-09-30", leadInvestor: "summit-ridge-capital", note: "To expand into Europe and add multi-entity support." },
    ],
    team: [
      { name: "Sofia Marchetti", role: "Co-founder & CEO" },
      { name: "Tom Alvarez", role: "Co-founder & CTO" },
      { name: "Hannah Kim", role: "Chief Financial Officer" },
    ],
    timeline: [
      { date: "2020-05-01", event: "Founded in New York by Sofia Marchetti and Tom Alvarez." },
      { date: "2020-11-05", event: "Raised a $3M Seed round led by Copperline Ventures." },
      { date: "2022-02-10", event: "Raised a $12M Series A led by Meridian Ventures." },
      { date: "2023-08-22", event: "Raised a $31M Series B led by Northpeak Capital." },
      { date: "2025-09-30", event: "Raised a $50M Series C led by Summit Ridge Capital." },
    ],
  },
  {
    slug: "bloomwell-health",
    name: "Bloomwell Health",
    tagline: "Care coordination for chronic-condition clinics",
    description:
      "Bloomwell Health gives small clinics one shared workspace for patients living with chronic conditions. Care teams track check-ins, medication changes and referrals in one place, and patients get plain-language reminders between visits.",
    industry: "Healthtech",
    location: "Boston, MA",
    founded: 2022,
    employees: 46,
    stage: "Series A",
    valuationM: 72,
    website: "bloomwell.health",
    color: "#C2410C",
    initials: "BH",
    rounds: [
      { type: "Pre-Seed", amountM: 1.5, date: "2022-06-20", leadInvestor: "copperline-ventures", note: "To run pilots with three Boston clinics." },
      { type: "Seed", amountM: 4.5, date: "2023-04-11", leadInvestor: "bluefin-partners", note: "To build the care-team workspace." },
      { type: "Series A", amountM: 12, date: "2025-02-25", leadInvestor: "northpeak-capital", note: "To hire clinical staff and expand in New England." },
    ],
    team: [
      { name: "Dr. Amara Chen", role: "Co-founder & CEO" },
      { name: "Jonas Weber", role: "Co-founder & CTO" },
      { name: "Ruth Adler", role: "Head of Clinical Operations" },
    ],
    timeline: [
      { date: "2022-03-01", event: "Founded in Boston by Dr. Amara Chen and Jonas Weber." },
      { date: "2022-06-20", event: "Raised a $1.5M Pre-Seed round led by Copperline Ventures." },
      { date: "2023-04-11", event: "Raised a $4.5M Seed round led by Bluefin Partners." },
      { date: "2024-01-15", event: "Signed its tenth clinic customer." },
      { date: "2025-02-25", event: "Raised a $12M Series A led by Northpeak Capital." },
    ],
  },
  {
    slug: "terragrid",
    name: "Terragrid",
    tagline: "Battery intelligence for grid-scale storage",
    description:
      "Terragrid software watches grid-scale batteries around the clock, predicting cell wear and deciding when to charge, hold or discharge. Operators use it to stretch battery life and trade power at better prices.",
    industry: "Climate Tech",
    location: "Austin, TX",
    founded: 2019,
    employees: 132,
    stage: "Series B",
    valuationM: 260,
    website: "terragrid.energy",
    color: "#15803D",
    initials: "TG",
    rounds: [
      { type: "Seed", amountM: 5, date: "2019-10-08", leadInvestor: "bluefin-partners", note: "To build the battery-health model." },
      { type: "Series A", amountM: 17, date: "2021-07-19", leadInvestor: "summit-ridge-capital", note: "To deploy with two Texas storage operators." },
      { type: "Series B", amountM: 40, date: "2024-11-12", leadInvestor: "summit-ridge-capital", note: "To expand to California and add energy trading." },
    ],
    team: [
      { name: "Elena Vasquez", role: "Co-founder & CEO" },
      { name: "Marcus Doyle", role: "Co-founder & CTO" },
      { name: "Ingrid Halvorsen", role: "Head of Engineering" },
    ],
    timeline: [
      { date: "2019-02-01", event: "Founded in Austin by Elena Vasquez and Marcus Doyle." },
      { date: "2019-10-08", event: "Raised a $5M Seed round led by Bluefin Partners." },
      { date: "2021-07-19", event: "Raised a $17M Series A led by Summit Ridge Capital." },
      { date: "2023-05-01", event: "Passed 1 GWh of batteries under management." },
      { date: "2024-11-12", event: "Raised a $40M Series B led by Summit Ridge Capital." },
    ],
  },
  {
    slug: "cipherwall",
    name: "Cipherwall",
    tagline: "Identity-aware access for cloud teams",
    description:
      "Cipherwall checks who is asking, from where, and on what device before any cloud resource opens. It replaces standing credentials with short-lived access that expires on its own, so a leaked key stops working within minutes.",
    industry: "Cybersecurity",
    location: "Tel Aviv, Israel",
    founded: 2021,
    employees: 58,
    stage: "Series A",
    valuationM: 95,
    website: "cipherwall.io",
    color: "#7C3AED",
    initials: "CW",
    rounds: [
      { type: "Seed", amountM: 6, date: "2021-12-02", leadInvestor: "meridian-ventures", note: "To build the access broker and first integrations." },
      { type: "Series A", amountM: 15, date: "2024-05-14", leadInvestor: "horizon-growth-partners", note: "To grow the sales team in the US and Europe." },
    ],
    team: [
      { name: "Noa Ben-David", role: "Co-founder & CEO" },
      { name: "Avi Shalev", role: "Co-founder & CTO" },
      { name: "Lena Fischer", role: "Head of Security Research" },
    ],
    timeline: [
      { date: "2021-05-01", event: "Founded in Tel Aviv by Noa Ben-David and Avi Shalev." },
      { date: "2021-12-02", event: "Raised a $6M Seed round led by Meridian Ventures." },
      { date: "2023-02-01", event: "Launched the short-lived access broker." },
      { date: "2024-05-14", event: "Raised a $15M Series A led by Horizon Growth Partners." },
    ],
  },
  {
    slug: "harborly",
    name: "Harborly",
    tagline: "Port scheduling for short-sea shipping",
    description:
      "Harborly helps small ports and short-sea operators plan berths, pilots and tugboats in one shared schedule. It replaces phone calls and spreadsheets with a live plan every stakeholder can see.",
    industry: "Logistics",
    location: "Rotterdam, Netherlands",
    founded: 2023,
    employees: 24,
    stage: "Seed",
    valuationM: null,
    website: "harborly.eu",
    color: "#0369A1",
    initials: "HL",
    rounds: [
      { type: "Pre-Seed", amountM: 1.2, date: "2023-08-17", leadInvestor: "copperline-ventures", note: "To build the scheduling prototype with two ports." },
      { type: "Seed", amountM: 4.3, date: "2025-01-28", leadInvestor: "bluefin-partners", note: "To launch in five Dutch and Belgian ports." },
    ],
    team: [
      { name: "Joris van Dam", role: "Co-founder & CEO" },
      { name: "Sanne Bakker", role: "Co-founder & COO" },
      { name: "Pieter Janssen", role: "Head of Product" },
    ],
    timeline: [
      { date: "2023-03-01", event: "Founded in Rotterdam by Joris van Dam and Sanne Bakker." },
      { date: "2023-08-17", event: "Raised a $1.2M Pre-Seed round led by Copperline Ventures." },
      { date: "2024-06-01", event: "First live deployment at a Rotterdam short-sea terminal." },
      { date: "2025-01-28", event: "Raised a $4.3M Seed round led by Bluefin Partners." },
    ],
  },
  {
    slug: "orbitworks",
    name: "OrbitWorks",
    tagline: "In-orbit servicing for small satellites",
    description:
      "OrbitWorks builds servicing vehicles that refuel, repair and reposition small satellites already in orbit. Operators extend the working life of a satellite instead of replacing it, at a fraction of the launch cost.",
    industry: "Space Tech",
    location: "Los Angeles, CA",
    founded: 2018,
    employees: 310,
    stage: "Series C",
    valuationM: 720,
    website: "orbitworks.space",
    color: "#0F172A",
    initials: "OW",
    rounds: [
      { type: "Seed", amountM: 8, date: "2018-10-23", leadInvestor: "horizon-growth-partners", note: "To build the first servicing demonstrator." },
      { type: "Series A", amountM: 28, date: "2020-06-30", leadInvestor: "northpeak-capital", note: "To fly the first demonstration mission." },
      { type: "Series B", amountM: 44, date: "2022-09-13", leadInvestor: "summit-ridge-capital", note: "To build the second-generation vehicle." },
      { type: "Series C", amountM: 60, date: "2025-04-08", leadInvestor: "summit-ridge-capital", note: "To start commercial servicing flights." },
    ],
    team: [
      { name: "Dr. Katherine Osei", role: "Co-founder & CEO" },
      { name: "Raj Mehta", role: "Co-founder & CTO" },
      { name: "Clara Novak", role: "Chief Operating Officer" },
    ],
    timeline: [
      { date: "2018-01-01", event: "Founded in Los Angeles by Dr. Katherine Osei and Raj Mehta." },
      { date: "2018-10-23", event: "Raised an $8M Seed round led by Horizon Growth Partners." },
      { date: "2020-06-30", event: "Raised a $28M Series A led by Northpeak Capital." },
      { date: "2021-11-01", event: "Completed the first demonstration servicing mission." },
      { date: "2025-04-08", event: "Raised a $60M Series C led by Summit Ridge Capital." },
    ],
  },
  {
    slug: "sproutful",
    name: "Sproutful",
    tagline: "Fermentation-based protein for food brands",
    description:
      "Sproutful ferments fungi into protein ingredients that food brands use in place of animal protein. Its ingredient drops into existing recipes without changing taste or texture, and it is produced in standard fermentation tanks.",
    industry: "Food Tech",
    location: "London, UK",
    founded: 2020,
    employees: 97,
    stage: "Series B",
    valuationM: 180,
    website: "sproutful.co",
    color: "#B45309",
    initials: "SF",
    rounds: [
      { type: "Seed", amountM: 4, date: "2020-12-15", leadInvestor: "bluefin-partners", note: "To build the pilot fermentation line." },
      { type: "Series A", amountM: 13, date: "2022-08-09", leadInvestor: "bluefin-partners", note: "To sign the first food-brand customers." },
      { type: "Series B", amountM: 24, date: "2024-10-01", leadInvestor: "northpeak-capital", note: "To scale production and enter grocery retail." },
    ],
    team: [
      { name: "Eleanor Whitfield", role: "Co-founder & CEO" },
      { name: "Yusuf Adeyemi", role: "Co-founder & CTO" },
      { name: "Greta Lindqvist", role: "Head of Food Science" },
    ],
    timeline: [
      { date: "2020-04-01", event: "Founded in London by Eleanor Whitfield and Yusuf Adeyemi." },
      { date: "2020-12-15", event: "Raised a $4M Seed round led by Bluefin Partners." },
      { date: "2022-08-09", event: "Raised a $13M Series A led by Bluefin Partners." },
      { date: "2023-03-01", event: "First product on shelves with a UK food brand." },
      { date: "2024-10-01", event: "Raised a $24M Series B led by Northpeak Capital." },
    ],
  },
  {
    slug: "learnloop",
    name: "Learnloop",
    tagline: "Tutoring marketplace for K-12 school districts",
    description:
      "Learnloop matches school districts with vetted tutors and tracks every session against the student's learning goals. Districts see attendance, progress and cost in one dashboard, and tutors get steady, scheduled work.",
    industry: "Edtech",
    location: "Toronto, Canada",
    founded: 2022,
    employees: 31,
    stage: "Seed",
    valuationM: null,
    website: "learnloop.ca",
    color: "#DB2777",
    initials: "LL",
    rounds: [
      { type: "Pre-Seed", amountM: 1, date: "2022-09-06", leadInvestor: "copperline-ventures", note: "To pilot with two Ontario school boards." },
      { type: "Seed", amountM: 5, date: "2024-08-20", leadInvestor: "bluefin-partners", note: "To expand across Ontario and add progress tracking." },
    ],
    team: [
      { name: "Aisha Bello", role: "Co-founder & CEO" },
      { name: "Lucas Tremblay", role: "Co-founder & CTO" },
      { name: "Mei Lin", role: "Head of Learning" },
    ],
    timeline: [
      { date: "2022-05-01", event: "Founded in Toronto by Aisha Bello and Lucas Tremblay." },
      { date: "2022-09-06", event: "Raised a $1M Pre-Seed round led by Copperline Ventures." },
      { date: "2023-09-01", event: "First full school year with two districts." },
      { date: "2024-08-20", event: "Raised a $5M Seed round led by Bluefin Partners." },
    ],
  },
  {
    slug: "roboforge",
    name: "RoboForge",
    tagline: "Warehouse picking arms for third-party logistics",
    description:
      "RoboForge builds robotic arms that pick mixed items from warehouse shelves without stopping the line. The arms learn each new product from a single scan, so a warehouse can add a new client without reprogramming anything.",
    industry: "Robotics",
    location: "Pittsburgh, PA",
    founded: 2021,
    employees: 73,
    stage: "Series A",
    valuationM: 110,
    website: "roboforge.ai",
    color: "#4D7C0F",
    initials: "RF",
    rounds: [
      { type: "Seed", amountM: 5, date: "2021-11-16", leadInvestor: "horizon-growth-partners", note: "To build the first picking arm prototype." },
      { type: "Series A", amountM: 19, date: "2024-03-05", leadInvestor: "meridian-ventures", note: "To deploy with three 3PL customers." },
    ],
    team: [
      { name: "Carla Jensen", role: "Co-founder & CEO" },
      { name: "David Osei", role: "Co-founder & CTO" },
      { name: "Tomasz Nowak", role: "Head of Robotics" },
    ],
    timeline: [
      { date: "2021-03-01", event: "Founded in Pittsburgh by Carla Jensen and David Osei." },
      { date: "2021-11-16", event: "Raised a $5M Seed round led by Horizon Growth Partners." },
      { date: "2023-04-01", event: "First commercial deployment in a 3PL warehouse." },
      { date: "2024-03-05", event: "Raised a $19M Series A led by Meridian Ventures." },
    ],
  },
  {
    slug: "genevanta",
    name: "Genevanta",
    tagline: "RNA delivery for rare-disease treatments",
    description:
      "Genevanta designs delivery particles that carry RNA therapies to the tissues where rare-disease treatments need to work. Its platform lets drug developers reuse one delivery system across several programs instead of building a new one each time.",
    industry: "Biotech",
    location: "Cambridge, MA",
    founded: 2019,
    employees: 118,
    stage: "Series B",
    valuationM: 340,
    website: "genevanta.bio",
    color: "#0E7490",
    initials: "GV",
    rounds: [
      { type: "Seed", amountM: 7, date: "2019-12-10", leadInvestor: "northpeak-capital", note: "To validate the delivery platform in the lab." },
      { type: "Series A", amountM: 26, date: "2021-10-26", leadInvestor: "northpeak-capital", note: "To start the first preclinical program." },
      { type: "Series B", amountM: 45, date: "2024-07-02", leadInvestor: "summit-ridge-capital", note: "To take two programs into the clinic." },
    ],
    team: [
      { name: "Dr. Ingrid Sorensen", role: "Co-founder & CEO" },
      { name: "Dr. Felix Almeida", role: "Co-founder & CSO" },
      { name: "Sarah Whitaker", role: "Chief Business Officer" },
    ],
    timeline: [
      { date: "2019-06-01", event: "Founded in Cambridge by Dr. Ingrid Sorensen and Dr. Felix Almeida." },
      { date: "2019-12-10", event: "Raised a $7M Seed round led by Northpeak Capital." },
      { date: "2021-10-26", event: "Raised a $26M Series A led by Northpeak Capital." },
      { date: "2023-08-01", event: "First program entered preclinical studies." },
      { date: "2024-07-02", event: "Raised a $45M Series B led by Summit Ridge Capital." },
    ],
  },
  {
    slug: "paynest",
    name: "Paynest",
    tagline: "Payroll for distributed teams in Southeast Asia",
    description:
      "Paynest runs payroll, tax filings and contractor payments for companies with teams spread across Southeast Asia. One dashboard covers six countries' rules, and employees get paid in local currency on the same day every month.",
    industry: "Fintech",
    location: "Singapore",
    founded: 2024,
    employees: 11,
    stage: "Pre-Seed",
    valuationM: null,
    website: "paynest.sg",
    color: "#BE185D",
    initials: "PN",
    rounds: [
      { type: "Pre-Seed", amountM: 1.2, date: "2024-11-19", leadInvestor: "copperline-ventures", note: "To build payroll for Singapore and Malaysia." },
    ],
    team: [
      { name: "Wei Ling Tan", role: "Co-founder & CEO" },
      { name: "Arjun Patel", role: "Co-founder & CTO" },
    ],
    timeline: [
      { date: "2024-02-01", event: "Founded in Singapore by Wei Ling Tan and Arjun Patel." },
      { date: "2024-11-19", event: "Raised a $1.2M Pre-Seed round led by Copperline Ventures." },
      { date: "2025-06-01", event: "Launched payroll in a third country, Indonesia." },
    ],
  },
];

export const INVESTORS: Investor[] = [
  {
    slug: "meridian-ventures",
    name: "Meridian Ventures",
    kind: "Venture Capital",
    location: "San Francisco, CA",
    founded: 2012,
    focus: ["Artificial Intelligence", "Cybersecurity", "Robotics"],
    description:
      "Meridian Ventures backs early-stage teams building applied AI and infrastructure software. The firm leads seed and Series A rounds and works closely with founders on their first enterprise customers.",
    color: "#1D5BD8",
    initials: "MV",
    portfolio: ["northbeam-ai", "ledgerleaf", "cipherwall", "roboforge"],
  },
  {
    slug: "northpeak-capital",
    name: "Northpeak Capital",
    kind: "Venture Capital",
    location: "New York, NY",
    founded: 2009,
    focus: ["Fintech", "Healthtech", "Biotech"],
    description:
      "Northpeak Capital invests in companies where technology meets regulated industries. The team spends most of its time on fintech, health and life sciences, from Series A through Series C.",
    color: "#0E7A5F",
    initials: "NC",
    portfolio: ["ledgerleaf", "bloomwell-health", "genevanta", "orbitworks", "sproutful"],
  },
  {
    slug: "bluefin-partners",
    name: "Bluefin Partners",
    kind: "Seed Fund",
    location: "London, UK",
    founded: 2016,
    focus: ["Climate Tech", "Food Tech", "Edtech", "Logistics"],
    description:
      "Bluefin Partners is a London seed fund that backs founders working on climate, food and learning. It writes first cheques, helps with early hiring, and follows on when the first customers arrive.",
    color: "#0369A1",
    initials: "BP",
    portfolio: ["bloomwell-health", "terragrid", "harborly", "sproutful", "learnloop"],
  },
  {
    slug: "summit-ridge-capital",
    name: "Summit Ridge Capital",
    kind: "Growth Equity",
    location: "Boston, MA",
    founded: 2007,
    focus: ["Climate Tech", "Space Tech", "Biotech", "Fintech"],
    description:
      "Summit Ridge Capital leads growth rounds for companies that have found product-market fit and need capital to scale. The firm typically leads Series B and C rounds and takes a board seat.",
    color: "#7C3AED",
    initials: "SR",
    portfolio: ["ledgerleaf", "terragrid", "orbitworks", "genevanta"],
  },
  {
    slug: "horizon-growth-partners",
    name: "Horizon Growth Partners",
    kind: "Venture Capital",
    location: "Austin, TX",
    founded: 2014,
    focus: ["Robotics", "Space Tech", "Cybersecurity"],
    description:
      "Horizon Growth Partners invests in deep-tech teams in the American South and West. The firm leads early rounds for robotics, space and security companies and helps founders recruit technical talent.",
    color: "#B45309",
    initials: "HG",
    portfolio: ["cipherwall", "orbitworks", "roboforge"],
  },
  {
    slug: "copperline-ventures",
    name: "Copperline Ventures",
    kind: "Pre-Seed Fund",
    location: "Singapore",
    founded: 2019,
    focus: ["Fintech", "Edtech", "Logistics"],
    description:
      "Copperline Ventures is a pre-seed fund that backs first-time founders across Asia-Pacific and beyond. It writes small first cheques fast, usually within two weeks of meeting a team.",
    color: "#BE185D",
    initials: "CV",
    portfolio: ["northbeam-ai", "ledgerleaf", "bloomwell-health", "harborly", "learnloop", "paynest"],
  },
];

export const NEWS: NewsItem[] = [
  {
    slug: "ledgerleaf-series-c",
    title: "Ledgerleaf closes a $50M Series C to take treasury automation to Europe",
    excerpt:
      "The New York fintech says the round will fund a European launch and multi-entity support for finance teams running several subsidiaries.",
    date: "2025-09-30",
    category: "Funding",
    companySlug: "ledgerleaf",
  },
  {
    slug: "northbeam-series-b",
    title: "Northbeam AI raises $30M to bring contract copilots to enterprise legal teams",
    excerpt:
      "Meridian Ventures led the round as the San Francisco company adds redlining and expands beyond its first legal customers.",
    date: "2025-06-18",
    category: "Funding",
    companySlug: "northbeam-ai",
  },
  {
    slug: "orbitworks-first-service",
    title: "OrbitWorks books its first commercial servicing flights",
    excerpt:
      "After its Series C, the Los Angeles company says it will begin refuelling and repositioning customer satellites in orbit.",
    date: "2025-04-08",
    category: "Company",
    companySlug: "orbitworks",
  },
  {
    slug: "terragrid-gwh-milestone",
    title: "Terragrid passes 1 GWh of batteries under management",
    excerpt:
      "The Austin climate-tech company says its battery-health software now watches more than a gigawatt-hour of grid storage.",
    date: "2023-05-01",
    category: "Milestone",
    companySlug: "terragrid",
  },
  {
    slug: "sproutful-retail",
    title: "Sproutful protein reaches grocery shelves with its first retail partner",
    excerpt:
      "The London food-tech company says its fermentation-based ingredient is now in products sold through a UK grocer.",
    date: "2023-03-01",
    category: "Milestone",
    companySlug: "sproutful",
  },
  {
    slug: "genevanta-clinic",
    title: "Genevanta takes two RNA programs into the clinic",
    excerpt:
      "The Cambridge biotech says its Series B will fund clinical work for two rare-disease programs built on its delivery platform.",
    date: "2024-07-02",
    category: "Funding",
    companySlug: "genevanta",
  },
];

// ---- helpers ----

export function totalFunding(company: Company): number {
  return company.rounds.reduce((sum, r) => sum + r.amountM, 0);
}

export function lastRound(company: Company): FundingRound {
  return [...company.rounds].sort((a, b) => b.date.localeCompare(a.date))[0];
}

export function getCompany(slug: string): Company | undefined {
  return COMPANIES.find((c) => c.slug === slug);
}

export function getInvestor(slug: string): Investor | undefined {
  return INVESTORS.find((i) => i.slug === slug);
}

export function companyInvestors(company: Company): Investor[] {
  const slugs = new Set<string>();
  company.rounds.forEach((r) => {
    slugs.add(r.leadInvestor);
  });
  // Every investor whose portfolio includes this company also counts.
  INVESTORS.forEach((inv) => {
    if (inv.portfolio.includes(company.slug)) slugs.add(inv.slug);
  });
  return [...slugs].map((s) => getInvestor(s)!).filter(Boolean);
}

export type FlatRound = FundingRound & { companySlug: string; companyName: string };

export function allRounds(): FlatRound[] {
  const out: FlatRound[] = [];
  COMPANIES.forEach((c) => {
    c.rounds.forEach((r) => {
      out.push({ ...r, companySlug: c.slug, companyName: c.name });
    });
  });
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

export const INDUSTRIES: string[] = [...new Set(COMPANIES.map((c) => c.industry))].sort();
export const STAGES: string[] = ["Pre-Seed", "Seed", "Series A", "Series B", "Series C"];
export const LOCATIONS: string[] = [...new Set(COMPANIES.map((c) => c.location))].sort();

export function fmtMoney(amountM: number): string {
  if (amountM >= 1000) return `$${(amountM / 1000).toFixed(1)}B`;
  const text = Number.isInteger(amountM) ? String(amountM) : amountM.toFixed(1);
  return `$${text}M`;
}

export function fmtDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function fmtMonth(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}
