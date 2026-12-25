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
  whatsappNumber: "265887580622",
  whatsappDisplay: "+265 887 580 622",
  mapsUrl: "https://maps.google.com/?q=Lilongwe+Malawi",
  replyWindow: "two working days",
  linkedin: "https://www.linkedin.com/in/brian-thuwala/",
  github: "https://github.com/thuwalabrian",
  founder: "Brian Thuwala",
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

export const serviceClusters = [
  {
    id: "ops-project",
    title: "Ops & Project Support",
    image: "ops",
    titles: ["Administrative and executive support", "Project and operations support"],
  },
  {
    id: "data-reporting",
    title: "Data & Donor Reporting",
    image: "data",
    titles: ["Data management and analytics", "Donor and board reporting"],
  },
  {
    id: "comms-branding",
    title: "Comms & Branding",
    image: "brand",
    titles: ["Communications and documentation", "Branding and marketing"],
  },
  {
    id: "web-systems",
    title: "Web & Systems",
    image: "web",
    titles: ["Website and digital setup", "Systems and process optimisation"],
  },
  {
    id: "training-strategy",
    title: "Training & Strategy",
    image: "training",
    titles: ["Training", "Consulting and strategy"],
  },
  {
    id: "startup-career",
    title: "Startup & Career Support",
    image: "startup",
    titles: ["Business and startup support", "Individual career support"],
  },
] as const;

export type WorkLink = {
  label: string;
  href: string;
};

export type WorkItem = {
  id: string;
  category: string;
  tools: string;
  title: string;
  body: string;
  finding: string;
  links: WorkLink[];
};

export type WorkSection = {
  id: string;
  title: string;
  items: WorkItem[];
};

export const workSections: WorkSection[] = [
  {
    id: "web-mobile",
    title: "Web & Mobile",
    items: [
      {
        id: "fcce",
        category: "Web engineering",
        tools: "FastAPI, PostgreSQL, Docker",
        title: "FC Consulting Engineers Website",
        body: "A modern corporate website built with FastAPI, PostgreSQL/SQLite, Docker, and GitHub Actions CI. It includes interactive project filtering and map pins, spam-protected contact and callback forms with privacy-preserving HMAC IP rate limiting, automated daily PostgreSQL backups, and responsive desktop and mobile UX.",
        finding: "",
        links: [
          {
            label: "GitHub repository",
            href: "https://github.com/thuwalabrian/fcce-site",
          },
        ],
      },
      {
        id: "together",
        category: "Mobile engineering and security",
        tools: "Kotlin, Jetpack Compose, Room",
        title: "Together — Private Couples Android App",
        body: "A native Android app with a zero-server-cost architecture. It uses end-to-end AES-256-GCM encrypted messaging and oplog sync, WebRTC audio and video calling, and an in-app updater, backed by 162 passing core unit tests.",
        finding: "Presented as a case study. The source and release files are private.",
        links: [],
      },
    ],
  },
  {
    id: "platforms",
    title: "Platforms & Systems",
    items: [
      {
        id: "flowtower",
        category: "Platforms and supply chain",
        tools: "FastAPI, Streamlit, PostgreSQL, Redis",
        title: "FlowTower — Digital Logistics Control Tower",
        body: "A full-stack Malawi logistics marketplace and control tower built with FastAPI, Streamlit, PostgreSQL, Redis, and Docker. It connects shippers, operations teams, contractors, and drivers with MWK quoting, Airtel Money and TNM Mpamba payment workflows, real-time shipment tracking, and role-based dashboards.",
        finding: "Presented as a case study. The source is private.",
        links: [],
      },
      {
        id: "t-pedals",
        category: "Systems",
        tools: "Python, PyQt5, SQLite",
        title: "T_Pedals Fleet Management System",
        body: "An offline-first desktop application packaged with PyInstaller and NSIS. It covers fleet and rider management, payment allocation, expense tracking, rider risk and arrears scoring, and operational dashboards.",
        finding: "Built to keep fleet operations usable without a constant connection.",
        links: [],
      },
    ],
  },
  {
    id: "data-research",
    title: "Data & Research",
    items: [
      {
        id: "findex",
        category: "Data",
        tools: "World Bank Findex 2024",
        title: "Malawi Financial Inclusion Analysis",
        body: "Analysis of World Bank Findex 2024 microdata, with open-source MIT-licensed notebooks covering descriptive analysis, barriers, and predictive modelling, plus a live interactive dashboard.",
        finding:
          "Mobile money reaches 47% of adults, compared with 12% for formal banking. Gender, income, and distance drive account ownership.",
        links: [
          {
            label: "Live dashboard",
            href: "https://findex-malawi-dashboard.onrender.com",
          },
          {
            label: "GitHub notebooks",
            href: "https://github.com/thuwalabrian/findex-malawi-analysis",
          },
        ],
      },
      {
        id: "governance",
        category: "Research",
        tools: "2019–2026",
        title: "Perception, Experience and the Paper Trail",
        body: "A Malawi governance and accountability study built from nine analytical notebooks combining Afrobarometer, national budget, corruption-index, and audit data.",
        finding: "",
        links: [
          {
            label: "Zenodo preprint",
            href: "https://doi.org/10.5281/zenodo.23758377",
          },
          {
            label: "OSF open data",
            href: "https://doi.org/10.17605/OSF.IO/C9SZB",
          },
        ],
      },
      {
        id: "subsidy",
        category: "Enterprise data engineering",
        tools: "Offline pipelines, Excel reconciliation",
        title: "FISP Management System — Agricultural Subsidy Data & Reconciliation Suite",
        body: "The FISP Management System handles offline-first data pipelines, serialised register verification, and formula-driven Excel redemption and duplicate-detection workbooks. The suite covers 1.2M+ beneficiary records across 5,500+ farmer organisations, with automated duplicate serial and National ID checks, over-redemption tracking, and audit-ready summaries.",
        finding: "No internal files or private repositories are linked.",
        links: [],
      },
      {
        id: "sales",
        category: "Analysis",
        tools: "ANOVA · 15,000+ transactions",
        title: "Sales Method Optimisation",
        body: "A statistical comparison of email, call, and combined sales approaches for Pens & Printers, using ANOVA across more than 15,000 transactions.",
        finding: "Email delivered $19.40 per minute, about six times more efficient than phone calls.",
        links: [],
      },
    ],
  },
];

export const work: WorkItem[] = workSections.flatMap((section) => section.items);

export const credentials = [
  {
    title: "Education",
    items: [
      "BSc Computer Science, University of the Western Cape",
      "ICT Systems Support, University of Malawi Polytechnic",
      "Systems Support, City & Guilds",
    ],
  },
  {
    title: "Data and AI",
    items: [
      "DataCamp Certified Data Analyst",
      "IBM SkillsBuild Data Analytics",
      "Aspire Institute AI-Integrated Leadership Program (AILP)",
    ],
  },
  {
    title: "Security and risk",
    items: [
      "IBM SkillsBuild Cybersecurity",
      "Security Risk Management Professional – Country (SRMP-C, INSSA)",
    ],
  },
  {
    title: "Leadership and operations",
    items: [
      "CILT (UK) Procurement & Logistics",
      "YALI Regional Leadership Center Southern Africa, Public Management & Governance",
      "Aspire Leaders Program",
      "MEAL Essentials",
    ],
  },
] as const;

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
