export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Article = {
  slug: string;
  topic: string;
  format: "Blog" | "Guide" | "Playbook" | "Template";
  title: string;
  description: string;
  publishedAt: string; // ISO date
  readingMinutes: number;
  dek: string;
  sections: ArticleSection[];
  takeaways: string[];
  relatedServices: string[]; // service slugs
  relatedOsLayers?: string[];
};

export const articles: Article[] = [
  {
    slug: "what-makes-a-marketing-agency-agentic",
    topic: "Agentic Marketing",
    format: "Blog",
    title: "What makes a marketing agency ‘agentic’?",
    description:
      "‘AI-powered’ usually means an agency uses ChatGPT to draft faster. Agentic means something structurally different: specialized agents, persistent context and human-managed execution. Here's the distinction and why it matters.",
    publishedAt: "2026-12-01",
    readingMinutes: 6,
    dek: "Most agencies that claim to ‘use AI’ have added a tool to an unchanged process. An agentic agency has changed the process itself.",
    sections: [
      {
        heading: "The claim everyone is making",
        paragraphs: [
          "Open any agency's homepage today and you'll find some version of “AI-powered marketing.” In practice, that usually means a few things: a strategist pastes a brief into ChatGPT to speed up a first draft, a tool auto-generates ad variants, or a chatbot answers website visitors. These are real time-savers. They are not a different operating model — they're the same agency, with the same handoffs and the same bottlenecks, doing the same work slightly faster.",
          "“Agentic” describes something structurally different: marketing work that is executed by specialized, persistent agents operating against a shared understanding of your business, under human management, rather than by a person manually running each task with an AI assistant open in another tab.",
        ],
      },
      {
        heading: "Three questions that tell them apart",
        paragraphs: [
          "If you want to tell whether an agency (or an internal team) is actually agentic, or just using AI tools inside an unchanged process, three questions do most of the work:",
        ],
        list: [
          "Does the system remember your business, or does every session start from zero? An AI-assisted process re-explains your ICP, positioning and voice every time someone opens a new chat. An agentic one keeps that context in a structured, versioned place the agents read from automatically.",
          "Is there a dedicated agent per function, or one generalist prompt for everything? “Write me a LinkedIn post” and “research this account's buying committee” are different jobs needing different inputs, tools and quality bars. Specialized agents hold specific responsibilities, instructions and skills — they aren't the same prompt reused for everything.",
          "Does the system improve on its own mistakes, or does every correction get lost after the session ends? When a human fixes an agent's output, does that correction change how the agent behaves next time, or does the same mistake get made again next week?",
        ],
      },
      {
        heading: "Why the distinction is commercial, not just technical",
        paragraphs: [
          "This isn't a semantic argument. It changes what you're buying. An agency that “uses AI tools” is selling you faster execution of the same deliverables, at the same quality variance, because the underlying process hasn't changed — a person is still the single point of context, still the bottleneck on every decision, still reconstructing your business from memory each time.",
          "An agentic agency is selling you an operated system: a shared, persistent model of your business that every specialized agent reads from, a human layer that manages quality and approves what matters, and a feedback loop that means the fifth campaign is measurably better-informed than the first — not because someone got faster at typing, but because the system itself accumulated knowledge.",
        ],
      },
      {
        heading: "What to look for before you buy",
        paragraphs: [
          "If an agency can't describe where your business context actually lives, how it's kept current, and what happens to a correction you give them next month, it's very likely AI-assisted rather than agentic — whatever the homepage says. Ask to see the system, not just the output.",
        ],
      },
    ],
    takeaways: [
      "“AI-powered” usually means a faster version of an unchanged process.",
      "Agentic means specialized agents, persistent business context, and human-managed execution — a structurally different model.",
      "Test it with three questions: persistent context, specialized agents, and whether corrections actually change future behavior.",
    ],
    relatedServices: ["linkedin-led-gtm", "signal-based-outbound"],
    relatedOsLayers: ["Client Context", "Marketing Agents"],
  },
  {
    slug: "claude-md-for-marketing-teams",
    topic: "Claude for Marketing",
    format: "Guide",
    title: "CLAUDE.md for marketing teams: giving your agents persistent context",
    description:
      "A practical look at how a CLAUDE.md-style context file works for a marketing function: what belongs in it, what doesn't, and how it keeps every agent working from the same understanding of your business.",
    publishedAt: "2026-12-05",
    readingMinutes: 7,
    dek: "The single biggest difference between a one-off AI prompt and a working marketing agent is what the agent knows before you ask it anything.",
    sections: [
      {
        heading: "The problem persistent context solves",
        paragraphs: [
          "Ask a generic AI assistant to write LinkedIn content for your business, and the first thing it needs from you is everything: who you sell to, what makes you different, how you talk, what's already been tried, what worked and what didn't. You either type all of that out every session, or you skip it and get generic output.",
          "A CLAUDE.md-style context file — a structured, version-controlled document that an agent reads automatically before doing any work — solves this by making that business understanding persistent rather than re-typed. The agent starts every task already knowing your ICP, your positioning, your voice and your history, the same way a well-briefed new hire would after reading your team's onboarding doc, except the agent re-reads it every single time, not just once.",
        ],
      },
      {
        heading: "What belongs in a marketing context file",
        paragraphs: ["In our delivery model, the client repository that underpins this kind of file typically holds:"],
        list: [
          "Business and product information — what you sell, to whom, and why it matters.",
          "ICP and buyer personas — who the agent is writing for and researching on your behalf.",
          "Positioning and messaging — the language and claims that are approved to use.",
          "Brand voice — tone, vocabulary and the things you don't say.",
          "Competitor intelligence — so agents don't accidentally echo a competitor's exact phrasing or claims.",
          "Campaign history and performance — what's already been tried, and what the results were.",
          "Approved decisions and feedback — standing instructions from past corrections, not just the original brief.",
        ],
      },
      {
        heading: "What doesn't belong in it",
        paragraphs: [
          "A context file that tries to hold everything becomes as unusable as having no context file at all. The discipline is keeping it to what agents need before acting, and keeping it current — a stale context file that still claims an old pricing model or a persona you've since dropped is worse than no file, because it actively misleads the agent.",
          "This is why context belongs in a structured, versioned repository rather than a static document someone writes once and forgets: it needs the same update discipline as any other piece of infrastructure your marketing depends on.",
        ],
      },
      {
        heading: "Context plus orchestration, not context alone",
        paragraphs: [
          "A context file on its own doesn't execute anything. It's the first of six layers in a working agentic system: Claude reads that context to reason about your business and coordinate the right specialized agent for a given task; agents execute against it; a human layer manages, reviews and approves; and performance feeds back into the knowledge base so the context — and the agents reading it — keep improving.",
        ],
      },
    ],
    takeaways: [
      "Persistent business context removes the need to re-explain your business every time an agent is asked to do something.",
      "A marketing context file holds ICP, positioning, voice, competitor intelligence, campaign history and approved decisions — kept current, not written once.",
      "Context only works alongside orchestration, specialized agents and human review — it's one layer of a six-layer system, not a replacement for the rest.",
    ],
    relatedServices: ["linkedin-led-gtm", "abm"],
    relatedOsLayers: ["Client Context", "Claude Intelligence & Orchestration", "Knowledge & Learning"],
  },
  {
    slug: "connecting-seven-gtm-motions-through-shared-context",
    topic: "GTM Engineering",
    format: "Playbook",
    title: "Connecting seven GTM motions through one shared context",
    description:
      "LinkedIn, outbound, SEO, paid, partnerships, ABM and events are usually run as separate workstreams with separate tools and no shared memory. Here's what changes when they share one context layer instead.",
    publishedAt: "2026-12-08",
    readingMinutes: 7,
    dek: "Most go-to-market stacks run seven motions as seven silos. The opportunities that get lost live in the gaps between them.",
    sections: [
      {
        heading: "The default: seven motions, seven silos",
        paragraphs: [
          "In a typical GTM org, LinkedIn content, outbound, SEO, paid ads, partnerships, ABM and events are each run by a different person or vendor, often with a different tool, and almost never with a shared memory of what the others have learned. An objection that keeps surfacing in sales calls doesn't automatically reach the content calendar. A keyword cluster that's converting in organic search doesn't automatically become a paid test. An engaged webinar attendee doesn't automatically become an ABM target.",
          "None of this is because the people running these motions aren't capable — it's because there's no structural mechanism connecting them. Each motion has its own brief, its own backlog, its own definition of what “done” looks like.",
        ],
      },
      {
        heading: "What a shared context layer changes",
        paragraphs: [
          "When all seven motions read from and write to the same underlying context — the same ICP intelligence, positioning, campaign history and performance data — insight generated in one motion becomes an input the others can use without a separate hand-off meeting. Some examples that fall directly out of running this way:",
        ],
        list: [
          "An ICP insight surfaced in outbound replies — the exact objection or phrase that gets a response — can inform the next week's LinkedIn content topics.",
          "Search performance data showing which queries and messages convert can inform which keywords and angles get tested in paid campaigns.",
          "Event engagement — who attended, who asked questions, who stayed to the end — can directly create or refine a target-account list for ABM.",
          "Partner ecosystem relationships can surface warm paths into accounts that outbound and ABM are already trying to reach cold.",
        ],
      },
      {
        heading: "This requires engineering, not willpower",
        paragraphs: [
          "Telling seven teams to “communicate more” doesn't produce this kind of connection reliably — it depends on someone remembering to flag something in a meeting that may not happen for another two weeks. Making it structural means the context each motion's agents read and write is the same context, in the same place, updated continuously rather than synced on a schedule.",
          "That's the role of the shared Client Context layer in an agentic marketing system: one underlying model of the business that LinkedIn, outbound, SEO/AEO/GEO, ad engineering, partner, ABM and event agents all draw from and contribute back to, with Claude reasoning across all of it rather than each motion operating as an isolated project.",
        ],
      },
    ],
    takeaways: [
      "Running seven GTM motions as separate silos loses the insight that happens at the seams between them.",
      "A shared context layer lets an insight from one motion — an outbound objection, a search query, an event signal — become an input for another, without a manual hand-off.",
      "This has to be engineered into the system's context layer; it isn't a habit you can instill by asking teams to talk more.",
    ],
    relatedServices: ["signal-based-outbound", "abm", "partner-led-gtm"],
    relatedOsLayers: ["Client Context", "Knowledge & Learning"],
  },
  {
    slug: "seo-aeo-geo-how-they-overlap",
    topic: "SEO, AEO & GEO",
    format: "Guide",
    title: "SEO, AEO and GEO: how they overlap and where they don't",
    description:
      "Search visibility now spans traditional search engines, AI-powered answer engines and generative discovery platforms. A practical breakdown of what each one actually optimizes for.",
    publishedAt: "2026-12-10",
    readingMinutes: 6,
    dek: "“We do SEO” used to be a complete answer. It no longer covers how most people find an answer to a question.",
    sections: [
      {
        heading: "Three different systems, three different jobs",
        paragraphs: [
          "Technical and content SEO are about ranking in traditional search engine results — Google and Bing's organic listings. AEO, answer engine optimization, is about how your content is retrieved, summarized and cited inside AI-powered answer experiences like AI Overviews and AI-native search tools. GEO, generative engine optimization, is about whether your business shows up as an answer, a recommendation or a citation inside generative AI platforms and chat-based assistants when someone asks a question your business is relevant to.",
          "These overlap significantly — strong topical authority and clear, well-structured content helps all three — but they are not the same discipline, and optimizing only for one leaves real visibility on the table in the others.",
        ],
      },
      {
        heading: "Where they overlap",
        paragraphs: ["All three reward broadly similar fundamentals:"],
        list: [
          "Topical authority — consistent, in-depth coverage of a subject area, not one-off posts chasing individual keywords.",
          "Clear entity definition — being unambiguous about what your business is, what it does and who it's for, in ways a machine can parse as well as a person.",
          "Content that directly answers a specific question, rather than circling a topic without committing to a clear position.",
          "Technical accessibility — content that can actually be crawled, parsed and retrieved cleanly.",
        ],
      },
      {
        heading: "Where they diverge",
        paragraphs: [
          "Traditional SEO still rewards things that AEO and GEO largely don't directly optimize for: backlink profiles, on-page keyword structure, Core Web Vitals and SERP feature competition. A page can rank well in classic organic search through strong technical execution even if an AI answer engine never cites it.",
          "AEO and GEO instead reward how easily a system can extract a clean, quotable, correctly-attributed answer from your content — which means structure, directness and semantic clarity often matter more than keyword density. A page that technically ranks fine in Google can still be invisible to an AI answer engine if its actual answer is buried in marketing copy rather than stated plainly.",
          "Monitoring also differs: traditional SEO has mature tools for rank tracking. Monitoring AI search visibility — whether and how your business is being cited or recommended inside AI answers — is a newer and less standardized practice, and treating it as an afterthought means you won't notice if your visibility there is actually declining.",
        ],
      },
      {
        heading: "The practical implication",
        paragraphs: [
          "Treating SEO, AEO and GEO as one undifferentiated “search” bucket means optimizing for the system you understand best and hoping the others follow along. They don't always. A content and technical program built for all three — not just the one with the longest track record — is what it actually takes to be found across how people search today.",
        ],
      },
    ],
    takeaways: [
      "SEO, AEO and GEO share topical authority and entity clarity as fundamentals, but reward different specific signals.",
      "Traditional SEO still depends on backlinks and technical ranking factors that AI answer engines don't directly weigh.",
      "AI answer visibility depends on how cleanly an answer can be extracted and attributed — and needs its own monitoring, not a rank tracker repurposed.",
    ],
    relatedServices: ["seo-aeo-geo", "ad-engineering"],
    relatedOsLayers: ["Marketing Agents", "Marketing Execution & Outcomes"],
  },
  {
    slug: "choosing-buying-signals-worth-acting-on",
    topic: "Signal-Based Outbound",
    format: "Playbook",
    title: "Choosing buying signals worth acting on",
    description:
      "Not every signal is worth a message. A practical framework for distinguishing buying signals that justify outreach from noise that just adds volume to a sequence tool.",
    publishedAt: "2026-12-12",
    readingMinutes: 6,
    dek: "A job change, a funding round and a job posting are all ‘signals’ — but they don't mean the same thing, and treating them the same is why so much signal-based outbound reads as generic.",
    sections: [
      {
        heading: "Why ‘signal-based’ so often isn't",
        paragraphs: [
          "Most outbound tools today can surface dozens of “signals” — job changes, funding announcements, headcount growth, technology installs, content engagement, job postings. The volume of available signals has grown much faster than the discipline of deciding which ones actually justify a message, which is why so much “signal-based” outbound still reads as a generic template with a signal-shaped mail-merge field dropped in.",
          "A signal is only useful if it changes what you'd say, or whether you'd say anything at all. If the same message goes out regardless of which signal triggered it, the signal wasn't really driving the outreach — it was decorating it.",
        ],
      },
      {
        heading: "A simple test for signal quality",
        paragraphs: ["Before building a sequence around a signal, three questions are worth asking:"],
        list: [
          "Does this signal indicate an actual change in need, not just a change in circumstance? A new VP of Marketing is a circumstance change; that VP posting about a specific unsolved problem in their first 60 days is a need signal.",
          "Is the timing window meaningful? Some signals (a funding announcement) create a brief window where budget conversations are plausible; others (a company's founding year) never change and shouldn't be treated as time-sensitive triggers.",
          "Can you write a message that would read as oddly specific if the signal were false? If your opener would sound exactly as plausible to someone who didn't have the signal, it isn't doing any work.",
        ],
      },
      {
        heading: "Intent beats identity",
        paragraphs: [
          "Firmographic and technographic data — company size, industry, tech stack — describe who a prospect is. Intent and engagement signals describe what they're doing right now. The second category is generally worth more per message, because it's closer to an actual moment of need, but it's also harder to detect reliably and requires research, not just a data feed.",
          "A workable approach treats firmographic fit as a qualifying filter — is this even the right kind of account — and intent signals as the trigger that decides timing and message content. Using firmographic data alone as the trigger is how outbound ends up personalized only in the first line and generic everywhere else.",
        ],
      },
      {
        heading: "What this means operationally",
        paragraphs: [
          "Signal detection, account and contact research, and message personalization are not independent steps that can be automated in isolation — the signal a research step surfaces needs to directly shape what a personalization step writes, which needs to connect to qualification criteria from ICP research. Treating any one of these as a standalone automation, disconnected from the others, is how signal-based outbound quietly becomes volume-based outbound with extra data fields.",
        ],
      },
    ],
    takeaways: [
      "A signal only justifies a message if it would change what you say — otherwise it's decoration, not a trigger.",
      "Test signal quality against need, timing and specificity, not just availability in your data provider.",
      "Firmographic data filters who qualifies; intent signals should decide timing and message content — not the reverse.",
    ],
    relatedServices: ["signal-based-outbound", "linkedin-led-gtm"],
    relatedOsLayers: ["Marketing Agents", "Human Agent Management"],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
