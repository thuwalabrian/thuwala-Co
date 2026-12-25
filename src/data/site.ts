export const site = {
  name: "Thuwala Co.",
  legalName: "Thuwala Co.",
  tagline: "Efficiency. Precision. Excellence.",
  description:
    "Thuwala Co. is a Lilongwe practice helping NGOs, startups and businesses get administration, data, brand and operations in order.",
  location: "Lilongwe, Malawi",
  founded: "2021",
  hours: "Monday–Friday, 08:00–17:00",
  email: "thuwalabrian@gmail.com",
  phoneDisplay: "+265 887 580 622",
  phoneHref: "tel:+265887580622",
  whatsappNumber: "265887873006",
  whatsappDisplay: "+265 887 873 006",
  mapsUrl: "https://maps.google.com/?q=Lilongwe+Malawi",
  replyWindow: "two working days",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
] as const;

export const audiences = [
  {
    title: "NGOs and projects",
    body: "Reports, monitoring and evaluation, dashboards and donor-ready documents.",
  },
  {
    title: "Startups and founders",
    body: "Brand, company profile, pitch materials and the setup that a new organisation needs.",
  },
  {
    title: "Businesses and teams",
    body: "Administration support, systems, training and day-to-day operational order.",
  },
] as const;

export const paths = [
  {
    number: "01",
    title: "Ops support",
    body: "Virtual or on-site administration, filing, SOPs, minutes, calendars and project paperwork.",
  },
  {
    number: "02",
    title: "Data and reports",
    body: "ODK and Kobo collection, cleaning, Excel and Power BI dashboards, M&E and donor reporting.",
  },
  {
    number: "03",
    title: "Brand and documents",
    body: "Identity, company profile, proposals, pitch decks, social setup and website basics.",
  },
] as const;

export const principles = [
  {
    title: "Listen first",
    body: "We start with what is stuck, not a long menu of services.",
  },
  {
    title: "Keep the scope tight",
    body: "Clear deliverables, honest timelines, and no theatre around the work.",
  },
  {
    title: "Leave you stronger",
    body: "Templates, systems and training so the work can continue after we step back.",
  },
] as const;

export const services = [
  {
    title: "Administrative and executive support",
    body: "Assistance, reports, meetings, filing and office systems.",
  },
  {
    title: "Project and operations support",
    body: "Proposals, budget files, procurement records and stakeholder coordination.",
  },
  {
    title: "Data management and analytics",
    body: "Field collection, cleaning, dashboards and executive summaries.",
  },
  {
    title: "Donor and board reporting",
    body: "Grant reports, management packs and clear numbers for decision-makers.",
  },
  {
    title: "Communications and documentation",
    body: "Profiles, capability statements, success stories and editing.",
  },
  {
    title: "Branding and marketing",
    body: "Logo systems, materials, social presence and campaigns.",
  },
  {
    title: "Website and digital setup",
    body: "Simple sites, email, Google Business and cloud folders that stay tidy.",
  },
  {
    title: "Business and startup support",
    body: "Registration guidance, plans, company profiles and pitch readiness.",
  },
  {
    title: "Systems and process optimisation",
    body: "Workflows, records, Google Workspace, Notion, Trello and staff handover.",
  },
  {
    title: "Training",
    body: "Administration, proposal writing, data tools, Excel and visualisation.",
  },
  {
    title: "Consulting and strategy",
    body: "Structure, priorities, KPIs and a practical plan for the next year.",
  },
  {
    title: "Individual career support",
    body: "CVs, LinkedIn, portfolios and personal brand materials.",
  },
] as const;

export const work = [
  {
    id: "dashboard",
    category: "Data",
    tools: "Power BI, ODK",
    title: "NGO data dashboards",
    body: "Field collection through ODK, with live insight in Power BI, so reporting can move from weeks of compilation to a working view of the numbers.",
    image: "/images/work/data.jpg",
    alt: "Analyst reviewing maps and charts on dual monitors",
  },
  {
    id: "branding",
    category: "Brand",
    tools: "Identity, profile, social",
    title: "Startup branding packages",
    body: "Logo, cards, company profile and social presence, assembled so a young team can walk into a room looking ready.",
    image: "/images/work/branding.jpg",
    alt: "Brand materials and identity studies laid out on a table",
  },
  {
    id: "reporting",
    category: "Operations",
    tools: "Templates, collection, training",
    title: "Project reporting systems",
    body: "Templates, collection routines and staff training that take the scramble out of regular project reports.",
    image: "/images/work/reporting.jpg",
    alt: "Team reviewing project reporting documents",
  },
  {
    id: "website",
    category: "Systems",
    tools: "Website, CMS, digital setup",
    title: "Website and digital setup",
    body: "Simple, well-structured sites and the surrounding setup — email, folders and content — so an organisation can be found and contacted cleanly.",
    image: "/images/work/website.jpg",
    alt: "Colleagues reviewing a website layout on desktop and laptop",
  },
  {
    id: "training",
    category: "Training",
    tools: "Excel, visualisation",
    title: "Excel and visualisation programmes",
    body: "Practical training for staff, with materials and follow-up rather than a single session that fades by the following week.",
    image: "/images/work/training.jpg",
    alt: "Facilitator leading a staff training session",
  },
  {
    id: "process",
    category: "Operations",
    tools: "Process mapping, SOPs",
    title: "Supply-chain documentation",
    body: "Mapping and rebuilding the paper trail so handovers are clearer, records are findable, and fewer errors travel downstream.",
    image: "/images/work/process.jpg",
    alt: "Operations documents and process notes on a desk",
  },
] as const;

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
