// src/app/data/solutionList.js
//
// /solutions and /solutions/<slug>. Slugs are URLs: keep them stable.
// Every statement is checked against the code (LAND-42). Do not add vendor integrations,
// enforcement or features here that the product does not have.

// Patterns that hold in any vertical (no subpages).
export const patterns = [
  {
    icon: "✅",
    title: "Approvals",
    text: "Refunds, discounts, purchase orders, leave, etc. The agent gathers the details, waits for the right person, then carries on.",
  },
  {
    icon: "📅",
    title: "Bookings and scheduling",
    text: "Tables, rooms, appointments, viewings, deliveries, etc. Check availability, hold a slot and confirm, across several of your APIs.",
  },
  {
    icon: "📦",
    title: "Orders and inventory",
    text: "Look up stock, raise orders, update records, etc., as the signed-in user, with results shown as tables and forms.",
  },
  {
    icon: "📊",
    title: "Reports and lookups",
    text: "\"How did last week compare?\" The agent calls the APIs behind your reports and shows the answer as a table or card.",
  },
  {
    icon: "📝",
    title: "Data entry and onboarding",
    text: "Missing details are asked for in a form, checked, and sent to your API. No new screens to build in your product.",
  },
  {
    icon: "⏳",
    title: "Back-office work that waits",
    text: "Slow suppliers, payment providers, partner systems, etc. The run pauses and resumes when your server says the work is done.",
  },
];

// Worked examples from hospitality, the first vertical we serve (each has a subpage).
export const solutionList = {
  useCase: [
    {
      slug: "restaurant-crms",
      icon: "Asset/icons/marketplace.svg",
      iconType: "svg",
      subHeading: "Restaurant CRMs and POS",
      text: "Turn the POS, inventory and payment APIs a restaurant CRM already has into AI agents: multi-step workflows with screens built from your data, without rewriting your backend.",
    },
    {
      slug: "hotel-software",
      icon: "Asset/icons/travel.svg",
      iconType: "svg",
      subHeading: "Hotel and Property Software",
      text: "Turn the booking, room and guest APIs a hotel system already has into AI agents: availability, reservations, arrivals, room status, charges and guest requests, each as the signed-in user.",
    },
    {
      slug: "franchise-management",
      icon: "Asset/icons/on_demand.svg",
      iconType: "svg",
      subHeading: "Franchise Management",
      text: "One setup, many locations. Each franchise gets its own app and keys and attaches only the shared setups it needs; roles decide who can change what, and every run is recorded with its app and user.",
    },
    {
      slug: "pos-order-workflows",
      icon: "Asset/icons/e_commerce.svg",
      iconType: "svg",
      subHeading: "POS & Order Workflows",
      text: "Order status, refunds and stock updates that chain several POS calls. Each step can branch on the status code it gets back, so one failed call takes the path you chose instead of stopping the run.",
    },
    {
      slug: "menu-item-rules",
      icon: "Asset/icons/grocery.svg",
      iconType: "svg",
      subHeading: "Menu & Item Rules",
      text: "Your menu rules stay in your API. The agent changes prices or applies discounts only by calling the endpoints you set up, so every rule your API enforces applies to the agent too.",
    },
    {
      slug: "staff-shift-management",
      icon: "Asset/icons/online_education.svg",
      iconType: "svg",
      subHeading: "Staff & Shift Management",
      text: "Managers ask to swap a shift in plain words. The agent shows a form with the details, calls your existing HR API, and can wait for an approval when there is a conflict.",
    },
    {
      slug: "inventory-supply-chain",
      icon: "Asset/icons/grocery.svg",
      iconType: "svg",
      subHeading: "Inventory & Supply Chain",
      text: "Staff update stock through chat and forms. Slow supplier syncs run as steps that wait and resume when your server reports back, instead of timing out the chat.",
    },
    {
      slug: "refunds-payment-approvals",
      icon: "Asset/icons/financial.svg",
      iconType: "svg",
      subHeading: "Refunds & Payment Approvals",
      text: "The agent recognises a refund request, collects the order and amount, and pauses for a manager's approval before your payment API is called. Every run is recorded.",
    },
    {
      slug: "reservations-bookings",
      icon: "Asset/icons/travel.svg",
      iconType: "svg",
      subHeading: "Reservations & Bookings",
      text: "Check availability, hold the table and confirm, across several APIs in one chain. Slow responses wait and resume instead of ending the chat.",
    },
    {
      slug: "multi-brand-operations",
      icon: "Asset/icons/healthcare.svg",
      iconType: "svg",
      subHeading: "Multi-Brand Operations",
      text: "Run several brands from one account. Each brand is its own app with its own keys, allowed website domains and attached setups, while the shared workflows are built once.",
    },
  ],
  company_type: [
    {
      slug: "restaurant-os-crm",
      icon: "Asset/icons/marketplace.svg",
      iconType: "svg",
      subHeading: "Vertical SaaS and CRM Platforms",
      text: "Offer AI agents inside your product as your own feature. Your users, your sign-in and your APIs stay yours; Sageion runs the agents.",
    },
    {
      slug: "enterprise-chains",
      icon: "Asset/icons/on_demand.svg",
      iconType: "svg",
      subHeading: "Larger Platforms and Chains",
      text: "Many brands or regions, with limits agreed per contract on the Dedicated plan, and the option to run Sageion on your own servers.",
    },
    {
      slug: "startup-saas",
      icon: "Asset/icons/financial.svg",
      iconType: "svg",
      subHeading: "Startup Vertical SaaS",
      text: "Ship a real AI agent in days, not months. Start free with a pilot, and move to a paid plan when your first customers roll it out.",
    },
    {
      slug: "agencies-integrators",
      icon: "Asset/icons/legal.svg",
      iconType: "svg",
      subHeading: "Agencies & Integrators",
      text: "Build agents for several clients from one dashboard. Set up an API or workflow once and attach it to each client app that needs it.",
    },
    {
      slug: "pos-vendor-integrators",
      icon: "Asset/icons/realEstate.svg",
      iconType: "svg",
      subHeading: "POS & Vendor Integrators",
      text: "Bring the APIs of POS, payment and other vendors into one workflow. Each vendor call is a step that can branch on its result and wait for slow endpoints.",
    },
    {
      slug: "delivery-platforms",
      icon: "Asset/icons/e_commerce.svg",
      iconType: "svg",
      subHeading: "Delivery & Ordering Platforms",
      text: "Pull order status from the APIs of each ordering channel you already integrate with, and answer the user with one combined result.",
    },
  ],
};
