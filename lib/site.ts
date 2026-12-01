/* Arcaven Solutions — site-wide data layer.
   Same shape as the whispering-woods-site data layer; copy comes word for
   word from the Arcaven Solutions website brief. */

export const COMPANY = {
  name: "Arcaven Solutions",
  founder: "Alim Mavani",
  email: "alimmavani@gmail.com",
  phone: "+91 9594966557",
  whatsapp: "919594966557",
  region: "Serving US & UK E-Commerce Brands Worldwide",
} as const;

export const SEO = {
  title: "Arcaven Solutions | Dedicated US & UK E-Commerce Customer Support & CX Partner",
  description:
    "Scale your US or UK Shopify brand with dedicated customer support, order management, and chargeback protection. Led by ex-JPMorgan & Citi ops specialists. Start a free 3-day trial.",
};

/* Every "Book a 15-Min Call" button opens an email to Alim. */
export function bookCallHref(extra?: string) {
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

export type Service = {
  id: string;
  name: string;
  specs: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    id: "support",
    name: "Omnichannel customer support",
    specs: "Email · Live Chat · Instagram · Facebook",
    description:
      "Fast, friendly, on-brand responses across Email, Live Chat, Instagram DMs, and Facebook Messages. We handle sizing questions, product inquiries, and pre-sale conversions.",
  },
  {
    id: "orders",
    name: "Shopify orders and back-office admin",
    specs: "Tracking · Edits · Returns · Inventory",
    description:
      "Seamless management of order tracking (“Where is my order?”), address edits, cancellations, exchanges, return portals, and inventory updates directly inside your Shopify dashboard.",
  },
  {
    id: "disputes",
    name: "Chargeback and billing dispute protection",
    specs: "Audits · Prevention · Refund Workflows",
    description:
      "Protect your revenue with enterprise-grade dispute resolution. Drawing on direct US banking and credit card dispute experience, we audit irregular transactions, prevent chargebacks, and manage refund workflows.",
  },
  {
    id: "automation",
    name: "Helpdesk macros, FAQs and SOPs",
    specs: "Templates · Macros · SOP Documentation",
    description:
      "Smart helpdesk templates, automated macro responses, and clean SOP documentation so your support inbox stays at zero—even during Black Friday and peak holiday drops.",
  },
];

export const DIFFERENCES: { title: string; description: string }[] = [
  {
    title: "Run by an ex-JPMorgan and Citi team lead",
    description:
      "Led by Alim Mavani, former Team Leader & Transition Coach at JPMorgan Chase and Billing Dispute Specialist at Citi—bringing Fortune 500 SLA discipline to growing e-commerce brands.",
  },
  {
    title: "Online in London and New York hours",
    description:
      "Real-time shift overlap with London (GMT/BST) and New York (EST) business hours so your customers and team get instant responses.",
  },
  {
    title: "Three days free on your live inbox",
    description:
      "Test our speed, tone, and accuracy on your live inbox for 3 days completely free before committing to a simple, flat monthly retainer.",
  },
];

export const STEPS = [
  {
    step: "01",
    title: "15-minute discovery call",
    body: "Tell us your daily ticket volume, helpdesk tools (Gorgias, Zendesk, Freshdesk, Gmail, or Shopify), and biggest operational bottlenecks.",
  },
  {
    step: "02",
    title: "3-day free inbox trial",
    body: "We learn your brand voice, plug into your existing tools, and clear your support backlog at zero cost.",
  },
  {
    step: "03",
    title: "Flat monthly retainer",
    body: "Scale smoothly with dedicated part-time or full-time coverage starting at a fraction of a local US/UK hire—no long-term lock-in contracts.",
  },
];

/* The brief's nav lists FAQ but gives no FAQ copy, so these answers only
   restate facts from elsewhere in the brief. */
export const FAQ = [
  {
    q: "What does the free 3-day trial include?",
    a: "We work your live inbox for 3 days completely free. We learn your brand voice, plug into your existing tools, and clear your support backlog at zero cost, so you can test our speed, tone, and accuracy before committing.",
  },
  {
    q: "Which helpdesk tools do you work with?",
    a: "Gorgias, Zendesk, Freshdesk, Gmail, and Shopify. We plug into the tools you already use, including order work directly inside your Shopify dashboard.",
  },
  {
    q: "What hours do you cover?",
    a: "Full US and UK business hours, with real-time shift overlap with London (GMT/BST) and New York (EST).",
  },
  {
    q: "Is there a long-term contract?",
    a: "No. After the trial you move to a simple, flat monthly retainer with dedicated part-time or full-time coverage, and no long-term lock-in contracts.",
  },
];

export const TRUST = ["JPMorgan Chase", "Citi", "Three UK", "Shopify Ecosystems"];

export const TOOLS = ["Gorgias", "Zendesk", "Freshdesk", "Gmail", "Shopify"];

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Why Arcaven", href: "#why" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const CONTACT = {
  headline: "Hand us your inbox for three days, free.",
  sub: "Book a quick 15-minute intro call or request your free 3-day trial below. We reply within 2 business hours.",
  volumes: ["Under 500", "500–2,000", "2,000+"],
  submit: "Claim my free 3-day trial",
};
