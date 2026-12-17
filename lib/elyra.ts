// The six Elyra products: the "Our Products" menu, the homepage slider and the /products/ pages.
// Keep claims honest: no invented clients, stats, certifications or partners.
import type { Pair, SolutionContent } from "./content";

export type ElyraProduct = {
  slug: string; name: string; kind: string; short: string;
  /** photo names from lib/media.ts */
  image: string; detail: string;
  /** travel booking products also list the supplier integrations */
  booking: boolean;
  /** pre-selected "What do you need?" option in the enquiry form */
  preset: string;
  personas: string;
  setup: Pair[];
  /** the card on the homepage */
  home: { photo: string; desc: string; points: Pair[] };
  content: SolutionContent;
};

const bookingSetup: Pair[] = [
  ["Discovery call", "Your model, markets and must-haves"],
  ["Configuration plan", "Modules, suppliers, pricing rules"],
  ["Branding & setup", "Domain, theme, content"],
  ["Supplier & payment integration", "Your approved accounts"],
  ["Testing & training", "End-to-end checks, team onboarding"],
  ["Go-live & support", "Launch, monitoring, updates"],
];

export const elyraProducts: ElyraProduct[] = [
  {
    slug: "elyra-shield", name: "Elyra Shield", kind: "Corporate Travel Portal", short: "Corporate · B2E",
    home: {
      photo: "d-corporate-travel-software",
      desc: "Give corporate clients one place to book business travel, with their policy and approvals built into every trip.",
      points: [["Travel policies", "Fare limits and rules, checked while booking"], ["Approvals", "Each trip goes to the right manager"], ["Spend reports", "By person, team and cost centre"]],
    },
    image: "s-corporate-travel-software", detail: "d-corporate-travel-software",
    booking: true, preset: "White-label platform",
    personas: "What employees, approvers and finance each get out of the box.",
    setup: [
      ["Discovery call", "Your companies, policies and approvers"],
      ["Policy setup", "Limits, classes, grades and approval chains"],
      ["People & cost centres", "Employees, departments and projects"],
      ["Supplier & payment integration", "Your approved accounts and corporate fares"],
      ["Testing & training", "Trial bookings, approver and finance onboarding"],
      ["Go-live & support", "Launch, monitoring, updates"],
    ],
    content: {
      eyebrow: "Corporate Travel Portal",
      h1: "Elyra Shield:<br />travel spend, under control",
      intro: "Elyra Shield is the portal your corporate clients use to book business travel. Employees see options that fit their policy, managers approve in a tap, and finance knows what was spent before the invoice arrives.",
      meta: "Elyra Shield is a corporate travel portal with travel policies, approval workflows, cost centres, spend reports and consolidated billing.",
      who: ["Travel management companies", "Agencies serving corporate clients", "Companies managing their own travel"],
      modules: [
        ["Policy engine", "Cabin class, fare caps, advance-booking rules and preferred suppliers, checked while people search."],
        ["Approvals", "Route each trip to the right manager by department, grade or trip value."],
        ["Self-booking", "Flights, hotels, cars and transfers booked by employees from one screen."],
        ["Cost centres", "Every booking tagged to a department, project or client from the start."],
        ["Consolidated billing", "One statement per company instead of many separate card payments."],
        ["Traveller visibility", "See who is travelling, where and when, with trip notifications."],
      ],
      features: {
        Employee: ["Results marked in or out of policy", "Reason capture for exceptions", "Saved traveller details", "Itineraries on any device"],
        Manager: ["One-tap approve or decline", "Trip cost and policy status at a glance", "Delegate approvals while away"],
        Finance: ["Spend by person, team and project", "Policy compliance reports", "Consolidated invoices", "Data ready for your accounting system"],
      },
      customize: ["Policies for each company", "Your own approval chains", "SSO sign-in", "HRMS and ERP integration"],
      extras: [{
        title: "A trip through Shield", style: "steps",
        intro: "Control sits inside the booking itself, so nobody has to police it afterwards.",
        items: [
          ["Search", "The employee looks for a flight or hotel and sees what their policy allows."],
          ["Request", "The trip is submitted with its cost centre and reason for travel."],
          ["Approve", "The right manager gets the request and decides."],
          ["Report", "The booking lands in the spend reports and the company's statement."],
        ],
      }],
      faq: [
        ["Can we run several corporate clients on one portal?", "Yes. Each company has its own policies, employees, approvers and billing, and you manage them all from one admin panel."],
        ["What happens when someone books outside the policy?", "You decide. Out-of-policy options can be hidden, shown with a reason required, or sent for extra approval."],
        ["How does Elyra Shield reduce travel spend?", "Fare caps, advance-booking rules and approvals apply before money is spent, and the reports show where it goes. How much you save depends on your current policy and booking habits."],
        ["Can it connect to our HR or finance system?", "Yes, as a custom integration for employee data, cost centres and invoices."],
      ],
      related: ["elyra-bridge", "elyra-go", "elyra-horizon"],
    },
  },
  {
    slug: "elyra-bridge", name: "Elyra Bridge", kind: "Business to Business", short: "B2B · Agents",
    home: {
      photo: "t-partnership",
      desc: "Let your agents book for themselves. Each one gets a login, a credit limit and their own markup on live inventory.",
      points: [["Credit & wallets", "Limits, top-ups and statements"], ["Markups", "By agent, group, product or route"], ["Sub-agents", "Margins at every level"]],
    },
    image: "s-b2b-travel-portal", detail: "d-b2b-travel-portal",
    booking: true, preset: "White-label platform",
    personas: "What your agents, your finance team and your admins get out of the box.",
    setup: bookingSetup,
    content: {
      eyebrow: "Business to Business",
      h1: "Elyra Bridge:<br />one portal for every agent",
      intro: "Elyra Bridge connects you to the agents who sell for you. Give each one a login, a credit limit and a markup, and let them book live flights, hotels and holidays without calling your desk.",
      meta: "Elyra Bridge is a B2B travel portal with agent onboarding, credit limits, wallets, markups, commissions and sub-agent management.",
      who: ["Consolidators and wholesalers", "Host agencies", "DMCs selling through agents", "Distributors with sub-agents"],
      modules: [
        ["Agent onboarding", "Online registration, document checks and approval before the first booking."],
        ["Credit and wallets", "Set limits, accept top-ups and see every balance and statement."],
        ["Markups and commissions", "Rules by agent, group, product, supplier or route."],
        ["Sub-agent levels", "Distributors manage their own agents, with a margin at each level."],
        ["Live inventory", "Flights, hotels and holidays from your connected suppliers in one search."],
        ["Agent reports", "Sales, outstanding balances and commission statements."],
      ],
      features: {
        Agent: ["Net fares with their own markup", "Book on wallet or credit", "Booking queue and amendments", "Invoices and vouchers to download"],
        Finance: ["Deposit reconciliation", "Credit alerts", "Outstanding balance reports", "Commission statements"],
        Admin: ["Agent groups and hierarchy", "Product access per agent", "Supplier priority rules", "Agent performance reports"],
      },
      customize: ["Your own commission model", "Distributor tiers", "Local payment top-ups", "Agent-branded storefronts"],
      extras: [{
        title: "From sign-up to first sale", style: "steps",
        intro: "A new agent can do most of it alone, while you keep the final say.",
        items: [
          ["Register", "The agent applies online and uploads their documents."],
          ["Approve", "Your team reviews the application and assigns a group."],
          ["Fund", "The agent tops up a wallet or receives a credit limit."],
          ["Sell", "They search, add their markup and book for their customer."],
        ],
      }],
      faq: [
        ["Can each agent have a different markup?", "Yes. Set markups and commissions for one agent, a group, or by product, supplier and route."],
        ["What happens when an agent reaches their credit limit?", "New credit bookings stop until they pay or you raise the limit. Alerts let both sides know early."],
        ["Can my agents have their own sub-agents?", "Yes. Distributors can create and manage sub-agents under them, with margins at every level."],
        ["Can we use our own supplier contracts?", "Yes. We connect the suppliers you have agreements with, subject to their API access."],
      ],
      related: ["elyra-go", "elyra-horizon", "elyra-shield"],
    },
  },
  {
    slug: "elyra-go", name: "Elyra Go", kind: "Business to Customer", short: "B2C · Travellers",
    home: {
      photo: "d-white-label-travel-booking-software",
      desc: "A booking site with your name on it, where travellers search, pay and manage their trips without calling you.",
      points: [["Mobile-first booking", "Flights, hotels and holidays"], ["Online payments", "Through your own gateway"], ["My trips", "Tickets, changes and cancellations"]],
    },
    image: "s-b2c-travel-portal", detail: "d-b2c-travel-portal",
    booking: true, preset: "White-label platform",
    personas: "What travellers, your marketers and your own team get out of the box.",
    setup: bookingSetup,
    content: {
      eyebrow: "Business to Customer",
      h1: "Elyra Go:<br />direct bookings, your brand",
      intro: "Elyra Go is a booking site for travellers, carrying your name from the first search to the final voucher. They find a flight, hotel or holiday, pay online and manage the trip themselves.",
      meta: "Elyra Go is a B2C travel booking site under your brand: flights, hotels and holidays with online payments, offers and self-service trips.",
      who: ["Travel agencies going online", "Startups launching an OTA", "Tour operators selling direct"],
      modules: [
        ["Search and compare", "Flights, hotels and holidays with filters, sorting and flexible dates."],
        ["Mobile-first checkout", "A short booking flow designed for phones first."],
        ["Payments", "Your own gateway, with multi-currency checkout and refund handling."],
        ["My trips", "Tickets, vouchers, changes and cancellations in the traveller's account."],
        ["Offers and promo codes", "Campaigns by product, route, date or customer group."],
        ["Content and SEO", "Pages, banners and destination guides your team can edit."],
      ],
      features: {
        Traveler: ["Saved travellers and preferences", "Fare calendar and flexible dates", "E-tickets and reminders", "Self-service cancellations"],
        Marketing: ["Promo codes and banners", "Landing pages for campaigns", "Editable titles and descriptions", "Analytics integration"],
        Admin: ["Markups and service fees", "Booking and refund queues", "Supplier priority", "Sales and margin reports"],
      },
      customize: ["Theme, layout and domain", "Local languages and currencies", "Loyalty and referral programmes", "Android and iOS apps"],
      extras: [{
        title: "The traveller's journey", style: "rail",
        intro: "Each step stays on your site and under your brand.",
        items: [
          ["Search", "One search bar for the products you choose to sell."],
          ["Choose", "Clear prices, photos and rules, so there are fewer surprises later."],
          ["Pay", "Secure online payment through the gateway you select."],
          ["Travel", "Tickets and vouchers by email and in the account."],
        ],
      }],
      faq: [
        ["Will travellers see the Elyra name?", "No. The site runs on your domain with your logo, colours and content."],
        ["Can I start with one product and add more later?", "Yes. You can launch with flights or hotels only, then switch on holidays and other products when you are ready."],
        ["Which payment gateways can I use?", "We integrate the gateway you have an account with, as long as it offers an API."],
        ["Is there a mobile app?", "The site works on every phone. Android and iOS apps can be added as a separate project."],
      ],
      related: ["elyra-bridge", "elyra-reach", "elyra-shield"],
    },
  },
  {
    slug: "elyra-horizon", name: "Elyra Horizon", kind: "For DMC", short: "DMC · Ground handling",
    home: {
      photo: "d-tour-operator-software",
      desc: "Built for DMCs: turn contracts and local knowledge into priced itineraries, then run the trip from the same plan.",
      points: [["Itinerary builder", "Day-by-day plans in one place"], ["Costing", "Net rates, margins and selling price"], ["Operations", "Vouchers, pick-ups, guides and vehicles"]],
    },
    image: "i-dmcs", detail: "d-tour-operator-software",
    booking: true, preset: "White-label platform",
    personas: "What your partners, your operations desk and your owners get out of the box.",
    setup: [
      ["Discovery call", "Your destinations, partners and products"],
      ["Configuration plan", "Package types, seasons, pricing rules"],
      ["Contracts & content", "Hotel, transport and activity rates loaded"],
      ["Integrations", "Suppliers and payments on your accounts"],
      ["Testing & training", "Sample quotes, team onboarding"],
      ["Go-live & support", "Launch, monitoring, updates"],
    ],
    content: {
      eyebrow: "For DMCs",
      h1: "Elyra Horizon:<br />your destination, packaged",
      intro: "Elyra Horizon is made for destination management companies. Keep contracts, itineraries, costing and departures in one system, so a quote goes out while the enquiry is still warm.",
      meta: "Elyra Horizon is DMC software for itineraries, supplier contracts, costing, quotes, departures and ground operations.",
      who: ["Destination management companies", "Inbound tour operators", "Ground handlers", "Group and MICE organisers"],
      modules: [
        ["Itinerary builder", "Day-by-day plans with hotels, transfers, sightseeing and meals."],
        ["Supplier contracts", "Hotel, transport and activity rates with seasons and validity dates."],
        ["Costing and margins", "Net cost, markup and selling price per person, room or group."],
        ["Quotes", "Branded proposals you can revise and resend without starting over."],
        ["Departures", "Fixed dates, allocation and stop-sell for group tours."],
        ["Ground operations", "Vouchers, pick-up lists, and guide and vehicle assignments."],
      ],
      features: {
        Agent: ["Net rates for partner agents", "Branded PDF itineraries", "Quote and booking status", "Vouchers to download"],
        Operations: ["Daily arrivals and transfers", "Guide and vehicle assignment", "Supplier confirmations", "Departure manifests"],
        Owner: ["Margin per package", "Sales by partner and market", "Supplier spend reports", "Role-based staff access"],
      },
      customize: ["Your own package types", "Group and MICE workflows", "Multi-currency pricing", "Supplier logins to update rates"],
      extras: [{
        title: "From enquiry to arrival", style: "steps",
        intro: "One record follows the trip, so sales and operations work from the same plan.",
        items: [
          ["Enquire", "A partner sends dates, group size and interests."],
          ["Build", "Put the itinerary together from contracted services."],
          ["Quote", "Costs and margin are calculated, and the proposal goes out."],
          ["Operate", "Once confirmed, vouchers and daily lists come from the same plan."],
        ],
      }],
      faq: [
        ["Can we quote tailor-made trips as well as fixed packages?", "Yes. Build a custom itinerary for one enquiry, or publish fixed packages with set departures."],
        ["Does it handle seasonal hotel rates?", "Yes. Contracts hold rates by season, room type and validity date, and the costing uses the right one for the travel dates."],
        ["Can overseas agents book with us online?", "Yes. Partner agents can log in, see their net rates and request or book packages."],
        ["Can we quote in different currencies?", "Yes. You can contract in one currency and sell in another, using exchange rates you control."],
      ],
      related: ["elyra-bridge", "elyra-dwell", "elyra-reach"],
    },
  },
  {
    slug: "elyra-reach", name: "Elyra Reach", kind: "Social Media Automation", short: "Marketing · Social",
    home: {
      photo: "carB2B2C",
      desc: "Keep your social channels active with posts made from your own travel deals, planned ahead and published on time.",
      points: [["Content calendar", "Every post by day and channel"], ["Scheduled posts", "Approved first, then published"], ["Enquiries", "Replies reach your sales team"]],
    },
    image: "p-testimonials", detail: "d-recharge-utility-api",
    booking: false, preset: "Business software",
    personas: "What your marketers, your sales desk and your owners get out of the box.",
    setup: [
      ["Discovery call", "Your channels, audience and goals"],
      ["Content plan", "Themes, posting days and approvals"],
      ["Connect channels", "Your business accounts, authorised by you"],
      ["Templates & branding", "Logo, colours, formats and tone"],
      ["Testing & training", "Trial posts, team onboarding"],
      ["Go-live & support", "Launch, monitoring, updates"],
    ],
    content: {
      eyebrow: "Social Media Automation",
      h1: "Elyra Reach:<br />always posting, never rushing",
      intro: "Elyra Reach keeps your social channels active without taking over your day. Plan the month, create posts from your own deals, publish them on schedule and pass the enquiries to your sales team.",
      meta: "Elyra Reach is social media automation for travel businesses: plan, create, approve and schedule posts, and turn replies into enquiries.",
      who: ["Travel agencies", "Tour operators and DMCs", "Hotels and stays", "Marketing teams with many channels"],
      modules: [
        ["Content calendar", "See every planned post by day, channel and campaign."],
        ["Post creation", "Branded templates, with AI help for captions and ideas."],
        ["Scheduling", "Publish to your connected channels at the times you pick."],
        ["Approvals", "Posts wait for a yes from the right person before they go live."],
        ["Enquiry capture", "Messages and form replies reach your team as leads."],
        ["Performance reports", "See which posts and channels bring people in."],
      ],
      features: {
        Marketing: ["Drag-and-drop calendar", "Reusable branded templates", "Caption suggestions to edit", "Image and video library"],
        Sales: ["New enquiries in one list", "Source post shown on each lead", "Follow-up reminders", "Hand-off to your CRM"],
        Owner: ["Approve posts from your phone", "Results by channel and campaign", "Team roles and permissions"],
      },
      customize: ["Your channels and posting rules", "Brand templates", "Approval steps", "CRM and booking platform integration"],
      extras: [{
        title: "One deal, many posts", style: "rail",
        intro: "Start with something you already sell and let Reach handle the repetition.",
        items: [
          ["Plan", "Pick the offer, the dates and the channels."],
          ["Create", "Fit it to your templates and adjust the wording."],
          ["Approve", "The right person checks it before anything is public."],
          ["Publish", "Posts go out on schedule, and replies come back as enquiries."],
        ],
      }],
      faq: [
        ["Which social networks can we connect?", "We confirm the channels with you during setup. Each network decides what its API allows, so some post types may need a manual step."],
        ["Does AI publish posts without us seeing them?", "Not unless you want it to. AI suggests wording, and you can require approval for every post."],
        ["Can it use packages from our booking site?", "Yes. If your site runs on Elyra or offers an API, deals can be pulled in as a starting point for posts."],
        ["Is advertising spend included?", "No. Elyra Reach manages your posts and enquiries. Paid ads are billed by each network."],
      ],
      related: ["elyra-go", "elyra-horizon", "elyra-dwell"],
    },
  },
  {
    slug: "elyra-dwell", name: "Elyra Dwell", kind: "Property Management System", short: "PMS · Hotels & stays",
    home: {
      photo: "a-hotel-api",
      desc: "Run a hotel or stay from one screen, so the front desk, housekeeping and billing always see the same rooms.",
      points: [["Reservations", "A visual calendar for every room"], ["Housekeeping", "Live room status and cleaning lists"], ["Guest billing", "Charges, taxes and invoices"]],
    },
    image: "s-hotel-booking-software", detail: "d-hotel-api",
    booking: false, preset: "Business software",
    personas: "What your front desk, your operations team and your owners get out of the box.",
    setup: [
      ["Discovery call", "Your property, rooms and current tools"],
      ["Property setup", "Room types, rates, taxes and policies"],
      ["Data migration", "Guests and future reservations"],
      ["Channels & payments", "Booking channels and your gateway"],
      ["Testing & training", "Trial check-ins, team onboarding"],
      ["Go-live & support", "Launch, monitoring, updates"],
    ],
    content: {
      eyebrow: "Property Management System",
      h1: "Elyra Dwell:<br />your property on one screen",
      intro: "Elyra Dwell runs the daily work of a hotel or stay. Reservations, rates, housekeeping and guest bills share one system, so the front desk always knows which room is ready and what is owed.",
      meta: "Elyra Dwell is a property management system for hotels and stays: reservations, rates, front desk, housekeeping, billing and channels.",
      who: ["Independent hotels", "Guest houses and homestays", "Serviced apartments", "Small hotel groups"],
      modules: [
        ["Reservations", "A visual room calendar for direct, phone and channel bookings."],
        ["Front desk", "Check-in, check-out, room moves and guest details."],
        ["Rates and availability", "Prices by season, room type and plan, with stop-sell."],
        ["Housekeeping", "Room status and cleaning lists your staff update as they go."],
        ["Guest billing", "Room charges, extras, taxes, split bills and invoices."],
        ["Channel connection", "Rates and availability shared with the channels where guests book."],
      ],
      features: {
        "Front desk": ["Today's arrivals and departures", "Quick walk-in booking", "Guest history and notes", "Payments and deposits"],
        Operations: ["Live room status", "Cleaning and maintenance tasks", "Staff assignment", "Lost and found notes"],
        Owner: ["Occupancy and revenue reports", "Daily closing summary", "Role-based staff access", "Several properties in one login"],
      },
      customize: ["Your room types and rate plans", "Local tax and invoice format", "Restaurant and extra charges", "Door lock or accounting integration"],
      extras: [{
        title: "A day at the property", style: "steps",
        intro: "Every team sees the same rooms and the same guests, as they change.",
        items: [
          ["Morning", "Departures are billed and rooms move to the cleaning list."],
          ["Midday", "Housekeeping marks rooms ready, and the desk sees it."],
          ["Afternoon", "Guests check in to rooms that are clean and assigned."],
          ["Night", "The day closes with occupancy, payments and tomorrow's arrivals."],
        ],
      }],
      faq: [
        ["Is it suitable for a small property?", "Yes. Start with reservations, front desk and billing, then add channels and other modules as you need them."],
        ["Which booking channels can it connect to?", "We confirm this during discovery. It depends on the channels you use and the connection access they give."],
        ["Can we move our existing reservations?", "Yes. Guest records and future bookings can be imported from spreadsheets or an export from your current system."],
        ["Can we manage more than one property?", "Yes. Each property keeps its own rooms and rates, and owners can see reports for all of them."],
      ],
      related: ["elyra-horizon", "elyra-reach", "elyra-go"],
    },
  },
];

export const elyraHref = (slug: string) => `/products/${slug}/`;
