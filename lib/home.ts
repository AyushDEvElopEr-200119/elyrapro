// Homepage content. Original Elyra copy; edit here rather than in app/page.tsx.
import type { Pair } from "./content";

export const expertise: Pair[] = [
  ["Software development", "Web apps, mobile apps and enterprise platforms, shaped around the problem you need solved."],
  ["Business automation", "Approvals, reports and routine workflows that run on their own, so your team doesn't have to chase them."],
  ["Artificial intelligence", "AI built into your applications and processes wherever it saves time or helps people decide faster."],
  ["System integration", "Your applications, APIs and third-party services connected, so information only has to be entered once."],
];

export const productRows: { title: string; photo: string; href: string; desc: string; points: Pair[] }[] = [
  {
    title: "Business management", photo: "s-erp-software", href: "/business-software/",
    desc: "Run people, finance and operations from connected systems instead of scattered spreadsheets. Take one product or all of them.",
    points: [["ERP", "Finance, operations and stock"], ["HR management", "People, records and processes"], ["Procurement", "Purchasing and inventory"]],
  },
  {
    title: "Workflow automation", photo: "p-hire-developers", href: "/automation/",
    desc: "Clear out the routine work first. Start with the approvals, data handling and messages that take up your team's day.",
    points: [["Workflows", "Tasks that move themselves on"], ["Approvals", "Requests sent to the right person"], ["Communication", "Updates that go out on time"]],
  },
  {
    title: "Digital platforms", photo: "r-cross-platform", href: "/custom-development/",
    desc: "Take more of your business online, whether that means selling, taking bookings or giving customers somewhere to help themselves.",
    points: [["E-commerce", "Online stores and orders"], ["Customer portals", "Self-service accounts"], ["Online booking", "Reservations without the back-and-forth"]],
  },
  {
    title: "Travel technology", photo: "tileCorp", href: "/solutions/",
    desc: "Launch or grow a travel business on booking technology that's already built, under your own brand.",
    points: [["White-label booking", "A platform with your name on it"], ["B2B portals", "Tools for your agent network"], ["Booking engines", "Flights, hotels and corporate travel"]],
  },
];

export const devServices: [href: string, title: string, sub: string][] = [
  ["/custom-development/", "Web applications", "Built around how you work"],
  ["/custom-development/travel-mobile-app-development/", "Mobile apps", "Android & iOS"],
  ["/business-software/", "SaaS & enterprise", "Products and internal platforms"],
  ["/custom-development/custom-travel-portal-development/", "Portals", "For customers and employees"],
  ["/custom-development/booking-engine-development/", "Booking & e-commerce", "Reservations, stores and orders"],
  ["/custom-development/custom-software-integrations/", "Dashboards & APIs", "Your data, connected and visible"],
];

export const automationTabs: Record<string, Pair[]> = {
  Operations: [
    ["Approvals", "Requests go to the right person and move on as soon as they're answered."],
    ["Invoices", "Generate and process invoices without retyping the same details."],
    ["Reports", "The figures you need, prepared and ready when you need them."],
    ["Data entry", "Move information between systems without copying it by hand."],
    ["Team notifications", "Staff hear about what needs their attention, when it needs it."],
    ["Customer follow-ups", "Routine check-ins go out on time, even on a busy week."],
  ],
  "Sales & customers": [
    ["Leads and first replies", "Collect enquiries in one place and answer them straight away."],
    ["Customer onboarding", "Take every new customer through the same steps, with nothing missed."],
    ["Reminders and pipeline", "Prompt the next follow-up and keep your sales pipeline up to date."],
  ],
  Administration: [
    ["Documents", "Keep files organised and easy to find."],
    ["Tasks and scheduling", "Assign work and arrange time without the long email threads."],
    ["Emails and internal reports", "Regular messages and summaries that send themselves."],
  ],
  Marketing: [
    ["Social media", "Plan content in advance and publish it on schedule."],
    ["Campaigns", "Run promotions without managing every step by hand."],
    ["Customer engagement", "Keep in touch with your audience between campaigns."],
  ],
  "Everyday life": [
    ["Household routines", "Let smart home devices handle the things you do every day."],
    ["Reminders", "Bills, appointments and renewals, flagged before they're missed."],
    ["Personal scheduling", "Keep everyday tasks and plans organised in one place."],
  ],
};

