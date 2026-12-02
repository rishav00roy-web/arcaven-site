/* Arcaven Solutions — site-wide data layer.
   Short, explore-first copy on the surface; the brief's fuller wording lives
   in each service's `detail`, shown when a visitor opens it. */

export const COMPANY = {
  name: "Arcaven Solutions",
  founder: "Alim Mavani",
  email: "alimmavani@gmail.com",
  phone: "+91 9594966557",
  whatsapp: "919594966557",
  region: "Serving English-speaking e-commerce brands worldwide",
} as const;

export const MARKETS = ["United States", "United Kingdom", "Canada", "Australia", "New Zealand", "Ireland"];

export const SEO = {
  title: "Arcaven Solutions | AI Agents and Human Customer Support for E-Commerce Brands",
  description:
    "AI support agents plus a dedicated human team for Shopify and e-commerce brands selling to the US, UK, Canada, Australia and beyond. Led by ex-JPMorgan & Citi ops specialists. No lock-in, 30 days' notice. Book a 15-minute call.",
};

/* Every "Book a 15-Min Call" button opens an email to Alim. */
function bookCallHref(extra?: string) {
  const body =
    "Hi Alim,\n\nI'd like to book a 15-minute discovery call.\n\n" +
    (extra ??
      "Brand / website:\nDaily ticket volume:\nHelpdesk tools:\nPreferred times (with time zone):\n") +
    "\nThanks,\n";
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    "Book a 15-Min Call with Arcaven Solutions",
  )}&body=${encodeURIComponent(body)}`;
}
export const BOOK_CALL_HREF = bookCallHref();

type Service = {
  id: string;
  name: string;
  pitch: string;
  detail: string;
  includes: string[];
};

export const SERVICES: Service[] = [
  {
    id: "ai-agents",
    name: "AI support agents",
    pitch: "An agent that knows your store, answering at 3 AM.",
    detail:
      "A chat and email agent trained on your products, policies and order data. It answers the repeat questions in your brand voice, day and night, and hands anything tricky to a person on our team.",
    includes: ["Where is my order", "Sizing and product questions", "Returns and exchanges", "Hand-off to a human"],
  },
  {
    id: "support",
    name: "Human inbox support",
    pitch: "Real people, in your brand's voice.",
    detail:
      "Fast, friendly, on-brand responses across Email, Live Chat, Instagram DMs, and Facebook Messages. We handle sizing questions, product inquiries, and pre-sale conversions.",
    includes: ["Email", "Live chat", "Instagram DMs", "Facebook Messenger"],
  },
  {
    id: "orders",
    name: "Orders and back-office",
    pitch: "The Shopify chores, gone.",
    detail:
      "Order tracking (“Where is my order?”), address edits, cancellations, exchanges, return portals, and inventory updates, handled directly inside your Shopify dashboard.",
    includes: ["Order tracking", "Address edits", "Cancellations and exchanges", "Inventory updates"],
  },
  {
    id: "disputes",
    name: "Chargeback protection",
    pitch: "Keep the money you've already made.",
    detail:
      "Enterprise-grade dispute resolution, drawing on direct US banking and credit card dispute experience. We audit irregular transactions, prevent chargebacks, and manage refund workflows.",
    includes: ["Dispute responses", "Transaction audits", "Refund workflows", "Prevention advice"],
  },
  {
    id: "setup",
    name: "Helpdesk setup",
    pitch: "A help desk that runs itself.",
    detail:
      "Smart helpdesk templates, automated macro responses, and clean SOP documentation so your support inbox stays at zero, even during Black Friday. It's also the playbook your AI agent learns from.",
    includes: ["Macros and saved replies", "FAQ pages", "SOP documents", "AI agent knowledge base"],
  },
  {
    id: "peak",
    name: "Peak-season cover",
    pitch: "Black Friday, without the panic.",
    detail:
      "Extra hands and longer hours for launches, sales and holidays, booked by the week, so a big drop never turns into a week-long backlog.",
    includes: ["Launch days", "Black Friday and Cyber Monday", "Holiday season", "Booked by the week"],
  },
  {
    id: "insights",
    name: "Support insights",
    pitch: "Find out why customers write in.",
    detail:
      "A monthly read-out of what your customers ask about, how fast they hear back, and the fixes to your store or policies that would stop the tickets coming.",
    includes: ["Ticket themes", "Response times", "Fix recommendations", "Monthly report"],
  },
];

/* "Pick your problem": each prompt opens the service that fixes it. */
export const PROBLEMS = [
  { label: "Too many order-status emails", service: "ai-agents" },
  { label: "Customers waiting overnight", service: "ai-agents" },
  { label: "DMs piling up on Instagram", service: "support" },
  { label: "Chargebacks eating margin", service: "disputes" },
  { label: "Black Friday is coming", service: "peak" },
  { label: "Same questions, every day", service: "setup" },
];

type Plan = {
  id: string;
  name: string;
  line: string;
  bestFor: string;
  flow: { who: string; text: string }[];
};

export const PLANS: Plan[] = [
  {
    id: "people",
    name: "People",
    line: "A dedicated team answers every message.",
    bestFor: "Brands that want a human voice on every reply.",
    flow: [
      { who: "Customer", text: "Hi, can I swap my order to a medium?" },
      { who: "Arcaven team", text: "Done. Your medium ships today, and here's the new tracking link." },
      { who: "Your brand", text: "Inbox at zero. You never saw it." },
    ],
  },
  {
    id: "ai",
    name: "AI agents",
    line: "An agent answers instantly, around the clock.",
    bestFor: "Stores with lots of repeat questions.",
    flow: [
      { who: "Customer", text: "Where's my order? It's 2 AM here." },
      { who: "AI agent", text: "It's out for delivery and should arrive by 5 PM today." },
      { who: "Your brand", text: "Answered in seconds, while you slept." },
    ],
  },
  {
    id: "hybrid",
    name: "Both",
    line: "The agent answers first. The team takes what it can't solve.",
    bestFor: "Most growing brands. Our recommendation.",
    flow: [
      { who: "Customer", text: "My parcel says delivered, but it isn't here." },
      { who: "AI agent", text: "Sorry about that. I'm passing this to a teammate now." },
      { who: "Arcaven team", text: "I've opened a trace with the carrier, and a replacement ships tomorrow if it doesn't turn up." },
    ],
  },
];

/* A day on your inbox, following the sun. */
export const DAY = [
  { time: "08:00", city: "Sydney", text: "Overnight orders from Australia and New Zealand, answered by your AI agent." },
  { time: "09:00", city: "London", text: "The team logs on and clears anything the agent handed over." },
  { time: "14:00", city: "London", text: "New York wakes up. Both desks live: returns, exchanges, chargebacks." },
  { time: "09:00", city: "Los Angeles", text: "West-coast questions and pre-sale chats before the lunch rush." },
  { time: "18:00", city: "New York", text: "Hand-off notes written. Nothing waits for tomorrow." },
  { time: "23:00", city: "New York", text: "The AI agent takes the night shift, wherever your customers are." },
];

export const STEPS = [
  { step: "01", title: "Talk for 15 minutes", body: "Tell us your volume, your tools and what's slowing you down." },
  { step: "02", title: "We set you up", body: "We learn your voice, plug into your helpdesk and go live on your inbox." },
  { step: "03", title: "Keep what works", body: "A flat monthly retainer. People, AI or both. No lock-in, just 30 days' notice." },
];

export const FAQ = [
  {
    q: "How do we get started?",
    a: "Book a free 15-minute call. We look at your volume and tools, then learn your brand voice, plug into your helpdesk and go live on your inbox.",
  },
  {
    q: "Will the AI agent sound like a bot?",
    a: "It's trained on your products and policies and written in your brand voice. Anything it isn't sure about goes straight to a person on our team.",
  },
  {
    q: "Which countries do you cover?",
    a: "Any English-speaking customer: the US, UK, Canada, Australia, New Zealand, Ireland and beyond.",
  },
  {
    q: "Which helpdesk tools do you work with?",
    a: "Gorgias, Zendesk, Freshdesk, Gmail and Shopify. We work inside the tools you already use.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No lock-in. It's a flat monthly retainer: change plans anytime, and stop whenever you like with 30 days' notice.",
  },
];

export const TRUST = ["JPMorgan Chase", "Citi", "Three UK", "Shopify Ecosystems"];

/* The people behind Arcaven, for the AI chat. Public facts only; contact
   always goes through the company's own email and WhatsApp above. */
export const TEAM = [
  {
    name: COMPANY.founder,
    role: "Founder",
    bio:
      "Formerly a Team Leader and Transition Coach at JPMorgan Chase and a Billing Dispute Specialist at Citi, with 6+ years of Tier-1 US and UK operations across banking, telecom (Three UK) and US Healthcare IT. Takes the 15-minute discovery calls.",
  },
  {
    name: "Rishav Roy",
    role: "CTO",
    bio:
      "Leads Arcaven's technology: the AI support agents, the automation behind the team, helpdesk integrations and this website. Based in Jorhat, Assam, India. Spent six-plus years in operations, HR and procurement before moving into software, so he builds systems that non-technical owners can run themselves: custom CRMs, automation and AI agents. Works with Next.js, React, Python, Supabase and PostgreSQL, and builds with AI coding tools while keeping architecture, code review and final checks in his own hands. Studying retrieval-augmented generation and model evaluation. Also founded a commodity trading business and runs Atelier Systems, a studio building websites, automation and AI agents for small businesses. Portfolio: byrishav.online. LinkedIn: linkedin.com/in/rishav-the-roy.",
  },
] as const;

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Plans", href: "#plans" },
  { label: "Pricing", href: "#pricing" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const CONTACT = {
  headline: "Tell us about your inbox.",
  sub: "A few details about your store and we'll set up your 15-minute call. We reply within 2 business hours.",
  needs: ["People", "AI agents", "Both"],
  volumes: ["Under 500", "500–2,000", "2,000+"],
  submit: "Request my 15-minute call",
};

/* Pricing picker. PLACEHOLDER prices (USD per month) until Alim sets real
   ones: change the numbers here and nothing else needs to move. */
export type PlanKey = "people" | "ai" | "both";

export const PRICING = {
  volumes: ["300", "1k", "2.5k", "5k", "10k+"],
  plans: [
    { key: "people" as PlanKey, label: "People", line: "A dedicated team on every message.", prices: [499, 899, 1499, 2499, 3999] },
    { key: "ai" as PlanKey, label: "AI agents", line: "An agent answering 24/7, set up and tuned by us.", prices: [149, 249, 399, 699, 999] },
    { key: "both" as PlanKey, label: "Both", line: "The agent answers first, the team takes the rest.", prices: [399, 699, 1099, 1799, 2799] },
  ],
  captions: [
    "A small store finding its feet.",
    "Steady orders, steady questions.",
    "Growing fast. The inbox is growing faster.",
    "Busy every day, slammed on launch days.",
    "Big volume. We'll staff it like you're our only client.",
  ],
  note: "Example prices. Your exact quote comes after the 15-minute call.",
};
