export type ProjectIdentity =
  | "ledger"
  | "hud"
  | "receipt"
  | "route"
  | "blueprint";

export type ProjectStatus = "Live" | "Demo" | "In Development";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  kind: "desktop" | "mobile";
}

export interface ProjectFeature {
  title: string;
  detail: string;
}

export interface ProcessStep {
  phase: string;
  summary: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  platform: string;
  status: ProjectStatus;
  identity: ProjectIdentity;
  /** Short professional overview */
  summary: string;
  /** Explicit project purpose */
  purpose: string;
  /** Problem statement */
  problem: string;
  /** Solution implemented */
  solution: string;
  /** Combined brief for compact views */
  problemAndPurpose: string;
  /** Main implemented functionalities (verified only) */
  features: ProjectFeature[];
  pendingVerificationNote?: string;
  /** Technology stack actually verified */
  stack: string[];
  stackPendingNote?: string;
  /** Sanket's personal development contribution */
  contribution: string;
  /** Verified development process steps */
  developmentProcess: ProcessStep[];
  /** Strictly verified URLs only */
  liveUrl: string | null;
  repoUrl: string | null;
  year: string | null;
  role: string;
  /** Real screenshots only */
  screenshots: ProjectScreenshot[];
  /** Exact list of missing screenshots needed when gallery is incomplete */
  neededScreenshots?: string[];
  hasAndroidApp?: boolean;
  androidSummary?: string;
}

/**
 * Strictly the 5 approved projects.
 * Excluded by requirement: Latke Vadevale POS, Smart Movie Ticket Booking System.
 * Hotel Management POS System is strictly generic — no specific hotel/restaurant name anywhere.
 */