export const aiCapabilities: [icon: string, title: string, text: string][] = [
  ["✦", "Customer support", "Assistants that answer customers' questions and help them get support faster."],
  ["▤", "Document processing", "Pull out, organise and process the information held in your documents."],
  ["◎", "Business assistants", "Ask for a report or a piece of company knowledge and get it without digging."],
  ["⌕", "Search & recommendations", "Help people find what's relevant, faster."],
  ["⇄", "AI in your workflows", "Add AI to a business process so fewer steps need a person to step in."],
];

export const marqueeItems = [
  "⇄ APIs", "◇ Third-party software", "◈ Payment gateways", "◎ CRM", "▤ ERP",
  "✉ Communication tools", "☏ WhatsApp", "☁ Cloud applications", "↻ Data sync",
];

export const apiCategories: Pair[] = [
  ["APIs", "New APIs built where you need them, and existing ones connected to your systems."],
  ["Third-party software", "The tools your team already relies on, connected rather than replaced."],
  ["Payment gateways", "Take payments inside your application, with the records kept in step."],
  ["CRM & ERP", "Customer, sales and operational data that agrees across systems."],
  ["Communication", "WhatsApp and other channels connected to your business processes."],
  ["Cloud & data sync", "Cloud-based applications that keep the same information up to date everywhere."],
];

export const industries: { tag: string; title: string; text: string; photo: string; g1: string; g2: string }[] = [
  { tag: "Corporate & enterprise", title: "Bring people, processes and data into one place", text: "ERP, HR management, workflow management and enterprise software.", photo: "d-custom-travel-portal-development", g1: "#14303f", g2: "#6aa9c4" },
  { tag: "Retail & e-commerce", title: "Take orders from checkout to fulfilment with less manual work", text: "Online stores, inventory, payment integrations and automated order management.", photo: "miniApi", g1: "#0a2463", g2: "#4f7fe0" },
  { tag: "Real estate", title: "Turn listings and enquiries into organised follow-up", text: "Property management platforms, listing portals and booking automation.", photo: "carB2B2B", g1: "#2e2a40", g2: "#b6a6e0" },
  { tag: "Education", title: "Spend less time on administration and more on learning", text: "Learning platforms, student management and educational administration.", photo: "carB2B2C", g1: "#23352a", g2: "#9cc79a" },
  { tag: "Professional services", title: "Give clients an easier way to work with you", text: "Customer portals, appointments, document management and process automation.", photo: "t-partnership", g1: "#2b2b3d", g2: "#a2a6d9" },
  { tag: "Travel & hospitality", title: "Sell, book and manage trips and stays online", text: "Booking engines, travel portals, hotel management and corporate travel.", photo: "carOTA", g1: "#0d2d3a", g2: "#62c4d6" },
  { tag: "Startups & entrepreneurs", title: "Go from an idea to a working product", text: "Custom applications, SaaS products, digital platforms and technology advice.", photo: "i-startups", g1: "#3a2a1f", g2: "#e0b48a" },
];

export const whyItems: Pair[] = [
  ["The problem comes first", "We start by understanding the challenge, not by pushing a product."],
  ["An eye for repetition", "If your team does the same thing over and over, we'll ask whether they still need to."],
  ["Modern technology", "We work with current software, integrations and AI, and use them where they earn their place."],
  ["Ready-made or custom", "Start on an existing platform or build from scratch, whichever suits the job."],
  ["Built for results", "Productivity, efficiency and growth are how we judge whether a solution is working."],
  ["One partner", "Development, automation, integration and ongoing support, all from one team."],
];

export const homeSteps: Pair[] = [
  ["Understand", "Your ideas, challenges and requirements"],
  ["Discover", "Where software, integration or automation can help"],
  ["Design", "A solution that fits your goals"],
  ["Develop", "Build, configure and integrate"],
  ["Deliver", "Deploy it and help you put it to work"],
  ["Improve", "Keep finding what to refine and automate next"],
];

