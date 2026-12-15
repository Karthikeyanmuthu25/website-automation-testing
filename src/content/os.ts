/* Operating-model content: OS layers, differentiators, process, comparison, FAQs. */

export type OSLayer = {
  id: string;
  n: number;
  name: string;
  tag: string;
  plain: string; // plain-language explanation for non-technical buyers
  items: string[];
  note?: string;
};

export const osLayers: OSLayer[] = [
  {
    id: "context",
    n: 1,
    name: "Client Context",
    tag: "What we know about you",
    plain:
      "Everything starts with a shared understanding of your business. Each client has an isolated repository of structured knowledge that every agent reads before it does any work.",
    items: [
      "Business & products",
      "ICP & buyer personas",
      "Positioning & brand voice",
      "Competitors",
      "Marketing goals",
      "Campaign history & performance",
    ],
  },
  {
    id: "intelligence",
    n: 2,
    name: "Claude Intelligence & Orchestration",
    tag: "How the thinking happens",
    plain:
      "Claude is the reasoning layer. It reads client context, follows our instructions and coordinates specialized agents. We use Claude's own building blocks to make that dependable.",
    items: [
      "Claude Code",
      "Claude Projects (where appropriate)",
      "CLAUDE.md",
      "Agent Skills",
      "Subagents",
      "MCP integrations",
      "Hooks & workflow automation",
      "GitHub version control",
    ],
    note: "Capabilities are described at a high level and depend on the client's setup and the tools we connect.",
  },
  {
    id: "agents",
    n: 3,
    name: "Marketing Agents",
    tag: "Who does the work",
    plain:
      "Each of the seven marketing motions has its own specialized agents. Every agent has a defined job, so work is consistent and reviewable instead of improvised.",
    items: [
      "Responsibilities",
      "Instructions",
      "Skills",
      "Context access",
      "Tools",
      "Inputs & outputs",
      "Quality standards",
    ],
  },
  {
    id: "humans",
    n: 4,
    name: "Human Agent Management",
    tag: "Who stays in charge",
    plain:
      "Our marketing specialists manage the agents. They set direction, review the work and approve anything important, so quality and judgement stay human.",
    items: [
      "Assign work",
      "Review outputs",
      "Provide feedback",
      "Approve important actions",
      "Evaluate agent performance",
      "Improve workflows",
    ],
  },
  {
    id: "learning",
    n: 5,
    name: "Knowledge & Learning",
    tag: "How it gets better",
    plain:
      "Corrections and results are captured, reviewed and versioned. Approved learning flows into future work, so the system improves instead of repeating mistakes.",
    items: [
      "Agency repository",
      "Client repository",
      "Marketing motion repository",
      "Agent feedback",
      "Performance learning",
      "Version history",
    ],
  },
  {
    id: "outcomes",
    n: 6,
    name: "Execution & Outcomes",
    tag: "What you actually get",
    plain:
      "The system exists to produce marketing results: published work, conversations and measurable progress, reported clearly and continuously optimized.",
    items: [
      "Published content",
      "Qualified leads",
      "Campaigns",
      "Search visibility",
      "Pipeline contribution",
      "Performance reports",
      "Optimization",
    ],
  },
];

export const clientRepo = [
  "Business information",
  "Products and services",
  "ICP and buyer personas",
  "Positioning and messaging",
  "Competitor intelligence",
  "Marketing strategy",
  "Campaign history",
  "Performance data",
  "Client decisions and feedback",
];

export const differentiators = [
  {
    n: "01",
    tags: ["Reasoning", "Business context", "Orchestration"],
    title: "Claude-powered marketing intelligence",
    text: "Claude is the central reasoning layer. It uses structured business context to understand each client, support decisions and coordinate marketing activity.",
  },
  {
    n: "02",
    tags: ["Responsibilities", "Instructions", "Skills", "Tools", "Workflows"],
    title: "Specialized marketing agents",
    text: "Every service has dedicated agents with defined responsibilities, instructions, skills, tools and workflows, not one generic assistant doing everything.",
  },
  {
    n: "03",
    tags: [] as string[],
    title: "Persistent client intelligence",
    text: "Each client has an isolated repository holding their business, ICP, positioning, competitors, strategy, campaign history, performance and decisions.",
  },
  {
    n: "04",
    tags: ["Human corrections", "Agent analysis", "Approved", "Versioned"],
    title: "Continuous agent improvement",
    text: "Humans provide corrections and examples; agents analyze execution history for recurring mistakes. Approved improvements are versioned into future workflows.",
  },
  {
    n: "05",
    tags: ["Strategy", "Decisions", "Quality", "Relationships"],
    title: "Human-managed agent workforce",
    text: "Our specialists manage agents instead of manually repeating every task, so people focus on strategy, decisions, quality and relationships.",
  },
];

