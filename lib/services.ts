/* One page per service, each built around a search phrase. Arcaven serves
   any business: the general services (AI agents, inbox support, peak cover,
   insights) name no platform, while chargebacks, back-office and helpdesk
   setup are pitched at online stores, mostly Shopify. The service's own wording (name, detail,
   includes) stays in SERVICES in lib/site.ts; this adds what a page of its
   own needs. Keep every line to what Arcaven actually offers: no client
   names, results or figures that haven't happened yet. */

export type ServicePage = {
  /* Matches the id in SERVICES, or names a page that isn't one of the seven
     services and carries its own wording in `own`. */
  id: string;
  own?: { name: string; pitch: string; detail: string; includes: string[] };
  slug: string;
  /* The phrase the page is built to rank for. */
  phrase: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  faq: { q: string; a: string }[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    id: "ai-agents",
    slug: "ai-customer-service-agent",
    phrase: "AI customer service agent",
    title: "AI Customer Service Agent, With Human Backup | Arcaven Solutions",
    description:
      "An AI customer service agent trained on your products, services and policies, answering chat and email 24/7 for your business or online store, and handing tricky questions to a real person.",
    h1: "An AI customer service agent that knows your business.",
    intro: [
      "Most of any support inbox is the same few questions: where is my order, how does this work, what are your hours, how do I get a refund. An AI agent can answer those in your voice at any hour, so customers aren't left waiting overnight.",
      "When the agent isn't sure, it doesn't guess. It hands the conversation to a person on our team, who picks it up with the full history.",
    ],
    faq: [
      {
        q: "Will the AI agent give customers wrong answers?",
        a: "It answers from your own products, policies and order data, and anything it isn't sure about goes straight to a person on our team instead of being guessed.",
      },
      {
        q: "Which channels can the AI agent answer?",
        a: "Chat and email, inside the helpdesk you already use, such as Gorgias, Zendesk, Freshdesk or Gmail.",
      },
      {
        q: "How much does an AI support agent cost?",
        a: "AI agents start at $249 a month, with a one-time setup from $199. The price picker on our pricing page shows the steps by ticket volume.",
      },
    ],
  },
  {
    id: "support",
    slug: "outsourced-customer-service",
    phrase: "customer service outsourcing",
    title: "Customer Service Outsourcing, Flat Monthly Plans | Arcaven Solutions",
    description:
      "Outsource your customer service to a real team that writes in your brand's voice across email, live chat, Instagram DMs and Facebook Messenger, working inside your own tools. Flat monthly plans, no lock-in.",
    h1: "Outsource your customer service to a team that sounds like you.",
    intro: [
      "When the inbox starts eating your day, outsourcing it usually means a call centre that sounds nothing like your business. We work the other way round: we learn your voice first, then answer as you would.",
      "You give us access to your helpdesk and tools, and our team works inside them, on a flat monthly retainer you can change or stop with 30 days' notice. We support businesses of every kind, online stores included.",
    ],
    faq: [
      {
        q: "When should a business outsource customer service?",
        a: "Usually when replies start taking longer than a day, when you're answering messages instead of running the business, or when a launch or sale is coming that your current setup can't absorb.",
      },
      {
        q: "How do you keep our brand voice?",
        a: "We start by learning your tone, your policies and your saved replies, and we write the playbook down so every reply sounds like your business.",
      },
      {
        q: "Is there a long-term contract?",
        a: "No. It's a flat monthly retainer: change plans anytime, and stop whenever you like with 30 days' notice.",
      },
    ],
  },
  {
    id: "orders",
    slug: "shopify-back-office-support",
    phrase: "Shopify back office support",
    title: "Shopify Order and Back-Office Support | Arcaven Solutions",
    description:
      "Shopify back-office support: order tracking, address edits, cancellations, exchanges, return portals and inventory updates, handled inside your Shopify admin.",
    h1: "Shopify order and back-office support, handled.",
    intro: [
      "Address changes, cancellations, exchanges and stock updates are small jobs that add up to hours every week. We handle them directly inside your Shopify dashboard, so they're done before they turn into support tickets.",
    ],
    faq: [
      {
        q: "Do you need access to our Shopify admin?",
        a: "Yes, through staff accounts you create, with only the permissions the work needs. You can remove access at any time.",
      },
      {
        q: "Can you handle returns and exchanges?",
        a: "Yes. We process exchanges and run your returns portal under your existing policy.",
      },
    ],
  },
  {
    id: "disputes",
    slug: "shopify-chargeback-help",
    phrase: "Shopify chargeback help",
    title: "Shopify Chargeback Help: Disputes Answered for You | Arcaven Solutions",
    description:
      "Shopify chargeback help from a team with US banking and credit card dispute experience: dispute responses, transaction audits, refund workflows and prevention advice.",
    h1: "Shopify chargeback help from people who handled bank disputes.",
    intro: [
      "A chargeback takes the money and adds a fee, and an \"item not received\" claim can land even when the parcel arrived. The response has to be put together quickly and in the order a bank expects to read it.",
      "Our operations leadership handled billing disputes at Citi. We bring that experience to Shopify disputes: we gather the evidence, write the response and look for the patterns that cause the next one.",
    ],
    faq: [
      {
        q: "What evidence goes into a Shopify chargeback response?",
        a: "Typically the order details, proof of delivery and tracking, your customer messages, and the policy the customer agreed to at checkout. We gather it from your store and helpdesk and set it out clearly.",
      },
      {
        q: "Can you help prevent chargebacks, not just answer them?",
        a: "Yes. We audit irregular transactions and look at why disputes happen, such as unclear delivery updates or slow refunds, and suggest fixes to your store and policies.",
      },
    ],
  },
  {
    id: "setup",
    slug: "gorgias-setup",
    phrase: "Gorgias setup service",
    title: "Gorgias, Zendesk and Freshdesk Setup for Shopify | Arcaven Solutions",
    description:
      "Gorgias setup for Shopify stores, plus Zendesk and Freshdesk: macros and saved replies, FAQ pages, SOP documents and a knowledge base your AI agent can learn from.",
    h1: "Gorgias setup for Shopify, done properly from day one.",
    intro: [
      "A helpdesk only saves time if it's set up for the questions your store actually gets. We build the macros, saved replies and rules in Gorgias, Zendesk or Freshdesk, connect it to Shopify, and write down how your support should work.",
      "The same documents become the knowledge base an AI agent learns from, so setup is the first step whether you want people, AI or both.",
    ],
    faq: [
      {
        q: "Which helpdesks do you set up?",
        a: "Gorgias, Zendesk and Freshdesk, connected to your Shopify store. We also work with stores that answer from Gmail.",
      },
      {
        q: "What do we get at the end?",
        a: "A working helpdesk with macros and saved replies, FAQ pages for your store, and SOP documents your own team, ours or an AI agent can follow.",
      },
    ],
  },
  {
    id: "peak",
    slug: "black-friday-customer-support",
    phrase: "Black Friday customer support outsourcing",
    title: "Black Friday and Peak Season Customer Support | Arcaven Solutions",
    description:
      "Extra customer support for Black Friday, Cyber Monday, launches and the holiday season, booked by the week, so a big sale doesn't turn into a week-long backlog.",
    h1: "Black Friday customer support, without hiring for it.",
    intro: [
      "Black Friday, Cyber Monday, launches and seasonal rushes bring weeks of extra messages that a small team can't absorb. We add extra hands and longer hours for those weeks only, booked by the week.",
      "It works best when we start before the rush, so the helpdesk and saved replies are ready and the team knows your business.",
    ],
    faq: [
      {
        q: "How early should we book peak-season cover?",
        a: "A few weeks before the rush, so we can learn your business, set up saved replies and be ready on day one.",
      },
      {
        q: "Can we book cover for a single launch?",
        a: "Yes. Cover is booked by the week, so it can be one launch week or the whole holiday season.",
      },
    ],
  },
  {
    id: "insights",
    slug: "support-insights",
    phrase: "customer support reporting",
    title: "Customer Support Insights, Monthly Ticket Reports | Arcaven Solutions",
    description:
      "A monthly report on why your customers write in, how fast they hear back, and the fixes to your product, website or policies that would stop the tickets coming.",
    h1: "Find out why your customers write in.",
    intro: [
      "Every support ticket says something about your business: a page that confuses, an update that never arrives, a policy that's hard to find. Each month we sort your tickets into themes and tell you which fixes would stop them.",
    ],
    faq: [
      {
        q: "What's in the monthly report?",
        a: "Your ticket themes, response times, and the specific changes to your product, website or policies we recommend.",
      },
    ],
  },
  {
    id: "around-the-clock",
    slug: "24-7-customer-support",
    phrase: "24/7 customer support outsourcing",
    own: {
      name: "24/7 customer support",
      pitch: "Customer support that never clocks out.",
      detail:
        "Your AI agent answers chat and email at any hour, and our team works from the London morning through the New York evening, picking up everything the agent hands over. Between them, a customer writing at 3 AM gets an answer, and anything the agent can't settle is waiting for a person when the team logs on.",
      includes: ["AI agent, day and night", "People through UK and US hours", "Hand-off notes between shifts", "Weekends and holidays by arrangement"],
    },
    title: "24/7 Customer Support Outsourcing, AI and Human | Arcaven Solutions",
    description:
      "24/7 customer support for growing businesses: an AI agent that answers around the clock and a real team through UK and US hours, working inside your own helpdesk and tools.",
    h1: "24/7 customer support that never clocks out.",
    intro: [
      "Customers write when it suits them, not when your team is online. Round-the-clock support used to mean night shifts or a large call centre. We split the day instead: an AI agent covers the quiet hours, and people take the conversations that need judgement.",
      "We work inside the helpdesk and tools you already use, with the access you give us, so nothing moves to a system of ours.",
    ],
    faq: [
      {
        q: "Is it really 24/7?",
        a: "The AI agent answers every hour of every day. Our team works from the London morning through the New York evening, and anything the agent hands over overnight is picked up when they log on.",
      },
      {
        q: "Can we have people on nights or weekends too?",
        a: "Yes, by arrangement. Tell us the hours you need covered and we'll quote for them.",
      },
    ],
  },
];

/* Addresses the general pages had for their first hour, sent on to the new
   ones so a shared link still works. */
export const OLD_SERVICE_SLUGS: Record<string, string> = {
  "shopify-ai-customer-service-agent": "ai-customer-service-agent",
  "outsourced-shopify-customer-service": "outsourced-customer-service",
  "shopify-support-insights": "support-insights",
};

export const servicePath = (slug: string) => `/services/${slug}`;

export const serviceHrefById = (id: string) => {
  const page = SERVICE_PAGES.find((p) => p.id === id);
  return page ? servicePath(page.slug) : undefined;
};