export const homeFaq: Pair[] = [
  ["What does Elyra do?", "We develop software, automate business processes, add AI to applications and connect systems. We also offer ready-made platforms, including ERP, HR management and travel technology."],
  ["Do you build custom software?", "Yes. We build web and mobile applications, enterprise systems and digital platforms to your requirements."],
  ["Can you automate the processes we already have?", "Yes. We review how your operations run today, identify the repetitive work and automate it to simplify your workflows."],
  ["Will we have to replace our existing software?", "Not necessarily. Automation can often be added to the applications you already use, through APIs and other integration methods."],
  ["How can AI help my business?", "Common uses include assistants for customers and staff, document processing, smarter search and automated workflows. We'll help you work out where it's useful for you."],
  ["Do you offer ready-made software?", "Yes. We have ready-to-deploy platforms for business management and travel, among others, and can tailor them to how you work."],
  ["Do you work with startups?", "Yes. We work with businesses and entrepreneurs to turn ideas into working digital products."],
  ["How do we get started?", "Contact us and tell us what you want to build, improve or automate. We'll explore the options with you from there."],
];

// ---------- Travel homepage ----------
// The homepage covers travel only. The general software, automation, AI and integration
// content above now lives on the Business Software page.

export const travelExpertise: Pair[] = [
  ["Booking platforms", "Flights, hotels, holidays, buses and cars, sold from one platform with your name on it."],
  ["B2B & B2C portals", "Portals for travellers, agents, sub-agents and corporate clients, each with its own pricing and controls."],
  ["Supplier connectivity", "GDS, LCC, NDC, hotel wholesalers, transfers, insurance and payment gateways, already connected."],
  ["Back-office & CRM", "Bookings, accounting, enquiries and reports in the same system your sales run on."],
];

export const travelRows: { title: string; photo: string; href: string; desc: string; points: Pair[] }[] = [
  {
    title: "Booking platforms", photo: "tileWL", href: "/solutions/white-label-travel-booking-software/",
    desc: "Launch a complete online travel business under your own brand, with live inventory and payments from day one.",
    points: [["White-label booking", "A platform with your name on it"], ["Flights & hotels", "Search, fares, rooms and rates"], ["Holidays", "Packages, departures and pricing"]],
  },
  {
    title: "Travel portals", photo: "tileB2B", href: "/solutions/b2b-travel-portal/",
    desc: "Give every kind of customer the right way to book, from individual travellers to your agent network.",
    points: [["Elyra Go", "B2C: self-service booking for travellers"], ["Elyra Bridge", "B2B & B2B2B: credit, markups and sub-agents"], ["Elyra Shield", "Corporate: policies, approvals and spend"]],
  },
  {
    title: "Travel back-office", photo: "tileAdmin", href: "/solutions/travel-management-software/",
    desc: "Run the business behind the bookings: accounts, supplier payments, your own contracted inventory and customer follow-up.",
    points: [["Travel management", "Accounting and reports"], ["Extranet", "Sell your own fares, hotels and packages"], ["Travel CRM", "Enquiries, quotes and follow-ups"]],
  },
  {
    title: "Custom travel technology", photo: "tileCorp", href: "/custom-development/",
    desc: "When a ready-made platform isn't the right fit, we build the travel website, engine, app or portal you need.",
    points: [["Booking engines", "Built around your inventory"], ["Mobile apps", "Android & iOS for travellers and agents"], ["Integrations", "Connect the systems you already use"]],
  },
];

export const travelMarquee = [
  "✈ Flights & GDS", "▦ Hotels", "◎ Holidays", "⇄ Transfers & activities", "▭ Bus & car",
  "◈ Payment gateways", "☂ Travel insurance", "₹ Recharge & bills",
];

// The six Elyra products, as named in the home hero slider.
export type ElyraProduct = "Shield" | "Bridge" | "Go" | "Horizon" | "Reach" | "Dwell";
export const elyraProducts: Record<ElyraProduct, { kind: string; href: string }> = {
  Shield:  { kind: "Corporate Travel Portal",    href: "/solutions/corporate-travel-software/" },
  Bridge:  { kind: "Business to Business",       href: "/solutions/b2b-travel-portal/" },
  Go:      { kind: "Business to Customer",       href: "/solutions/b2c-travel-portal/" },
  Horizon: { kind: "For DMC",                    href: "/solutions/tour-operator-software/" },
  Reach:   { kind: "Social Media Automation",    href: "/automation/" },
  Dwell:   { kind: "Property Management System", href: "/request-demo/" },
};

