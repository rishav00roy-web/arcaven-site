/* Arcaven Solutions — site-wide data layer.
   Short, explore-first copy on the surface; the brief's fuller wording lives
   in each service's `detail`, shown when a visitor opens it. */

export const COMPANY = {
  name: "Arcaven Solutions",
  /* Where every email link and the contact form send (the To field). */
  email: "hello@arcaven.solutions",
  /* The only address shown on the site; an alias of the same inbox. */
  desk: "desk@arcaven.solutions",
  region: "Serving English-speaking businesses worldwide",
} as const;

/* The company's own social profiles: footer, menu and the schema's sameAs. */
export const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/arcaven-solutions/" },
  { label: "X (Twitter)", href: "https://x.com/ArcavenSolution" },
  { label: "Clutch", href: "https://clutch.co/profile/arcaven-solutions" },
] as const;

/* Two verses the company keeps close, set quietly in the footer. */
export const SCRIPTURE = [
  { text: "Do not despise these small beginnings.", ref: "Zechariah 4:10" },
  { text: "I can do all things through Christ which strengtheneth me.", ref: "Philippians 4:13" },
] as const;

export const MARKETS = ["United States", "United Kingdom", "Canada", "Australia", "New Zealand", "Ireland"];

export const SEO = {
  /* The one address search engines should index; the vercel.app copies point here. */
  url: "https://arcaven.solutions",
  /* The search phrase leads, the full brand name closes it. Arcaven serves
     any business, not one platform, so the home page names no platform. */
  title: "Outsourced Customer Support, AI and Human | Arcaven Solutions",
  description:
    "Arcaven Solutions runs outsourced customer support for growing businesses and online stores: AI agents and a real human team, working inside your own tools. AI setup from $199, no lock-in.",
};

/* One path in: every call to action leads to the contact form. */
export const CONTACT_HREF = "/#contact";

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
    pitch: "An agent that knows your business, answering at 3 AM.",
    detail:
      "A chat and email agent trained on your products, services and policies. It answers the repeat questions in your brand voice, day and night, and hands anything tricky to a person on our team.",
    includes: ["Where is my order", "Product and service questions", "Returns and exchanges", "Hand-off to a human"],
  },
  {
    id: "support",
    name: "Human inbox support",
    pitch: "Real people, in your brand's voice.",
    detail:
      "Fast, friendly, on-brand responses across Email, Live Chat, Instagram DMs, and Facebook Messages. We handle everyday questions, product and service inquiries, and pre-sale chats.",
    includes: ["Email", "Live chat", "Instagram DMs", "Facebook Messenger"],
  },
  {
    id: "orders",
    name: "Orders and back-office",
    pitch: "The order admin, gone.",
    detail:
      "Order tracking (“Where is my order?”), address edits, cancellations, exchanges, return portals, and inventory updates, handled directly inside the tools you already use, Shopify included.",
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
      "A monthly read-out of what your customers ask about, how fast they hear back, and the fixes to your product, website or policies that would stop the tickets coming.",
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
  /* The page that goes deeper on this plan. */
  more: { label: string; href: string };
  flow: { who: string; text: string }[];
};