export const processSteps = [
  { n: 1, title: "Understand the business", text: "We collect business context, products, ICP, positioning and marketing objectives." },
  { n: 2, title: "Build client intelligence", text: "We structure the client repository and prepare the relevant context for Claude." },
  { n: 3, title: "Design the marketing system", text: "We identify the marketing motions, agents, skills and workflows you need." },
  { n: 4, title: "Deploy specialized agents", text: "We configure the agents and connect the required marketing tools." },
  { n: 5, title: "Execute marketing", text: "Agents perform assigned workflows under human supervision." },
  { n: 6, title: "Review and optimize", text: "We measure performance, collect feedback and improve execution." },
  { n: 7, title: "Continuous improvement", text: "Approved knowledge and workflow updates improve future delivery." },
];

export const comparison = {
  traditional: {
    title: "The traditional agency",
    points: [
      "Uses AI tools, but each task starts from a blank page",
      "Channels run as separate departments with separate reports",
      "Quality depends on whichever person is assigned this month",
      "What was learned lives in someone's head or a slide deck",
      "Specialists spend their hours on repetitive execution",
      "You buy hours, or a list of deliverables",
    ],
  },
  agentic: {
    title: "The agentic marketing agency",
    points: [
      "Agents start from your persistent business context every time",
      "Seven motions share one system, so insight moves between them",
      "Specialized agents follow documented, versioned standards",
      "Corrections and results are captured as approved, reusable learning",
      "Specialists manage agents and focus on strategy and quality",
      "You get an operated marketing function",
    ],
  },
};

export const notThis = [
  "Access to Claude",
  "A bundle of AI prompts",
  "A standalone automation tool",
  "A software platform you must operate yourself",
];

export const crossMotionInsights = [
  {
    id: "outbound-linkedin",
    from: "signal-based-outbound",
    to: "linkedin-led-gtm",
    title: "ICP insight → LinkedIn content",
    text: "Objections and phrases that earn replies in outbound shape the topics and language of founder posts.",
  },
  {
    id: "seo-ads",
    from: "seo-aio-geo",
    to: "ad-engineering",
    title: "Search performance → paid advertising",
    text: "Queries that convert organically become keyword and message tests in paid campaigns, and vice versa.",
  },
  {
    id: "events-abm",
    from: "community-event-led-gtm",
    to: "abm",
    title: "Event engagement → ABM targets",
    text: "Accounts that engage at webinars and events enter the ABM programme with context already attached.",
  },
  {
    id: "linkedin-outbound",
    from: "linkedin-led-gtm",
    to: "signal-based-outbound",
    title: "Engagement → outbound signals",
    text: "People who engage with founder content become warm signals for outreach, rather than cold names.",
  },
  {
    id: "partner-abm",
    from: "partner-led-gtm",
    to: "abm",
    title: "Partner ecosystem → account paths",
    text: "Partner relationships reveal warm routes into named accounts that ABM can prioritize.",
  },
];

export const sharedAssets = [
  "Client context",
  "ICP intelligence",
  "Brand positioning",
  "Marketing strategy",
  "Campaign knowledge",
  "Performance data",
  "Approved learning",
];

export const motionRoles: Record<string, string> = {
  "linkedin-led-gtm": "Creates audience and demand",
  "signal-based-outbound": "Identifies opportunities and starts conversations",
  "seo-aio-geo": "Builds long-term organic and AI search visibility",
  "ad-engineering": "Accelerates acquisition",
  "partner-led-gtm": "Creates ecosystem-driven opportunities",
  abm: "Focuses on high-value accounts",
  "community-event-led-gtm": "Develops relationships and creates demand",
};