export const travelBusinesses: { tag: string; title: string; text: string; photo: string; g1: string; g2: string; products?: ElyraProduct[] }[] = [
  { tag: "Online travel agencies", title: "Sell flights, hotels and holidays online, under your brand", text: "White-label booking, B2C portals, payments and mobile apps.", photo: "carOTA", g1: "#0d2d3a", g2: "#62c4d6", products: ["Go"] },
  { tag: "Travel agents", title: "Online and counter sales in one system", text: "Agency software, CRM and quotes, with your latest deals posted to social media automatically.", photo: "carB2C", g1: "#0a2463", g2: "#4f7fe0", products: ["Go", "Reach"] },
  { tag: "B2B distributors", title: "Run an agent network with credit and markups per level", text: "B2B and B2B2B portals, sub-agents, wallets and reports.", photo: "carB2B2B", g1: "#2e2a40", g2: "#b6a6e0", products: ["Bridge"] },
  { tag: "Tour operators & DMCs", title: "Build itineraries and sell your own inventory", text: "Itinerary builder, departures, costing and extranet.", photo: "carTour", g1: "#23352a", g2: "#9cc79a", products: ["Horizon"] },
  { tag: "Corporate travel", title: "Book within policy, with approvals and spend in view", text: "Corporate booking tool, approvals, GST invoices and MIS.", photo: "carB2E", g1: "#2b2b3d", g2: "#a2a6d9", products: ["Shield"] },
  { tag: "Hotels & stays", title: "Run your property and fill your rooms from one screen", text: "Reservations, rates, housekeeping and guest billing, connected to the channels where guests book.", photo: "d-hotel-api", g1: "#3a2f24", g2: "#d6b48a", products: ["Dwell"] },
  { tag: "Travel startups", title: "Go from an idea to a live travel business", text: "Ready-made platforms or a custom build, with supplier APIs connected.", photo: "i-startups", g1: "#3a2a1f", g2: "#e0b48a" },
];

export const travelWhy: Pair[] = [
  ["Built for travel", "Every platform we offer is made for travel businesses, not adapted from something else."],
  ["Live in weeks", "White-label platforms with suppliers and payments connected, so you can start selling sooner."],
  ["Your brand", "Your name, domain, colours and pricing rules on every page your customers see."],
  ["Ready-made or custom", "Start on an existing platform or build from scratch, whichever suits your business."],
  ["Suppliers connected", "Flights, hotels, transfers, insurance and payments through the APIs you choose."],
  ["One partner", "Setup, integration, training and ongoing support, all from one team."],
];

export const travelSteps: Pair[] = [
  ["Understand", "Your travel business, markets and suppliers"],
  ["Recommend", "White-label, custom, or a mix of both"],
  ["Configure", "Your brand, pricing rules and payments"],
  ["Integrate", "Flight, hotel and other supplier APIs"],
  ["Launch", "Go live and train your team"],
  ["Grow", "Add products, portals and markets"],
];

export const travelFaq: Pair[] = [
  ["What does Elyra do?", "We build travel booking software: white-label booking platforms, B2C, B2B and corporate portals, travel back-office and CRM, and custom travel websites, engines and apps."],
  ["Which Elyra product is right for my business?", "Elyra Shield is our corporate travel portal (B2E), Elyra Bridge serves B2B agent networks, and Elyra Go lets travellers book direct (B2C). Elyra Horizon is built for DMCs and tour operators, Elyra Reach automates your social media, and Elyra Dwell is our property management system for hotels and stays."],
  ["What is white-label travel booking software?", "A complete booking platform that runs under your brand. You get flights, hotels, holidays and payments without building the technology yourself."],
  ["Which suppliers can you connect?", "GDS, low-cost carriers, NDC, hotel wholesalers, transfers and activities, travel insurance, bus and car rental, and payment gateways, among others."],
  ["Can you build a custom travel portal?", "Yes. We build custom travel websites, booking engines, portals and mobile apps around your inventory and business model."],
  ["How long does it take to launch?", "A white-label platform can go live in a few weeks, depending on the suppliers and payment gateways you need. Custom builds are planned in milestones."],
  ["Do you offer software beyond travel?", "Yes. HRMS, ERP, expense management, automation, AI and integrations are covered under Business Software."],
  ["How do we get started?", "Request a demo and tell us about your travel business. We'll show you the platform and recommend where to start."],
];