export const PLANS: Plan[] = [
  {
    id: "people",
    name: "People",
    line: "A dedicated team answers every message.",
    bestFor: "Businesses that want a human voice on every reply.",
    more: { label: "More about human inbox support", href: "/services/outsourced-customer-service" },
    flow: [
      { who: "Customer", text: "Hi, can I swap my order to a medium?" },
      { who: "Arcaven Solutions team", text: "Done. Your medium ships today, and here's the new tracking link." },
      { who: "Your brand", text: "Inbox at zero. You never saw it." },
    ],
  },
  {
    id: "ai",
    name: "AI agents",
    line: "An agent answers instantly, around the clock.",
    bestFor: "Businesses with lots of repeat questions.",
    more: { label: "More about AI support agents", href: "/services/ai-customer-service-agent" },
    flow: [
      { who: "Customer", text: "Where's my order? It's the middle of the night here." },
      { who: "AI agent", text: "It's out for delivery and should arrive by 5 PM today." },
      { who: "Your brand", text: "Answered in seconds, while you slept." },
    ],
  },
  {
    id: "hybrid",
    name: "Both",
    line: "The agent answers first. The team takes what it can't solve.",
    bestFor: "Most growing businesses. Our recommendation.",
    more: { label: "More about 24/7 customer support", href: "/services/24-7-customer-support" },
    flow: [
      { who: "Customer", text: "My parcel says delivered, but it isn't here." },
      { who: "AI agent", text: "Sorry about that. I'm passing this to a teammate now." },
      { who: "Arcaven Solutions team", text: "I've opened a trace with the carrier, and a replacement ships tomorrow if it doesn't turn up." },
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
  { step: "01", title: "Send us a message", body: "Tell us your volume, your tools and what's slowing you down." },
  { step: "02", title: "We set you up", body: "We learn your voice, plug into your helpdesk and go live on your inbox." },
  { step: "03", title: "Keep what works", body: "A flat monthly retainer. People, AI or both. No lock-in, just 30 days' notice." },
];

export const FAQ = [
  {
    q: "How do we get started?",
    a: "Send us a message with a few details. We look at your volume and tools, then learn your brand voice, plug into your helpdesk and go live on your inbox.",
  },
  {
    q: "Will the AI agent sound like a bot?",
    a: "It's trained on your products and policies and written in your brand voice. Anything it isn't sure about goes straight to a person on our team.",
  },
  {
    q: "Which countries do you cover?",
    a: "Any English-speaking customer: the US, UK, Canada, Australia, New Zealand, Ireland and beyond. We support businesses of every kind, and online stores are one of them.",
  },
  {
    q: "Which helpdesk tools do you work with?",
    a: "Gorgias, Zendesk, Freshdesk, Gmail and Shopify. We work inside the tools you already use.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No lock-in. It's a flat monthly retainer: change plans anytime, and stop whenever you like with 30 days' notice.",
  },
  {
    q: "How much does outsourced customer support cost?",
    a: "AI agents start at $249 a month, with a one-time AI setup from $199. People and Both plans depend on your volume: the price picker above shows examples, and your exact quote comes after we hear about your business.",
  },
  {
    q: "What hours do you cover?",
    a: "Your AI agent answers around the clock. Our team works from the London morning through the New York evening and picks up anything the agent hands over.",
  },
  {
    q: "Do you work in our systems or yours?",
    a: "Yours. You give us access to your helpdesk and tools, we work inside them, and no customer data is copied out to ours. The details are on our Data Security & GDPR page.",
  },
];

export const TRUST = ["JPMorgan Chase", "Citi", "Three UK"];

export const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Data Security & GDPR", href: "/security" },
];

export const NAV = [
  { label: "Services", href: "/#services" },
  { label: "Plans", href: "/#plans" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/#how" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

/* The two links beside the wordmark on wide screens. */
export const HEADER_NAV = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
];

export const CONTACT = {
  headline: "Tell us about your inbox.",
  sub: "Four quick questions and your email. We reply within 2 business hours.",
  /* One question per screen. Single-choice steps move on as soon as one is tapped. */
  steps: [
    { key: "need", title: "What do you need help with?", options: ["People", "AI chatbot", "Both", "Not sure yet"] },
    { key: "channels", title: "Where do your customers reach you?", hint: "Pick any that apply.", multi: true, options: ["Email", "Live chat", "Social DMs", "Phone"] },
    { key: "volume", title: "How many support messages do you get a week?", options: ["Under 100", "100–500", "500–2,000", "2,000+"] },
    { key: "cover", title: "When do you need cover?", options: ["All year", "Peak season only", "Nights and weekends"] },
  ] as { key: string; title: string; hint?: string; multi?: boolean; options: string[] }[],
  emailTitle: "What's your email?",
  submit: "Send message",
};

/* Pricing picker, USD per month. AI agent prices follow the December 2026 AI
   rate card (Starter $249 covers up to 1,000 conversations, so the first two
   steps match). People and Both are still placeholders. Change the numbers
   here and nothing else needs to move. */
export type PlanKey = "people" | "ai" | "both";

export const PRICING = {
  volumes: ["300", "1k", "2.5k", "5k", "10k+"],
  plans: [
    { key: "people" as PlanKey, label: "People", line: "A dedicated team on every message.", prices: [499, 899, 1499, 2499, 3999] },
    { key: "ai" as PlanKey, label: "AI agents", line: "An agent answering 24/7, set up and tuned by us.", prices: [249, 249, 449, 799, 1299] },
    { key: "both" as PlanKey, label: "Both", line: "The agent answers first, the team takes the rest.", prices: [399, 699, 1099, 1799, 2799] },
  ],
  captions: [
    "A small business finding its feet.",
    "Steady customers, steady questions.",
    "Growing fast. The inbox is growing faster.",
    "Busy every day, slammed on launch days.",
    "Big volume. We'll staff it like you're our only client.",
  ],
  note: "AI prices as listed, above 10k by quote. People and Both prices are examples: every business needs something different, so your quote is built around yours.",
};