export const PROJECTS: Project[] = [
  {
    slug: "guru-sai-suppliers",
    index: "01",
    title: "Guru Sai Suppliers",
    category: "Commercial Industrial Business Website",
    platform: "Web",
    status: "Live",
    identity: "ledger",
    summary:
      "Production business website for Guru Sai Suppliers—an industrial manpower, facility management, logistics, and transportation contractor operating in Pune, Maharashtra.",
    purpose:
      "Establish a credible, high-conversion B2B web presence for an industrial services contractor so manufacturing and logistics buyers can evaluate capabilities and request quotations directly online.",
    problem:
      "Industrial procurement teams had to rely on informal phone-only discovery to verify workforce capacity, sector coverage, and service scope before requesting a commercial quote.",
    solution:
      "Built a structured multi-section commercial website presenting industrial services, six target sectors, downloadable company brochure access, and a Cloudflare Turnstile-protected quotation workflow with direct WhatsApp and call triggers.",
    problemAndPurpose:
      "Replaces informal phone-only discovery with a structured industrial service presentation, downloadable brochure access, and a Turnstile-protected B2B quotation workflow.",
    features: [
      {
        title: "Structured Service & Sector Presentation",
        detail:
          "Dedicated sections covering Facility Management, Logistics & Transportation, Manpower Supply, Operational Execution Lifecycle, and six target industrial sectors (Manufacturing, Automotive, Pharmaceuticals, Engineering, Food, and 3PL Logistics).",
      },
      {
        title: "Quotation & Client Inquiry Workflow",
        detail:
          "Structured quotation form capturing contact details, company name, required service, workforce headcount, shift schedule, and transport or warehouse scope.",
      },
      {
        title: "Spam Protection & Direct Conversion Channels",
        detail:
          "Integrated Cloudflare Turnstile bot verification on the inquiry form alongside downloadable Company Brochure access and persistent WhatsApp, Call, and Get Quote actions.",
      },
      {
        title: "Responsive Navigation & Section Depth Tracking",
        detail:
          "Desktop and mobile responsive layouts with multi-section anchor navigation and a live scroll-depth indicator across the page.",
      },
    ],
    stack: ["Vite", "HTML5", "CSS3", "JavaScript", "Cloudflare Turnstile"],
    contribution:
      "Designed, developed, and deployed the end-to-end responsive business website, service architecture, brochure access, and Turnstile-protected quotation workflow.",
    developmentProcess: [
      {
        phase: "01 · Information Architecture",
        summary:
          "Structured industrial services, target sectors, execution lifecycle, and leadership credentials into a scannable B2B narrative.",
      },
      {
        phase: "02 · Responsive Frontend Build",
        summary:
          "Implemented desktop and mobile layouts bundled with Vite, including section navigation and scroll-depth tracking.",
      },
      {
        phase: "03 · Inquiry Hardening & Launch",
        summary:
          "Wired the quotation intake form with Cloudflare Turnstile verification, brochure access, and direct WhatsApp/call actions, then deployed live at gurusaisuppliers.in.",
      },
    ],
    liveUrl: "https://gurusaisuppliers.in",
    repoUrl: null,
    year: null,
    role: "Web Developer",
    screenshots: [
      {
        src: "/projects/guru-sai-suppliers/home.jpg",
        alt: "Guru Sai Suppliers — live desktop homepage",
        caption: "Live production homepage & workforce overview (Desktop)",
        kind: "desktop",
      },
      {
        src: "/projects/guru-sai-suppliers/services.jpg",
        alt: "Guru Sai Suppliers — services and industries served",
        caption: "Industrial services scope & target sectors (Desktop)",
        kind: "desktop",
      },
      {
        src: "/projects/guru-sai-suppliers/mobile.jpg",
        alt: "Guru Sai Suppliers — mobile responsive layout",
        caption: "Mobile viewport with direct WhatsApp & Quote actions",
        kind: "mobile",
      },
    ],
  },
  {
    slug: "ayush-security-force",
    index: "02",
    title: "Ayush Security Force",
    category: "Security Services Website, Admin Portal & Android App",
    platform: "Web + Admin + Android",
    status: "Demo",
    identity: "hud",
    summary:
      "Full-stack digital platform for a PSARA-licensed security services agency—combining a public website, hardened Supabase backend, internal admin dashboard, and companion Android application.",
    purpose:
      "Unify public security-service inquiries, guard recruitment applications, internal lead administration, and mobile operational workflows under a hardened backend architecture.",
    problem:
      "Security agencies receive both commercial deployment quotes and guard career applications with resumes, creating spam, duplicate-lead, and public database exposure risks if forms write directly to tables.",
    solution:
      "Engineered a single-file responsive website and authenticated admin dashboard backed by a Supabase Edge Function write gateway (rate-limited, deduplicated, honeypot-protected) with PostgreSQL Row-Level Security and signed resume storage, plus a companion Android app.",
    problemAndPurpose:
      "Secures client quotes and guard career applications behind a rate-limited Supabase Edge Function and RLS database, paired with an admin dashboard and companion Android app.",
    features: [
      {
        title: "Security Services Website & Dual Intake Forms",
        detail:
          "Single-file responsive website presenting PSARA-licensed services, 4-step site protection lifecycle (Site Survey, Risk Review, Deployment, 24×7 Supervision), training, and Quote & Career forms with automatic WhatsApp fallback.",
      },
      {
        title: "Hardened Supabase Edge Function API",
        detail:
          "Single public write path (submit/index.ts) enforcing server-side validation, 8 requests/hour per-IP rate limiting, 10-minute duplicate phone suppression, honeypot bot traps, and signed resume upload URLs.",
      },
      {
        title: "Zero-Direct-Write PostgreSQL Security",
        detail:
          "Supabase PostgreSQL schema (inquiries, career_applications, admin_profiles, website_settings) with Row-Level Security (RLS), lead_status enum, automated touch triggers, and a private resume storage bucket.",
      },
      {
        title: "Authenticated Admin Dashboard",
        detail:
          "Dedicated admin portal (admin/index.html) for reviewing client inquiries, tracking career applications, updating lead statuses and internal notes, viewing signed resumes, and managing site settings.",
      },
      {
        title: "Companion Android Application",
        detail:
          "Mobile application companion built for Ayush Security Force operations (verified app-specific screen captures pending upload).",
      },
    ],
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "Supabase (PostgreSQL · RLS · Edge Functions · Storage)",
      "Cloudflare Workers",
      "Android",
    ],
    contribution:
      "Architected and implemented the public website, single-page admin dashboard, hardened Supabase Edge Function & RLS schema, automated security verification tests, Cloudflare Workers config, and companion Android app.",
    developmentProcess: [
      {
        phase: "01 · Database & Security Schema",
        summary:
          "Designed PostgreSQL tables, lead_status enum, RLS policies, private resume bucket, and zero-anonymous-insert rules in Supabase.",
      },
      {
        phase: "02 · Edge Function Gateway",
        summary:
          "Built submit/index.ts to handle validation, 8/hr IP rate limiting, 10-minute phone deduplication, honeypot checks, and signed upload URLs.",
      },
      {
        phase: "03 · Public Site, Admin Portal & Verification",
        summary:
          "Shipped the responsive website, authenticated admin portal, Cloudflare Workers config, automated security remediation tests, and companion Android app.",
      },
    ],
    liveUrl: null,
    repoUrl: "https://github.com/Sanket9130/ayush-security-force",
    year: null,
    role: "Full Stack & Android Developer",
    screenshots: [
      {
        src: "/projects/ayush-security-force/web-home.jpg",
        alt: "Ayush Security Force — website hero and credentials",
        caption: "Public website hero & PSARA credentials (Desktop)",
        kind: "desktop",
      },
      {
        src: "/projects/ayush-security-force/web-services.jpg",
        alt: "Ayush Security Force — 4-step site protection workflow",
        caption: "4-step site protection & supervision lifecycle (Desktop)",
        kind: "desktop",
      },
      {
        src: "/projects/ayush-security-force/admin-portal.jpg",
        alt: "Ayush Security Force — authenticated admin portal login",
        caption: "Authenticated Admin Dashboard sign-in portal",
        kind: "desktop",
      },
      {
        src: "/projects/ayush-security-force/web-mobile.jpg",
        alt: "Ayush Security Force — mobile responsive website",
        caption: "Responsive mobile view with WhatsApp inquiry shortcut",
        kind: "mobile",
      },
    ],
    neededScreenshots: [
      "Android app home / operations screen (public/projects/ayush-security-force/android-1.png)",
      "Authenticated admin inquiry table view (public/projects/ayush-security-force/admin-dashboard.png)",
    ],
    hasAndroidApp: true,
    androidSummary:
      "Companion Android application built alongside the Ayush Security Force web platform, Supabase backend, and admin portal.",
  },
  {
    slug: "hotel-management-pos",
    index: "03",
    title: "Hotel Management POS System",
    category: "General-Purpose Android POS Application",
    platform: "Android",
    status: "In Development",
    identity: "receipt",
    summary:
      "General-purpose Android point-of-sale and hospitality management application engineered for hotel billing, order management, and inventory workflows.",
    purpose:
      "Provide hospitality counters with a dedicated Android POS interface that keeps order taking, billing, and inventory tracking fast and consistent on mobile hardware.",
    problem:
      "Small and mid-sized hospitality counters often rely on slow manual registers or disconnected spreadsheets for billing and stock tracking, leading to order delays and inventory blind spots.",
    solution:
      "Consolidates hospitality order entry, itemized billing, and inventory management into a single general-purpose Android POS application.",
    problemAndPurpose:
      "Consolidates hospitality order entry, itemized billing, and inventory management into a single mobile-first Android POS workflow.",
    features: [
      {
        title: "Hospitality Billing Workflow",
        detail:
          "Structured Android billing flow designed for rapid itemized bill generation during peak hospitality service hours.",
      },
      {
        title: "Order Management",
        detail:
          "Centralized order entry and tracking flow to keep front-desk and service operations synchronized.",
      },
      {
        title: "Inventory & Operations Management",
        detail:
          "Inventory tracking module integrated within the same Android POS application to monitor operational stock.",
      },
    ],
    pendingVerificationNote:
      "Detailed sub-modules (e.g., dashboard analytics, stock alerts, or receipt printing) will be listed once verified directly from the Android project source.",
    stack: ["Android"],
    stackPendingNote:
      "Exact Android language (Kotlin/Java) and database layer to be confirmed from source code.",
    contribution:
      "Designed and developed the Android POS application architecture, billing and order-entry interfaces, and hospitality management workflows.",
    developmentProcess: [
      {
        phase: "01 · Hospitality Workflow Mapping",
        summary:
          "Mapped counter billing, order lifecycle, and inventory tracking requirements for general-purpose hospitality operations.",
      },
      {
        phase: "02 · Android POS Implementation",
        summary:
          "Built core Android billing, order management, and inventory workflows (detailed architecture notes pending source verification).",
      },
    ],
    liveUrl: null,
    repoUrl: null,
    year: null,
    role: "Android Application Developer",
    screenshots: [],
    neededScreenshots: [
      "Android billing screen (public/projects/hotel-management-pos/pos-billing.png)",
      "Android order management screen (public/projects/hotel-management-pos/pos-orders.png)",
      "Android inventory / dashboard screen (public/projects/hotel-management-pos/pos-inventory.png)",
    ],
    hasAndroidApp: true,
    androidSummary:
      "General-purpose Android POS application for hospitality billing, order management, and inventory workflows.",
  },
  {
    slug: "cityride-car-rental",
    index: "04",
    title: "CityRide Car Rental",
    category: "Car Rental Website & Booking Workflow",
    platform: "Web",
    status: "Demo",
    identity: "route",
    summary:
      "Car rental website and vehicle reservation workflow structured around clear fleet browsing and a guided customer booking journey.",
    purpose:
      "Give travelers a clear, self-service web experience to browse available rental vehicles and move cleanly from selection to booking.",
    problem:
      "Travelers comparing rental cars frequently drop off when vehicle options, specifications, and reservation steps are cluttered or hard to navigate on mobile.",
    solution:
      "Structured vehicle listings and reservation inputs into a responsive, step-by-step web booking journey designed for quick comparison and inquiry.",
    problemAndPurpose:
      "Simplifies vehicle discovery and car rental booking into a clear, responsive self-service customer journey.",
    features: [
      {
        title: "Vehicle Listings & Fleet Presentation",
        detail:
          "Organized presentation of available rental vehicles so customers can compare options before starting a reservation.",
      },
      {
        title: "Guided Booking Workflow",
        detail:
          "Step-by-step customer booking experience structured around vehicle selection and rental inquiry/reservation details.",
      },
      {
        title: "Responsive Customer Journey",
        detail:
          "Designed for clear browsing and booking usability across desktop and mobile viewports.",
      },
    ],
    pendingVerificationNote:
      "Specific backend, availability engine, or payment modules will be added once verified from the project repository.",
    stack: [],
    stackPendingNote:
      "Verified frontend/backend stack to be confirmed from project source.",
    contribution:
      "Designed and implemented the car rental storefront, vehicle listing layout, and customer booking workflow.",
    developmentProcess: [
      {
        phase: "01 · Customer Journey Design",
        summary:
          "Structured fleet browsing, vehicle comparison, and reservation steps to minimize friction.",
      },
      {
        phase: "02 · Responsive Web Implementation",
        summary:
          "Built the storefront and booking workflow interfaces for desktop and mobile browsers (additional implementation notes pending source inspection).",
      },
    ],
    liveUrl: null,
    repoUrl: null,
    year: null,
    role: "Web Developer",
    screenshots: [],
    neededScreenshots: [
      "Desktop homepage & hero (public/projects/cityride-car-rental/home.jpg)",
      "Vehicle listings / fleet view (public/projects/cityride-car-rental/fleet.jpg)",
      "Booking workflow screen (public/projects/cityride-car-rental/booking.jpg)",
      "Mobile responsive view (public/projects/cityride-car-rental/mobile.jpg)",
    ],
  },
  {
    slug: "prime-elite",
    index: "05",
    title: "Prime Elite",
    category: "Real Estate Digital Presence",
    platform: "Web",
    status: "Demo",
    identity: "blueprint",
    summary:
      "Real estate digital presence crafted to present residential and commercial properties clearly and generate qualified buyer leads.",
    purpose:
      "Deliver an architectural, high-trust digital showcase for property promotion and direct prospective-buyer lead capture.",
    problem:
      "Prospective real estate buyers judge project credibility within seconds; cluttered or generic listings undermine trust and reduce direct inquiries.",
    solution:
      "Built a structured real estate web presence emphasizing clear property presentation, brand hierarchy, and direct buyer inquiry pathways.",
    problemAndPurpose:
      "Combines structured architectural property presentation with frictionless buyer lead generation.",
    features: [
      {
        title: "Property Showcase & Visual Hierarchy",
        detail:
          "Structured real estate presentation emphasizing property highlights, layout clarity, and brand credibility.",
      },
      {
        title: "Customer Lead Generation Workflow",
        detail:
          "Direct prospective buyer inquiry pathways built to capture high-intent real estate leads.",
      },
      {
        title: "Responsive Digital Presence",
        detail:
          "Consistent property browsing experience across desktop and mobile devices.",
      },
    ],
    pendingVerificationNote:
      "Specific CMS, map integration, or filtering modules will be added once verified from project source.",
    stack: [],
    stackPendingNote:
      "Verified web stack and deployment link to be confirmed from project source.",
    contribution:
      "Built the real estate web interface, property presentation structure, and buyer lead-capture experience.",
    developmentProcess: [
      {
        phase: "01 · Property Narrative & Hierarchy",
        summary:
          "Organized property highlights and inquiry touchpoints around buyer decision flow.",
      },
      {
        phase: "02 · Responsive Interface Build",
        summary:
          "Implemented desktop and mobile property showcase and lead-capture sections (additional source notes pending verification).",
      },
    ],
    liveUrl: null,
    repoUrl: null,
    year: null,
    role: "Web Developer",
    screenshots: [],
    neededScreenshots: [
      "Desktop property hero (public/projects/prime-elite/home.jpg)",
      "Property showcase / listings section (public/projects/prime-elite/properties.jpg)",
      "Lead inquiry form (public/projects/prime-elite/inquiry.jpg)",
      "Mobile responsive view (public/projects/prime-elite/mobile.jpg)",
    ],
  },
];

export const ANDROID_PROJECTS = PROJECTS.filter((p) => p.hasAndroidApp);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