export const faqs = [
  {
    q: "What is an agentic marketing agency?",
    a: "An agentic marketing agency runs marketing through a structured system of specialized AI agents that are managed by human marketing specialists. Agents work from persistent client context and documented workflows; people set strategy, review the output and approve important actions.",
  },
  {
    q: "What do we actually buy with Managed Agentic Marketing?",
    a: "An operated marketing function: a dedicated client context, a customized Claude-powered environment, specialized agents for the marketing functions you choose, connected workflows, human-managed strategy and quality control, execution across selected channels, reporting and continuous improvement. You are not buying access to Claude, prompts or an automation tool.",
  },
  {
    q: "How is this different from an agency that uses ChatGPT or Claude?",
    a: "Using an AI tool for individual tasks still starts each task from scratch. We maintain persistent client intelligence, assign work to specialized agents with defined instructions and skills, connect the seven marketing motions to each other and version approved improvements. The difference is the operating system, not the model.",
  },
  {
    q: "Does AI publish things without approval?",
    a: "No. Agents prepare work; people review it. Important actions such as publishing, sending outreach or spending ad budget require human approval. The level of approval is agreed with you during onboarding.",
  },
  {
    q: "Why Claude?",
    a: "Claude is our central reasoning layer. Its building blocks (project memory in CLAUDE.md, Agent Skills, subagents, MCP integrations, hooks and Claude Code) let us build structured, reviewable and version-controlled marketing workflows rather than one-off prompts.",
  },
  {
    q: "Who is this for?",
    a: "B2B SaaS companies, technology businesses, AI-native startups and growth-stage B2B companies with an established product or service, clear demand-generation needs and limited internal marketing capacity. We are deliberately focused, so we do not claim to serve every industry equally.",
  },
  {
    q: "Do we have to use all seven services?",
    a: "No. Most clients start with one or two motions that match their most urgent growth need. Because they share the same context, adding another motion later builds on what the system already knows.",
  },
  {
    q: "Who owns the client repository and our data?",
    a: "Your business context and marketing knowledge remain yours. Details of data handling, security and access are agreed in the engagement terms; we will walk through them in your consultation.",
  },
  {
    q: "How soon can we start?",
    a: "Onboarding begins with understanding your business and building your client repository. Timelines depend on the services you choose and how much context already exists. We'll give you a realistic plan in the consultation.",
  },
];

/* ───────────── Workflows page ───────────── */
export const workflows = [
  {
    id: "content-engineering",
    name: "Content Engineering Workflow",
    purpose: "From a single approved idea to channel-ready content, with voice and quality enforced.",
    steps: ["Brief from context", "Angle & outline", "Draft by agent", "Specialist edit", "Client approval", "Publish & log"],
    service: "linkedin-led-gtm",
  },
  {
    id: "linkedin-gtm",
    name: "LinkedIn GTM Workflow",
    purpose: "Weekly founder and team presence loop, from research to engagement follow-up.",
    steps: ["Founder research", "Content plan", "Drafts & review", "Publish", "Engage", "Performance read"],
    service: "linkedin-led-gtm",
  },
  {
    id: "outbound",
    name: "Outbound Workflow",
    purpose: "Signal to conversation, with research behind every message.",
    steps: ["ICP check", "Signal detected", "Prospect research", "Qualification", "Personalized outreach", "Reply triage"],
    service: "signal-based-outbound",
  },
  {
    id: "seo-geo",
    name: "SEO & GEO Workflow",
    purpose: "Visibility across search and AI answers, from baseline to refresh.",
    steps: ["Baseline audit", "Topic clusters", "Brief & draft", "Optimise & publish", "Monitor visibility", "Refresh"],
    service: "seo-aio-geo",
  },
  {
    id: "paid-ads",
    name: "Paid Ads Workflow",
    purpose: "Hypothesis-led campaigns with QA before spend.",
    steps: ["Research", "Plan & hypothesis", "Copy & creative", "QA", "Launch", "Optimise"],
    service: "ad-engineering",
  },
  {
    id: "partner-gtm",
    name: "Partner GTM Workflow",
    purpose: "Ecosystem mapping through to running co-marketing programmes.",
    steps: ["Ecosystem map", "Qualification", "Proposition", "Outreach", "Co-marketing", "Partner review"],
    service: "partner-led-gtm",
  },
  {
    id: "abm",
    name: "ABM Workflow",
    purpose: "Account selection through to coordinated, sales-aligned plays.",
    steps: ["Select accounts", "Account briefs", "Committee map", "Account messaging", "Coordinated plays", "Account review"],
    service: "abm",
  },
];

