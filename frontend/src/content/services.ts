export type Agent = { name: string; role: string };

export type Service = {
  slug: string;
  num: string;
  name: string;
  short: string;
  /** one-line value proposition used on cards */
  value: string;
  /** brief explanation used on cards */
  summary: string;
  positioning: string;
  /** Main capabilities = sub-categories from the brief */
  capabilities: string[];
  agents: Agent[];
  seo: { title: string; description: string };
  hero: { eyebrow: string; headline: string; sub: string };
  problem: { title: string; body: string; symptoms: string[] };
  whoNeedsIt: { title: string; items: { label: string; text: string }[] };
  deliverables: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  claude: { intro: string; points: { label: string; text: string }[] };
  human: { intro: string; points: string[] };
  process: { step: string; text: string }[];
  outcomes: string[];
  /** other motions this service feeds / is fed by */
  connects: { slug: string; give: string; get: string }[];
  cta: { label: string; sub: string; contactTopic: string };
  /** nested sub-pages from the sitemap (LinkedIn only) */
  subPages?: { id: string; name: string; text: string }[];
};

export const services: Service[] = [
  /* ───────────────────────── 01 ───────────────────────── */
  {
    slug: "linkedin-led-gtm",
    num: "01",
    name: "LinkedIn-Led GTM",
    short: "LinkedIn",
    value: "Turn founder and team presence into a demand engine.",
    summary:
      "Founder-led and team-led LinkedIn growth systems that combine strategy, content engineering, audience intelligence and agent-powered execution.",
    positioning:
      "Build demand and generate business opportunities through founder-led and team-led LinkedIn growth systems.",
    capabilities: [
      "Founder-Led GTM",
      "Team-Led GTM",
      "Founder Personal Branding",
      "Executive Personal Branding",
      "LinkedIn Content Engineering",
      "LinkedIn Demand Generation",
      "LinkedIn Audience Development",
      "LinkedIn Engagement and Distribution",
    ],
    agents: [
      { name: "Founder Research Agent", role: "Studies the founder's expertise, stories, point of view and market context." },
      { name: "LinkedIn Content Strategy Agent", role: "Plans themes, formats and cadence against the ICP's real questions." },
      { name: "Content Writing Agent", role: "Drafts posts and carousels in the approved voice, from approved angles." },
      { name: "Personal Branding Agent", role: "Keeps positioning, profile and narrative consistent across every touchpoint." },
      { name: "Audience Research Agent", role: "Maps who is engaging, who matters, and what they respond to." },
      { name: "Engagement Analysis Agent", role: "Reads comments, replies and conversations to surface warm opportunities." },
      { name: "LinkedIn Performance Agent", role: "Tracks what is working and feeds it back into the next content cycle." },
    ],
    seo: {
      title: "LinkedIn-Led GTM — Founder-Led & Team-Led Growth Systems",
      description:
        "Founder-led and team-led LinkedIn go-to-market, run as a Claude-powered system: content engineering, audience intelligence and specialized agents managed by marketing specialists.",
    },
    hero: {
      eyebrow: "Service 01 · LinkedIn-Led GTM",
      headline: "Make your people the most credible channel you own.",
      sub: "For B2B companies whose buyers trust people before they trust brands. We run founder-led and team-led LinkedIn as a connected system, not a posting schedule.",
    },
    problem: {
      title: "LinkedIn is where B2B buyers form opinions, and most founders show up inconsistently.",
      body: "Founders know they should be visible, but time, voice and strategy get in the way. Agencies that ghost-write posts without business context produce content that sounds like everyone else, and nobody connects it to pipeline.",
      symptoms: [
        "Posting is sporadic and depends on the founder's calendar.",
        "Content is generic because the writer never learned the product or the buyer.",
        "Engagement is not followed up, so attention never becomes conversations.",
        "No one can say which posts influenced which opportunities.",
      ],
    },
    whoNeedsIt: {
      title: "Built for companies where the people are the brand",
      items: [
        { label: "Founder-led B2B SaaS", text: "Founders whose credibility closes deals but who have no system for being visible." },
        { label: "AI-native startups", text: "Teams defining a new category that needs a clear public point of view." },
        { label: "Teams with expert operators", text: "Sales, product and customer success leaders who could carry the story with the right support." },
        { label: "Executive-led growth-stage firms", text: "Leadership teams building trust ahead of enterprise and partner conversations." },
      ],
    },
    deliverables: [
      { title: "Founder & executive positioning", text: "A documented narrative, point of view and voice guide held in the client repository." },
      { title: "Content engineering system", text: "Themes, formats, angles and reusable structures, not a one-off content calendar." },
      { title: "Weekly content production", text: "Drafts produced by agents, edited and approved by your marketing specialist and you." },
      { title: "Audience development", text: "Targeted connection and follower growth aimed at your ICP, not vanity reach." },
      { title: "Engagement & distribution", text: "Comment strategy, amplification and conversation follow-up." },
      { title: "Performance review", text: "Reporting on content, audience quality and conversation outcomes." },
    ],
    approach: [
      { title: "Voice before volume", text: "We capture how the founder actually thinks and speaks, then encode it as context and examples agents work from." },
      { title: "Content engineered from buyer questions", text: "Topics come from ICP research and sales conversations, then become repeatable content structures." },
      { title: "Presence tied to pipeline", text: "Engagement signals are routed into outreach and ABM so attention turns into conversations." },
    ],
    claude: {
      intro: "Claude reads the founder's positioning, ICP and past performance before anything is drafted.",
      points: [
        { label: "Context-aware drafting", text: "Drafts start from the client repository: voice guide, positioning, approved stories and past feedback." },
        { label: "Skills for repeatable formats", text: "Agent Skills encode your approved post structures, hooks and editing standards." },
        { label: "Pattern reading", text: "Claude analyzes engagement history to suggest what to do more or less of. A human decides." },
      ],
    },
    human: {
      intro: "Nothing is published without human review. Your specialist owns strategy, tone and approvals.",
      points: [
        "A marketing specialist sets the content strategy and reviews every draft.",
        "The founder approves the angle and gives corrections that become permanent learning.",
        "Sensitive topics, claims and customer references always route to a person.",
      ],
    },
    process: [
      { step: "Capture", text: "Interview the founder, collect stories, past content and ICP insight into the client repository." },
      { step: "Design", text: "Define themes, formats, cadence and the agent workflow." },
      { step: "Produce", text: "Agents draft; specialists edit; the founder approves." },
      { step: "Distribute", text: "Publish, engage, and follow up on warm conversations." },
      { step: "Learn", text: "Review performance, record feedback, version improvements." },
    ],
    outcomes: [
      "A consistent, recognisable founder and team presence",
      "A growing audience made up of your ICP",
      "More inbound conversations that start from trust",
      "Content that sales can actually use in deals",
    ],
    connects: [
      { slug: "signal-based-outbound", give: "Engagement signals and warm audiences", get: "ICP insight and objection patterns" },
      { slug: "abm", give: "Content aimed at target accounts", get: "Account priorities and buying-committee roles" },
      { slug: "seo-aeo-geo", give: "Ideas validated with a live audience", get: "Search questions worth answering publicly" },
    ],
    cta: {
      label: "Discuss your LinkedIn GTM strategy",
      sub: "Tell us who the face of your company is and who needs to hear from them.",
      contactTopic: "LinkedIn-Led GTM",
    },
    subPages: [
      { id: "founder-led-gtm", name: "Founder-Led GTM", text: "Positioning the founder as the primary growth channel, with a repeatable weekly system." },
      { id: "team-led-gtm", name: "Team-Led GTM", text: "Extending the same system to sales, product and customer-facing experts so the company, not one person, carries the voice." },
      { id: "content-engineering", name: "LinkedIn Content Engineering", text: "Designing the formats, structures and review standards that make quality repeatable at volume." },
    ],
  },

  /* ───────────────────────── 02 ───────────────────────── */
  {
    slug: "signal-based-outbound",
    num: "02",
    name: "Signal-Based Outbound",
    short: "Outbound",
    value: "Reach the right prospect at the right moment, with context.",
    summary:
      "Identify relevant buying signals and engage the right prospects with contextual, personalized email and LinkedIn campaigns.",
    positioning:
      "Identify relevant buying signals and engage the right prospects with contextual, personalized outbound campaigns.",
    capabilities: [
      "ICP Research",
      "Prospect Identification",
      "Buying Signal Intelligence",
      "Intent-Based Prospecting",
      "Account and Contact Research",
      "Personalized Email Outreach",
      "LinkedIn Outbound",
      "Outbound Campaign Optimization",
    ],
    agents: [
      { name: "ICP Research Agent", role: "Turns your best customers and market data into a precise, testable ICP." },
      { name: "Prospect Research Agent", role: "Finds and researches accounts and contacts that fit." },
      { name: "Signal Detection Agent", role: "Watches for events and behaviours that suggest a prospect is ready." },
      { name: "Lead Qualification Agent", role: "Scores prospects against ICP and signal strength before outreach." },
      { name: "Personalization Agent", role: "Builds message context from real research, not mail-merge tokens." },
      { name: "Email Outreach Agent", role: "Drafts and sequences email outreach for approval and send." },
      { name: "LinkedIn Outreach Agent", role: "Prepares connection and message flows aligned to the same context." },
      { name: "Campaign Analysis Agent", role: "Reads replies and results to recommend what to change." },
    ],
    seo: {
      title: "Signal-Based Outbound — Contextual Outreach Run by Agents",
      description:
        "Signal-based outbound for B2B teams: ICP research, buying-signal intelligence and personalized email and LinkedIn outreach, run by specialized agents under human review.",
    },
    hero: {
      eyebrow: "Service 02 · Signal-Based Outbound",
      headline: "Stop emailing lists. Start responding to signals.",
      sub: "We find the prospects showing real buying context, research them properly and start conversations that make sense, at a pace a human team can't sustain alone.",
    },
    problem: {
      title: "Volume-first outbound is getting ignored.",
      body: "Buyers receive more cold messages than ever and can spot templates instantly. Lists are bought, sequences are generic, and the research that makes outreach relevant is exactly what busy teams skip.",
      symptoms: [
        "Targeting is based on firmographics alone, with no timing logic.",
        "Personalization is a first-name token and a vague compliment.",
        "Reply data never feeds back into who gets targeted next.",
        "SDR time goes into research instead of conversations.",
      ],
    },
    whoNeedsIt: {
      title: "Built for teams that need pipeline conversations now",
      items: [
        { label: "B2B SaaS with a defined ICP", text: "A clear buyer, but no reliable system for reaching them." },
        { label: "Teams without a full SDR function", text: "Founders or small sales teams doing outreach on the side." },
        { label: "Companies entering a new segment", text: "Needing fast ICP learning through real conversations." },
        { label: "Sales-led growth-stage firms", text: "Wanting higher-quality outbound without scaling headcount first." },
      ],
    },
    deliverables: [
      { title: "ICP definition & scoring model", text: "A living ICP in the client repository, refined by what converts." },
      { title: "Signal framework", text: "The specific signals that matter for your market and how to monitor them." },
      { title: "Researched prospect lists", text: "Accounts and contacts with the context behind why they were chosen." },
      { title: "Personalized campaigns", text: "Email and LinkedIn sequences built from research, ready for approval." },
      { title: "Reply handling support", text: "Triage and next-step suggestions for responses." },
      { title: "Campaign optimization reports", text: "What worked, what didn't, and what changes next." },
    ],
    approach: [
      { title: "Signals before sequences", text: "We decide who is worth contacting and why now before any message is written." },
      { title: "Research is the personalization", text: "Messages reference real, verifiable context about the account or person." },
      { title: "Feedback closes the loop", text: "Replies, objections and meetings update the ICP and signal model." },
    ],
    claude: {
      intro: "Claude does the research-and-reasoning work that normally eats a sales team's time.",
      points: [
        { label: "Reasoning over research", text: "Claude synthesizes company information into a short, usable view of why this account matters now." },
        { label: "MCP integrations", text: "Where appropriate, MCP connects agents to prospecting, CRM and sending tools your team already uses." },
        { label: "Consistent message logic", text: "Skills hold your approved claims, tone and exclusion rules so outreach stays on-brand." },
      ],
    },
    human: {
      intro: "People decide who to target, approve the messaging and own every relationship.",
      points: [
        "Specialists approve target lists and campaign logic before launch.",
        "Outreach is reviewed before send; sensitive accounts are handled manually.",
        "Meetings and replies are handed to your sales team with full context.",
      ],
    },
    process: [
      { step: "Define", text: "Sharpen the ICP and the signals that indicate fit and timing." },
      { step: "Identify", text: "Build a researched prospect set, with reasons attached." },
      { step: "Engage", text: "Run contextual email and LinkedIn campaigns after approval." },
      { step: "Qualify", text: "Triage replies and route qualified conversations to sales." },
      { step: "Optimize", text: "Analyze results and update ICP, signals and messaging." },
    ],
    outcomes: [
      "Outreach grounded in relevance rather than volume",
      "Better-qualified conversations reaching your sales team",
      "A continuously improving ICP and signal model",
      "Less manual research for your team",
    ],
    connects: [
      { slug: "linkedin-led-gtm", give: "ICP insight, objections and phrasing that resonates", get: "Warm audiences and engagement signals" },
      { slug: "abm", give: "Account research and early-stage contacts", get: "Priority accounts and committee maps" },
      { slug: "ad-engineering", give: "Audience definitions and messaging that earns replies", get: "Retargeting and awareness around prospect accounts" },
    ],
    cta: {
      label: "Plan your signal-based outbound",
      sub: "Share your ICP and we'll show which signals could drive your pipeline.",
      contactTopic: "Signal-Based Outbound",
    },
  },

  /* ───────────────────────── 03 ───────────────────────── */
  {
    slug: "seo-aeo-geo",
    num: "03",
    name: "SEO, AEO & GEO",
    short: "Search & AI",
    value: "Be found and cited, in search results and in AI answers.",
    summary:
      "Search visibility across traditional engines and AI-powered answer and discovery platforms, built on topical authority and entity clarity.",
    positioning:
      "Build search visibility across traditional search engines and AI-powered answer and discovery platforms.",
    capabilities: [
      "Technical SEO",
      "Content SEO",
      "Topical Authority Engineering",
      "Keyword and Search Intent Research",
      "Answer Engine Optimization (AEO)",
      "Generative Engine Optimization (GEO)",
      "Entity and Semantic Optimization",
      "AI Search Visibility Monitoring",
      "Content Refresh and Optimization",
    ],
    agents: [
      { name: "Keyword Research Agent", role: "Maps search demand and intent across the buyer journey." },
      { name: "Technical SEO Agent", role: "Audits crawlability, structure and performance issues." },
      { name: "Content SEO Agent", role: "Produces search-led briefs and drafts tied to intent." },
      { name: "Topic Cluster Agent", role: "Designs topic clusters that build authority, not just pages." },
      { name: "AEO/GEO Research Agent", role: "Studies how AI answer platforms describe and cite your category." },
      { name: "Content Optimization Agent", role: "Refreshes existing content for clarity, depth and citation-worthiness." },
      { name: "Search Performance Agent", role: "Tracks visibility, rankings and AI-answer presence over time." },
    ],
    seo: {
      title: "SEO, AEO & GEO — Visibility in Search and AI Answers",
      description:
        "Technical and content SEO plus answer engine optimization (AEO) and generative engine optimization (GEO), delivered by specialized agents under SEO specialist management.",
    },
    hero: {
      eyebrow: "Service 03 · SEO, AEO & GEO",
      headline: "Buyers now ask AI first. Make sure your category answers include you.",
      sub: "We build durable authority across classic search and AI answer engines: one content and entity strategy, monitored and improved continuously.",
    },
    problem: {
      title: "Discovery is splitting between search results and AI answers.",
      body: "Traditional SEO alone no longer covers how buyers research. AI platforms summarize, recommend and cite a handful of sources. Most B2B sites weren't written, structured or described clearly enough to be one of them.",
      symptoms: [
        "Content is published without a topical strategy.",
        "Nobody knows how AI platforms describe the company or its category.",
        "Existing pages decay while new ones get all the attention.",
        "SEO reporting stops at rankings and ignores AI visibility.",
      ],
    },
    whoNeedsIt: {
      title: "Built for companies with expertise worth being found",
      items: [
        { label: "B2B SaaS in a defined category", text: "Where buyers research problems before they shortlist vendors." },
        { label: "Companies with a content backlog", text: "Plenty of pages, little compounding authority." },
        { label: "Category-creating AI startups", text: "Needing clear entity definition so engines understand what they are." },
        { label: "Teams measuring only rankings", text: "Ready to track visibility where buyers now ask questions." },
      ],
    },
    deliverables: [
      { title: "Search & AI visibility baseline", text: "Where you appear today in search results and AI answers." },
      { title: "Topical authority map", text: "Clusters, pillars and supporting content tied to buyer intent." },
      { title: "Technical SEO programme", text: "Prioritized fixes with implementation guidance." },
      { title: "Entity & semantic optimization", text: "Clear, consistent description of who you are and what you do across your site." },
      { title: "Content production & refresh", text: "New content and updates built for both ranking and citation." },
      { title: "Ongoing visibility monitoring", text: "Recurring review of search and AI-answer presence." },
    ],
    approach: [
      { title: "One strategy, two surfaces", text: "Content is designed to rank and to be quotable by AI answer engines." },
      { title: "Authority over volume", text: "We build topic clusters that demonstrate depth rather than publishing for its own sake." },
      { title: "Refresh as a core motion", text: "Existing content is a compounding asset, so we maintain it deliberately." },
    ],
    claude: {
      intro: "Claude helps understand intent, structure and how information is expressed, at a scale hard to do by hand.",
      points: [
        { label: "Intent and gap analysis", text: "Claude groups queries by intent and compares coverage against what buyers actually ask." },
        { label: "Structured drafting", text: "Skills encode your editorial and SEO standards so drafts arrive consistent and reviewable." },
        { label: "No ranking promises", text: "AI answer behaviour is not fully controllable, so we measure visibility honestly and optimise on evidence." },
      ],
    },
    human: {
      intro: "SEO specialists set strategy and judge quality; subject experts supply the real expertise.",
      points: [
        "Specialists approve topic strategy, technical priorities and every published page.",
        "Your experts contribute first-hand knowledge that agents cannot invent.",
        "Claims, data and sources are checked before publishing.",
      ],
    },
    process: [
      { step: "Baseline", text: "Audit search performance, content, technical health and AI-answer presence." },
      { step: "Plan", text: "Define clusters, entity clarity and a prioritized roadmap." },
      { step: "Build", text: "Fix technical issues; create and refresh content." },
      { step: "Monitor", text: "Track search and AI visibility regularly." },
      { step: "Refine", text: "Update content and structure based on results." },
    ],
    outcomes: [
      "Stronger organic presence for high-intent topics",
      "A clearer, more consistent description of your company across the web",
      "Measurable visibility in AI-powered answers over time",
      "Content that keeps earning attention instead of decaying",
    ],
    connects: [
      { slug: "ad-engineering", give: "High-converting queries and intent data", get: "Paid keyword and messaging test results" },
      { slug: "linkedin-led-gtm", give: "Questions worth building content around", get: "Which ideas resonate with a live audience" },
      { slug: "community-event-led-gtm", give: "Content assets for events and webinars", get: "Real questions asked by communities" },
    ],
    cta: {
      label: "Audit your search and AI visibility",
      sub: "We'll look at how you appear today and where the biggest gaps are.",
      contactTopic: "SEO, AEO & GEO",
    },
  },

  /* ───────────────────────── 04 ───────────────────────── */
  {
    slug: "ad-engineering",
    num: "04",
    name: "Ad Engineering",
    short: "Paid",
    value: "Paid acquisition built like a system, not a campaign.",
    summary:
      "Google Ads and paid social planned, built and optimized through intelligent campaign strategy, copy engineering and performance analysis.",
    positioning:
      "Build, manage and optimize paid acquisition systems through intelligent campaign planning and performance analysis.",
    capabilities: [
      "Google Ads",
      "Paid Social Advertising",
      "Campaign Strategy",
      "Audience Research",
      "Keyword Analysis",
      "Ad Copy Engineering",
      "Creative Planning",
      "Conversion Tracking",
      "Campaign Optimization",
    ],
    agents: [
      { name: "Campaign Research Agent", role: "Studies market, competitors and audience before budget is spent." },
      { name: "Keyword Analysis Agent", role: "Evaluates search terms by intent, cost and relevance." },
      { name: "Campaign Planning Agent", role: "Structures campaigns, audiences and test plans." },
      { name: "Ad Copy Agent", role: "Writes and iterates ad variations from approved messaging." },
      { name: "Creative Strategy Agent", role: "Develops creative concepts and briefs tied to positioning." },
      { name: "Campaign QA Agent", role: "Checks setup, tracking and policy before anything goes live." },
      { name: "Performance Optimization Agent", role: "Analyses results and proposes budget and creative changes." },
    ],
    seo: {
      title: "Ad Engineering — Google Ads & Paid Social, Run as a System",
      description:
        "Google Ads and paid social managed by specialized agents under human control: campaign strategy, ad copy engineering, conversion tracking and continuous optimization.",
    },
    hero: {
      eyebrow: "Service 04 · Ad Engineering",
      headline: "Spend with a hypothesis. Learn with every campaign.",
      sub: "We plan, QA and optimize paid programmes through a structured workflow, so every test teaches the rest of your marketing something.",
    },
    problem: {
      title: "Paid budgets leak where strategy, copy and tracking don't connect.",
      body: "Campaigns launch without a clear hypothesis, copy is recycled from generic templates, tracking is half-configured, and learnings stay inside an ad platform dashboard that nobody else reads.",
      symptoms: [
        "Campaign structure is inherited rather than designed.",
        "Ad copy is generic because messaging isn't documented.",
        "Conversion tracking can't answer which campaigns matter.",
        "Findings never reach SEO, outbound or content teams.",
      ],
    },
    whoNeedsIt: {
      title: "Built for teams ready to scale acquisition with discipline",
      items: [
        { label: "B2B SaaS with a clear offer", text: "Needing paid demand without wasting spend on discovery." },
        { label: "Companies with existing ad accounts", text: "Spending but unsure why results move." },
        { label: "Teams adding paid to organic and outbound", text: "Wanting paid to accelerate what already works." },
        { label: "Businesses launching new products", text: "Testing messages and audiences quickly and safely." },
      ],
    },
    deliverables: [
      { title: "Campaign strategy & test plan", text: "Objectives, audiences, hypotheses and measurement logic." },
      { title: "Account structure & build", text: "Google Ads and paid social campaigns set up for clarity and control." },
      { title: "Ad copy & creative briefs", text: "Message variations tied to your documented positioning." },
      { title: "Conversion tracking setup", text: "Tracking that maps back to business outcomes." },
      { title: "Pre-launch QA", text: "A checklist-driven review before spend begins." },
      { title: "Optimization & reporting", text: "Regular performance analysis with recommended next moves." },
    ],
    approach: [
      { title: "Hypothesis-led planning", text: "Every campaign states what we're testing and how we'll know." },
      { title: "Copy as engineering", text: "Messaging is generated and tested from structured claims, audiences and proof points." },
      { title: "QA before spend", text: "A dedicated QA step reduces avoidable setup and tracking errors." },
    ],
    claude: {
      intro: "Claude accelerates the planning, writing and analysis that surround the ad platforms.",
      points: [
        { label: "Structured variation", text: "From approved claims, Claude generates copy variants within brand and platform constraints." },
        { label: "Analysis support", text: "Performance exports are summarized into patterns and proposed hypotheses." },
        { label: "Checklist QA", text: "Skills encode setup and compliance checklists applied before launch." },
      ],
    },
    human: {
      intro: "Budget, targeting and publishing decisions stay with your paid media specialist and you.",
      points: [
        "Specialists approve campaign structure, budgets and every change that spends money.",
        "Agents recommend; people decide and take the final platform action.",
        "Creative direction and brand-sensitive copy are reviewed by humans.",
      ],
    },
    process: [
      { step: "Research", text: "Audience, competitor and keyword analysis." },
      { step: "Plan", text: "Campaign structure, creative approach and tracking design." },
      { step: "QA & launch", text: "Pre-flight checks, approval, launch." },
      { step: "Optimize", text: "Regular analysis and controlled changes." },
      { step: "Share learning", text: "Findings feed back into messaging and other motions." },
    ],
    outcomes: [
      "Clear visibility into what paid is and isn't contributing",
      "Faster message testing with a documented learning trail",
      "Fewer setup and tracking mistakes",
      "Paid insight that improves organic and outbound too",
    ],
    connects: [
      { slug: "seo-aeo-geo", give: "Fast message and keyword test results", get: "Intent data and high-value topics" },
      { slug: "signal-based-outbound", give: "Retargeting and air-cover for prospects", get: "Audiences and messaging proven in replies" },
      { slug: "community-event-led-gtm", give: "Event and webinar promotion", get: "Audience insight from live engagement" },
    ],
    cta: {
      label: "Review your paid acquisition",
      sub: "Share your current accounts and goals; we'll show where structure and tracking can improve.",
      contactTopic: "Ad Engineering",
    },
  },

  /* ───────────────────────── 05 ───────────────────────── */
  {
    slug: "partner-led-gtm",
    num: "05",
    name: "Partner-Led GTM",
    short: "Partners",
    value: "Grow through ecosystems you don't have to build alone.",
    summary:
      "Strategic partnerships, co-marketing and referral programs that create growth opportunities through ecosystem relationships.",
    positioning:
      "Create growth opportunities through strategic partnerships, ecosystem relationships and collaborative go-to-market programs.",
    capabilities: [
      "Partner Research",
      "Strategic Partner Identification",
      "Partnership Development",
      "Co-Marketing Campaigns",
      "Referral Programs",
      "Technology Partnerships",
      "Ecosystem Development",
      "Partner Performance Analysis",
    ],
    agents: [
      { name: "Partner Research Agent", role: "Maps the ecosystem around your buyers and category." },
      { name: "Partner Qualification Agent", role: "Evaluates strategic fit, audience overlap and mutual value." },
      { name: "Partnership Strategy Agent", role: "Designs partnership models and joint value propositions." },
      { name: "Outreach Agent", role: "Prepares personalized partner outreach for approval." },
      { name: "Co-Marketing Agent", role: "Plans and produces joint campaigns and content." },
      { name: "Partnership Analysis Agent", role: "Tracks partner-sourced and partner-influenced activity." },
    ],
    seo: {
      title: "Partner-Led GTM — Partnerships, Co-Marketing & Referrals",
      description:
        "Partner-led go-to-market for B2B and technology companies: partner research, qualification, co-marketing and referral programs run by specialized agents and partnership specialists.",
    },
    hero: {
      eyebrow: "Service 05 · Partner-Led GTM",
      headline: "Borrow trust. Build pipeline through the companies your buyers already rely on.",
      sub: "We identify the partners worth pursuing, shape the proposition and run the co-marketing that turns relationships into opportunities.",
    },
    problem: {
      title: "Partnerships are talked about far more than they are operated.",
      body: "Most B2B companies pursue partnerships opportunistically: a few conversations, an announcement, then silence. Without research, a clear joint value proposition and someone running the programme, partners never become a growth channel.",
      symptoms: [
        "No clear view of which partners would make a real difference.",
        "Outreach is generic and one-sided.",
        "Joint campaigns happen once, not as a programme.",
        "Partner contribution isn't measured, so effort fades.",
      ],
    },
    whoNeedsIt: {
      title: "Built for companies that sit inside an ecosystem",
      items: [
        { label: "Technology & SaaS vendors", text: "With natural integration or adjacency to other platforms." },
        { label: "AI-native startups", text: "Building credibility alongside established ecosystem players." },
        { label: "Service-adjacent B2B firms", text: "Where referrals from advisors and consultants drive deals." },
        { label: "Growth-stage companies", text: "Needing channels beyond direct sales and paid." },
      ],
    },
    deliverables: [
      { title: "Ecosystem & partner map", text: "A researched view of potential partners by type and strategic value." },
      { title: "Partner qualification scorecard", text: "Transparent criteria for choosing where to invest effort." },
      { title: "Partnership proposition", text: "Joint value propositions for each partner type." },
      { title: "Outreach & development support", text: "Prepared conversations and follow-up for your team to lead." },
      { title: "Co-marketing programme", text: "Webinars, content and campaigns planned and produced together." },
      { title: "Partner performance review", text: "What each partnership contributes and where to focus next." },
    ],
    approach: [
      { title: "Fit before outreach", text: "Qualification comes first, so effort concentrates on partners that matter." },
      { title: "Value to both sides", text: "Every approach is built around what the partner gains." },
      { title: "Programme, not one-offs", text: "Recurring co-marketing and referral motions keep partnerships alive." },
    ],
    claude: {
      intro: "Claude helps make partnership work more researched and more consistent.",
      points: [
        { label: "Fit analysis", text: "Claude compares audience, offering and positioning to suggest where partnerships make sense." },
        { label: "Tailored proposals", text: "It drafts partner-specific value propositions from your context and theirs." },
        { label: "Programme memory", text: "Past conversations and outcomes remain in the repository so nothing resets between meetings." },
      ],
    },
    human: {
      intro: "Partnerships are relationships, so people lead every conversation.",
      points: [
        "Partnership specialists approve the target list and lead partner conversations.",
        "Your team owns commercial terms and relationship decisions.",
        "Agents prepare research, materials and follow-ups; they do not negotiate.",
      ],
    },
    process: [
      { step: "Map", text: "Research the ecosystem and shortlist potential partners." },
      { step: "Qualify", text: "Score fit and agree priorities." },
      { step: "Approach", text: "Prepare outreach and partner-specific propositions." },
      { step: "Activate", text: "Run co-marketing and referral initiatives." },
      { step: "Review", text: "Measure partner contribution and refine the portfolio." },
    ],
    outcomes: [
      "A prioritized, evidence-based partner pipeline",
      "Regular co-marketing instead of occasional announcements",
      "New opportunities that arrive with borrowed trust",
      "Clear understanding of which partners deserve more investment",
    ],
    connects: [
      { slug: "community-event-led-gtm", give: "Co-hosted webinars and community partnerships", get: "Community contacts and speakers" },
      { slug: "abm", give: "Warm introductions into target accounts", get: "Account lists to pursue through partners" },
      { slug: "linkedin-led-gtm", give: "Partner co-authored content", get: "Visibility that attracts inbound partner interest" },
    ],
    cta: {
      label: "Map your partner ecosystem",
      sub: "Tell us where your buyers already look for trusted advice and we'll start there.",
      contactTopic: "Partner-Led GTM",
    },
  },

  /* ───────────────────────── 06 ───────────────────────── */
  {
    slug: "abm",
    num: "06",
    name: "Account-Based Marketing",
    short: "ABM",
    value: "Focus your best effort on the accounts that matter most.",
    summary:
      "Focused, personalized programs around high-value target accounts and their buying committees, aligned with sales.",
    positioning:
      "Create focused, personalized marketing programs around high-value target accounts and buying committees.",
    capabilities: [
      "Target Account Research",
      "Account Selection and Segmentation",
      "Buying Committee Intelligence",
      "Account-Specific Messaging",
      "Personalized Campaigns",
      "Multi-Channel Account Engagement",
      "Sales and Marketing Alignment",
      "Account Performance Analysis",
    ],
    agents: [
      { name: "Account Research Agent", role: "Builds a deep, current view of each target account." },
      { name: "Account Scoring Agent", role: "Ranks accounts by fit, need and engagement." },
      { name: "Buying Committee Research Agent", role: "Maps roles, influence and likely concerns inside each account." },
      { name: "Personalization Agent", role: "Adapts messaging to the account and each stakeholder." },
      { name: "Campaign Coordination Agent", role: "Keeps multi-channel touches sequenced and consistent." },
      { name: "Account Analytics Agent", role: "Tracks account-level engagement and progress." },
    ],
    seo: {
      title: "Account-Based Marketing (ABM) — Programs for High-Value Accounts",
      description:
        "ABM for B2B teams: target account research, buying committee intelligence and personalized multi-channel programs, coordinated by specialized agents and managed by ABM specialists.",
    },
    hero: {
      eyebrow: "Service 06 · Account-Based Marketing",
      headline: "Treat your top 50 accounts like they are the only accounts.",
      sub: "ABM only works when research, messaging and coordination are precise. We run that system, so your sales team enters each account already understood.",
    },
    problem: {
      title: "ABM fails when it's \"personalized\" in name only.",
      body: "True account-based programmes demand deep research, role-specific messaging and tight sales alignment per account. That workload is why most ABM programs shrink into slightly customized mass campaigns.",
      symptoms: [
        "Target lists are chosen by gut feel or sales preference alone.",
        "Messaging is tiered but not truly account-specific.",
        "Marketing and sales run separate plays on the same accounts.",
        "Account progress is hard to see or report.",
      ],
    },
    whoNeedsIt: {
      title: "Built for high-value, committee-based sales",
      items: [
        { label: "Enterprise & mid-market B2B SaaS", text: "Selling to multiple stakeholders with long cycles." },
        { label: "Companies with high ACV", text: "Where winning one account justifies serious effort." },
        { label: "Sales-led teams", text: "Wanting marketing to support named accounts directly." },
        { label: "AI & technology vendors", text: "Entering strategic accounts that need education and trust." },
      ],
    },
    deliverables: [
      { title: "Target account selection", text: "Scored and segmented accounts with documented rationale." },
      { title: "Account intelligence briefs", text: "Business context, priorities and trigger events per account." },
      { title: "Buying committee maps", text: "Roles, likely concerns and engagement approach." },
      { title: "Account-specific messaging", text: "Narratives and assets tailored to account and stakeholder." },
      { title: "Coordinated multi-channel plays", text: "Sequenced email, LinkedIn, content and event touches." },
      { title: "Account progress reporting", text: "Engagement and stage movement per account, shared with sales." },
    ],
    approach: [
      { title: "Fewer accounts, deeper work", text: "We choose depth over breadth and let research drive every touch." },
      { title: "Committee-first thinking", text: "Messaging addresses each stakeholder's real concerns." },
      { title: "Sales in the loop", text: "Plays are agreed with sales and reported back to them." },
    ],
    claude: {
      intro: "Claude makes account-level depth economically possible.",
      points: [
        { label: "Account synthesis", text: "Claude condenses public information into briefs a salesperson can read in minutes." },
        { label: "Role-specific variants", text: "One account narrative becomes tailored messaging for each stakeholder." },
        { label: "Shared context", text: "Insights from outbound, LinkedIn and events enrich the account record." },
      ],
    },
    human: {
      intro: "ABM specialists run strategy and the sales relationship; agents handle the heavy research and drafting.",
      points: [
        "Specialists and sales jointly select target accounts.",
        "Every account play and message is reviewed before use.",
        "Sales owns the conversations; marketing supplies the context and air-cover.",
      ],
    },
    process: [
      { step: "Select", text: "Define criteria; score and tier accounts with sales." },
      { step: "Research", text: "Build account briefs and committee maps." },
      { step: "Plan", text: "Design account-specific plays and messaging." },
      { step: "Engage", text: "Run coordinated multi-channel touches." },
      { step: "Review", text: "Track account progress and adjust with sales." },
    ],
    outcomes: [
      "Sales and marketing working the same accounts with the same context",
      "More relevant engagement from buying committees",
      "Greater visibility of account progress",
      "A repeatable ABM motion that scales beyond a handful of accounts",
    ],
    connects: [
      { slug: "signal-based-outbound", give: "Priority accounts and committee maps", get: "Prospect research and signal detection" },
      { slug: "community-event-led-gtm", give: "Target-account invite lists", get: "Accounts that surface through events" },
      { slug: "partner-led-gtm", give: "Accounts to pursue via partner introductions", get: "Warm paths into named accounts" },
    ],
    cta: {
      label: "Design your ABM programme",
      sub: "Bring your top accounts and we'll show how a coordinated play could work.",
      contactTopic: "Account-Based Marketing",
    },
  },

  /* ───────────────────────── 07 ───────────────────────── */
  {
    slug: "community-event-led-gtm",
    num: "07",
    name: "Community & Event-Led GTM",
    short: "Community & Events",
    value: "Turn live engagement into relationships and pipeline.",
    summary:
      "Build demand and relationships through communities, webinars and conferences, with a clear path from event to pipeline.",
    positioning:
      "Build demand, relationships and business opportunities through communities, events and audience engagement.",
    capabilities: [
      "Community Development",
      "Community Engagement",
      "Event Strategy",
      "Event-Led Demand Generation",
      "Webinar Campaigns",
      "Conference Marketing",
      "Community Partnerships",
      "Event-to-Pipeline Programs",
      "Post-Event Lead Engagement",
    ],
    agents: [
      { name: "Community Research Agent", role: "Finds where your buyers gather and what matters to them." },
      { name: "Community Engagement Agent", role: "Prepares contributions, prompts and follow-ups for the community team." },
      { name: "Event Strategy Agent", role: "Plans formats, topics and objectives for events and webinars." },
      { name: "Event Promotion Agent", role: "Builds the promotion plan and assets across channels." },
      { name: "Audience Engagement Agent", role: "Supports before-, during- and after-event interaction." },
      { name: "Event Lead Qualification Agent", role: "Sorts attendees and engagement by relevance and intent." },
      { name: "Event Performance Agent", role: "Reviews outcomes against the event-to-pipeline plan." },
    ],
    seo: {
      title: "Community & Event-Led GTM — Webinars, Events & Communities",
      description:
        "Community and event-led go-to-market for B2B: event strategy, webinar campaigns, community engagement and post-event lead follow-up run by specialized agents and specialists.",
    },
    hero: {
      eyebrow: "Service 07 · Community & Event-Led GTM",
      headline: "Events shouldn't end when the room empties.",
      sub: "We plan communities, webinars and conference presence around one outcome: relationships that turn into pipeline, with follow-up that actually happens.",
    },
    problem: {
      title: "Events generate energy, then lose it in the follow-up gap.",
      body: "Teams invest heavily in webinars and conferences, then struggle with promotion, lead sorting and timely follow-up. Communities, meanwhile, need consistent presence that most marketing teams cannot spare.",
      symptoms: [
        "Events are planned around logistics, not pipeline goals.",
        "Promotion starts too late and reaches the wrong people.",
        "Attendee lists sit unqualified for days or weeks.",
        "Community engagement is occasional rather than consistent.",
      ],
    },
    whoNeedsIt: {
      title: "Built for companies whose buyers learn in groups",
      items: [
        { label: "Technology & AI companies", text: "Where practitioner communities shape purchasing opinions." },
        { label: "B2B SaaS running webinars", text: "Wanting webinars to feed pipeline, not just registrations." },
        { label: "Teams attending or sponsoring conferences", text: "Needing a clear before-during-after plan." },
        { label: "Companies building their own community", text: "Needing structure and consistent engagement." },
      ],
    },
    deliverables: [
      { title: "Community & event strategy", text: "Where to show up, in what format, with what objective." },
      { title: "Webinar & event campaigns", text: "End-to-end promotion, content and engagement plans." },
      { title: "Conference marketing plans", text: "Pre-event outreach, on-site support and post-event follow-up." },
      { title: "Community engagement support", text: "Ongoing, human-approved participation." },
      { title: "Attendee qualification", text: "Prioritized follow-up lists with context." },
      { title: "Event-to-pipeline reporting", text: "What each event contributed and what to change." },
    ],
    approach: [
      { title: "Pipeline plan first", text: "Every event starts with the follow-up and conversion path." },
      { title: "Be useful in the community", text: "Participation is value-led, not promotional." },
      { title: "Fast, relevant follow-up", text: "Qualification and tailored next steps happen within days, not weeks." },
    ],
    claude: {
      intro: "Claude shortens the distance between an event and a relevant conversation.",
      points: [
        { label: "Promotion and content", text: "Claude drafts invitations, session descriptions and recap content from approved material." },
        { label: "Attendee context", text: "It combines registration and engagement data with account context to prioritize follow-up." },
        { label: "Community listening", text: "It summarizes themes from community discussions to inform content and positioning." },
      ],
    },
    human: {
      intro: "Communities are built on people, and ours are visible and accountable.",
      points: [
        "Community specialists review and post every public contribution.",
        "Event leads own relationships with speakers, partners and attendees.",
        "Follow-up messages are approved before they reach attendees.",
      ],
    },
    process: [
      { step: "Plan", text: "Define objectives, audience and event-to-pipeline path." },
      { step: "Promote", text: "Run targeted promotion before the event." },
      { step: "Engage", text: "Support interaction before, during and after the session." },
      { step: "Qualify", text: "Sort attendees and engagement by relevance." },
      { step: "Convert", text: "Follow up fast with context and review the results." },
    ],
    outcomes: [
      "Events and communities tied explicitly to pipeline goals",
      "Timely, relevant follow-up with attendees",
      "Consistent community presence without burning your team",
      "Audience insight that improves content, ABM and paid",
    ],
    connects: [
      { slug: "abm", give: "Engaged accounts and attendee intelligence", get: "Target-account invite lists" },
      { slug: "partner-led-gtm", give: "Co-hosted events with partners", get: "Partner communities and speakers" },
      { slug: "seo-aeo-geo", give: "Real community questions to answer publicly", get: "Content assets for sessions and recaps" },
    ],
    cta: {
      label: "Plan an event-to-pipeline programme",
      sub: "Tell us about your next event or community and we'll map the path to pipeline.",
      contactTopic: "Community & Event-Led GTM",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
