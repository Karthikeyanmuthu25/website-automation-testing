export const SITE = {
  name: "e-Idea Consultancy Services",
  short: "e-Idea",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://eideacs.com",
  tagline: "Human-led marketing. Claude-powered intelligence. Agent-driven execution.",
  category: "Agentic Marketing Agency",
  description:
    "e-Idea is an Agentic Marketing Agency. We build and operate Claude-powered marketing ecosystems for B2B SaaS and technology companies, combining human experts, specialized agents and persistent client context.",
};

export const CTA = {
  primary: { label: "Build Your Agentic Marketing System", href: "/contact" },
  consult: { label: "Book a Consultation", href: "/contact" },
  gtm: { label: "Discuss Your GTM Strategy", href: "/contact" },
  services: { label: "Explore Our Services", href: "/services" },
  os: { label: "See How Our Marketing OS Works", href: "/marketing-os" },
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; text?: string }[] };

export const nav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Marketing OS", href: "/marketing-os" },
  { label: "Workflows", href: "/workflows" },
  { label: "Technology", href: "/technology" },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export const footerGroups = [
  {
    title: "Services",
    links: [
      { label: "LinkedIn-Led GTM", href: "/services/linkedin-led-gtm" },
      { label: "Signal-Based Outbound", href: "/services/signal-based-outbound" },
      { label: "SEO, AIO & GEO", href: "/services/seo-aio-geo" },
      { label: "Ad Engineering", href: "/services/ad-engineering" },
      { label: "Partner-Led GTM", href: "/services/partner-led-gtm" },
      { label: "Account-Based Marketing", href: "/services/abm" },
      { label: "Community & Event-Led GTM", href: "/services/community-event-led-gtm" },
    ],
  },
  {
    title: "Operating model",
    links: [
      { label: "Marketing OS", href: "/marketing-os" },
      { label: "Workflows", href: "/workflows" },
      { label: "Technology stack", href: "/technology" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About e-Idea", href: "/about" },
      { label: "Resources", href: "/resources" },
      { label: "Blog", href: "/resources/blog" },
      { label: "Book a consultation", href: "/contact" },
    ],
  },
];