/* ───────────── Technology page ───────────── */
export const techStack = [
  {
    id: "claude",
    name: "Claude Ecosystem",
    text: "Claude is our central intelligence and reasoning layer. We use its building blocks to make marketing workflows structured, reviewable and repeatable.",
    items: [
      { label: "Claude Code", text: "An agentic coding tool we use to build, run and maintain the file-based workflows and agent configurations behind each client system." },
      { label: "Claude Projects", text: "Where appropriate, a shared workspace for client context and conversations with your team." },
      { label: "CLAUDE.md", text: "A project instruction file that gives Claude persistent guidance: who the client is, rules to follow, standards to meet." },
      { label: "Agent Skills", text: "Packaged instructions and resources that teach an agent a specific, repeatable task such as a content format or a QA checklist." },
      { label: "Subagents", text: "Focused agents with their own instructions and context, used to split larger workflows into specialist roles." },
    ],
  },
  {
    id: "agents",
    name: "AI Agents",
    text: "Each marketing function has dedicated agents with defined responsibilities, so work is consistent, auditable and improvable.",
    items: [
      { label: "Defined roles", text: "Responsibilities, inputs, outputs and quality standards are written down, not implied." },
      { label: "Scoped context access", text: "Agents read only the client context relevant to their job." },
      { label: "Human checkpoints", text: "Approval gates are built into workflows for any consequential action." },
    ],
  },
  {
    id: "automation",
    name: "Marketing Automation",
    text: "Hooks and workflow automation connect steps so approved work moves between agents, people and tools without manual copying.",
    items: [
      { label: "Hooks", text: "Automatic checks and actions triggered at defined points in a workflow." },
      { label: "Scheduled workflows", text: "Recurring routines such as weekly reporting or monitoring." },
      { label: "Tool-agnostic delivery", text: "We connect to the marketing tools you already use where integrations are available." },
    ],
  },
  {
    id: "mcp",
    name: "Integrations & MCP",
    text: "The Model Context Protocol (MCP) is an open standard for connecting AI models to external tools and data sources. It's how agents can securely work with your marketing stack where connectors exist.",
    items: [
      { label: "CRM & sales tools", text: "Where supported, agents read and update prospecting and CRM data under defined permissions." },
      { label: "Analytics & search tools", text: "Where supported, performance data flows in for analysis." },
      { label: "Publishing & ad platforms", text: "Where supported, prepared work is passed to the right platform after approval." },
    ],
  },
  {
    id: "data",
    name: "Data & Analytics",
    text: "Measurement closes the loop. Performance data is stored alongside strategy so recommendations are grounded in what actually happened.",
    items: [
      { label: "Performance in the repository", text: "Results are recorded against the campaigns and content that produced them." },
      { label: "GitHub version control", text: "Every change to agent instructions, skills and workflows is versioned and reviewable." },
      { label: "Reporting", text: "Regular reports covering activity, performance and next improvements." },
    ],
  },
];

/* ───────────── Industries ───────────── */
export const industries = [
  {
    id: "b2b-saas",
    name: "B2B SaaS",
    headline: "Multi-channel GTM for software companies with limited marketing headcount.",
    text: "Established product, clear buyer, and a need for consistent demand generation across several channels at once. This is where a connected system matters most.",
    fit: ["Founder-led or small marketing teams", "Multiple GTM channels competing for attention", "Need for a repeatable pipeline motion"],
    leads: ["linkedin-led-gtm", "signal-based-outbound", "seo-aio-geo"],
  },
  {
    id: "ai-technology",
    name: "AI & Technology",
    headline: "Category education and credibility for fast-moving technical products.",
    text: "AI-native startups and technology vendors must explain something new, earn trust with technical and executive buyers, and show up where those buyers now research.",
    fit: ["New or emerging categories", "Ecosystem and partner dependence", "Buyers who research using AI platforms"],
    leads: ["seo-aio-geo", "partner-led-gtm", "community-event-led-gtm"],
  },
  {
    id: "growth-stage",
    name: "Growth-Stage B2B",
    headline: "Focused programmes for high-value accounts as deal sizes grow.",
    text: "Growth-stage companies moving upmarket need account-level precision and sales alignment without building a full marketing organization overnight.",
    fit: ["Rising average deal size", "Sales-led motions needing marketing support", "Open to AI-native operations"],
    leads: ["abm", "signal-based-outbound", "ad-engineering"],
  },
];

/* ───────────── Insights ───────────── */
export const insightTopics = [
  "Agentic Marketing",
  "Claude for Marketing",
  "AI Marketing Agents",
  "Marketing Engineering",
  "AI-Native Marketing Operations",
  "GTM Engineering",
  "SEO, AIO & GEO",
  "Signal-Based Outbound",
  "LinkedIn-Led GTM",
];

export const insightFormats = ["Blog", "Guides", "Playbooks", "Templates", "Case Studies", "Newsletter"];

/** Planned editorial topics. Clearly labelled as upcoming; no fabricated publications. */
export const plannedInsights = [
  { topic: "Agentic Marketing", title: "What makes a marketing agency 'agentic'?", format: "Blog" },
  { topic: "Claude for Marketing", title: "CLAUDE.md for marketing teams: giving your agents persistent context", format: "Guide" },
  { topic: "AI Marketing Agents", title: "Designing a specialized marketing agent: responsibilities, skills and standards", format: "Playbook" },
  { topic: "Marketing Engineering", title: "Version-controlling your marketing: why prompts and workflows belong in a repository", format: "Blog" },
  { topic: "AI-Native Marketing Operations", title: "Human-in-the-loop: where approvals belong in an agent workflow", format: "Guide" },
  { topic: "GTM Engineering", title: "Connecting seven GTM motions through one shared context", format: "Playbook" },
  { topic: "SEO, AIO & GEO", title: "SEO, AIO and GEO: how they overlap and where they don't", format: "Guide" },
  { topic: "Signal-Based Outbound", title: "Choosing buying signals worth acting on", format: "Playbook" },
  { topic: "LinkedIn-Led GTM", title: "From founder voice guide to weekly content system", format: "Template" },
];
