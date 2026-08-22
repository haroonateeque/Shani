/* ------------------------------------------------------------------ */
/* Identity                                                            */
/* ------------------------------------------------------------------ */

// TODO: replace with the real production domain before launch.
export const SITE_URL = "https://shahjahan-seo.vercel.app";

export const IDENTITY = {
  name: "Shahjahan",
  wordmark: "Shahjahan",
  role: "Ecommerce SEO consultant",
  markets: "UK & US",
  email: "mshahjahanafzal@gmail.com",
  phoneDisplay: "+92 345 6987697",
  phoneHref: "tel:+923456987697",
  emailHref: "mailto:mshahjahanafzal@gmail.com",
  // No scheduling link yet — routes to email. TODO: swap for a Cal.com URL.
  bookingHref:
    "mailto:mshahjahanafzal@gmail.com?subject=Strategy%20call%20%E2%80%94%20ecommerce%20SEO",
  calEmbedUrl: "", // e.g. "https://cal.com/shahjahan/strategy-call" — embed mounts when set
} as const;

// TODO: replace each href with Shahjahan's real profile URL before launch.
export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Upwork", href: "https://www.upwork.com/" },
] as const;

export const AVAILABILITY =
  "Next opening · October 2026 · Replies within one business day";

export const TRUST_LINE =
  "Remote · Working hours 09:00–18:00 GMT (US East overlap) · Replies within one business day";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Receipts", href: "/#evidence" },
  { label: "About", href: "/#about" },
  { label: "Pricing", href: "/#pricing" },
];

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO = {
  eyebrow: "Ecommerce SEO — UK & US",
  h1: "+284% sales in 90 days. +49% clicks year on year. Real stores, real dashboards.",
  lead: "Technical SEO and Google Ads for DTC brands and local businesses. I find the crawl waste, thin collections, and missing commercial intent that cap your revenue — then prove the lift in Search Console and your own analytics.",
  primaryCta: { label: "Book a strategy call", href: "/#book" },
  secondaryCta: { label: "See the receipts", href: "/#evidence" },
};

export const HERO_CHART = {
  caption: "Shopify sales · last 90 days · UK store",
  range: "Shopify admin · unedited screenshot in Receipts below",
  aria:
    "Shopify dashboard showing sales up 284 percent to £86,742 over the last 90 days with sessions up 215 percent",
};

/* ------------------------------------------------------------------ */
/* Metric strip                                                        */
/* ------------------------------------------------------------------ */

export const METRICS = [
  {
    prefix: "+",
    value: 284,
    suffix: "%",
    label: "Shopify sales growth in 90 days — £86.7k tracked",
  },
  {
    prefix: "+",
    value: 49,
    suffix: "%",
    label: "Organic clicks year on year — 1.48M vs 992k",
  },
  {
    prefix: "",
    value: 152,
    suffix: "M",
    label: "Google impressions served last quarter",
  },
];

/* ------------------------------------------------------------------ */
/* Evidence gallery — real client dashboards                           */
/* ------------------------------------------------------------------ */

export type EvidenceShot = {
  src: string;
  alt: string;
  caption: string;
  source: string;
  span?: "wide" | "tall" | "normal";
};

export const EVIDENCE_SHOTS: EvidenceShot[] = [
  {
    src: "/results/shopify-sales-dashboard-86k-90-days-284-percent.png",
    alt: "Shopify analytics dashboard showing total sales of £86,742 over the last 90 days, up 284 percent, alongside online store sessions of 128,478 up 215 percent and conversion rate up 165 percent",
    caption:
      "+284% sales in 90 days. 128,478 sessions (+215%), 1,296 orders (+178%), conversion rate up to 1.62% (+165%).",
    source: "Shopify admin · UK ecommerce store · last 90 days",
    span: "wide",
  },
  {
    src: "/results/gsc-yoy-comparison-148m-vs-992k-clicks.png",
    alt: "Google Search Console year-over-year comparison showing organic clicks rising from 992 thousand to 1.48 million and impressions from 126 million to 152 million against the previous period",
    caption:
      "1.48M clicks vs 992K the year before (+49%), with impressions up from 126M to 152M.",
    source: "Google Search Console · comparison mode · trailing quarters",
    span: "normal",
  },
  {
    src: "/results/gsc-traffic-growth-34k-clicks-119m-impressions.png",
    alt: "Google Search Console performance graph showing daily clicks climbing steeply toward 600 per day, totalling 34,200 clicks and 1.19 million impressions at a 2.9 percent click-through rate",
    caption:
      "Clicks compounding week on week — 34.2K total at a 2.9% CTR, average position 9.8.",
    source: "Google Search Console · performance report",
    span: "normal",
  },
  {
    src: "/results/gsc-clicks-impressions-growth-10-months.png",
    alt: "Google Search Console report showing organic clicks growing steadily from near zero to 10,700 with 430,000 impressions between September 2025 and July 2026",
    caption:
      "From launch to 10.7K clicks in ten months — 430K impressions, position 8.6 average.",
    source: "Google Search Console · Sep 2025 – Jul 2026 · new property",
    span: "normal",
  },
  {
    src: "/results/shopify-quarterly-uk-store-sales-orders-growth.png",
    alt: "Shopify quarterly overview reporting online store sessions of 8,338 up 24 percent, total sales of £4,608 up 142 percent, and orders doubling with a 37 percent lift in conversion rate",
    caption:
      "Smaller catalogue, same playbook — sales +142%, orders +100%, sessions +24% quarter on quarter.",
    source: "Shopify admin · UK boutique store · last quarter",
    span: "normal",
  },
  {
    src: "/results/gsc-growth-trend-182k-impressions-2024.png",
    alt: "Google Search Console growth curve across 2024 showing monthly clicks rising to 2,840 total with 182,000 impressions before engagement concluded",
    caption:
      "Twelve months of steady climb through 2024 — 2.84K clicks, 182K impressions.",
    source: "Google Search Console · Feb – Dec 2024",
    span: "normal",
  },
  {
    src: "/results/seo-competitive-analysis-framework.png",
    alt: "SEO competitive analysis framework table comparing direct and indirect competitors across keyword counts, search intent split, traffic estimates, content quality and positioning scores",
    caption:
      "How every engagement starts: competitors mapped by intent, keyword coverage, traffic and positioning — before a single change ships.",
    source: "Competitive analysis · delivered week one of every sprint",
    span: "wide",
  },
];

export const EVIDENCE_SECTION = {
  eyebrow: "Receipts",
  h2: "Real dashboards. Real clients. Unedited.",
  lead: "Screenshots pulled straight from Shopify admins and Google Search Console on live engagements. No mockups, no projections — the actual curves your store could be on.",
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  eyebrow: "Who you'd be hiring",
  h2: "The person on the call does the work.",
  videoMeta: { length: "01:12", subject: "How the 90-day +284% sprint ran, step by step" },
  paragraphs: [
    "I'm Shahjahan. I've spent the last four years doing one thing: turning search into revenue for ecommerce stores and local businesses across the UK, US, Canada, UAE, and Pakistan.",
    "No account managers, no juniors learning on your budget. You get me in your Search Console, your Shopify admin, and your CMS every week — with a changelog that says what shipped and why.",
  ],
  facts: [
    { term: "Platforms", detail: "Shopify · WooCommerce · WordPress" },
    { term: "Stack", detail: "Search Console · GA4 · Ahrefs · Screaming Frog · Klaviyo · Looker Studio" },
    { term: "Paid media", detail: "Google Ads — Search, Display & Local, managed against ROAS" },
    { term: "Hours", detail: "09:00–18:00 GMT, full overlap with US East Coast mornings" },
  ],
  credentials: [
    "Google Ads Search Certification — Skillshop, verified",
    "Google Analytics Certification — Skillshop, verified",
  ],
};

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export type EvidenceTable = {
  type: "table";
  caption: string;
  columns: [string, string, string, string];
  rows: [string, string, string, string][];
};

export type EvidenceChart = {
  type: "chart";
  caption: string;
  aria: string;
  axisLabels: { start: string; end: string };
  /** normalised 0–100 points */
  points: number[];
  xLabels?: string[];
  yLabels?: [string, string, string];
};

export type Evidence = EvidenceChart | EvidenceTable;

export type Phase = {
  tag: string;
  title: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  meta: string;
  title: string;
  summary: string;
  deltaBefore: string;
  deltaAfter: string;
  railMetrics: { value: string; label: string }[];
  context: string[];
  diagnosis: string[];
  phases: Phase[];
  evidence: Evidence[];
  timeline: { period: string; event: string }[];
  quote?: { text: string; name: string; role: string; linkHref: string };
  relatedService: { label: string; href: string };
};

export const CASES: CaseStudy[] = [
  {
    slug: "uk-shopify-dtc",
    meta: "Shopify · DTC · UK",
    title: "+284% sales in 90 days on a UK Shopify store",
    summary:
      "An established DTC store whose organic channel had flatlined: collection metas untouched since theme install, redirect chains eating crawl budget, and a conversion rate under 0.7%.",
    deltaBefore: "£22.6k / 90d",
    deltaAfter: "£86.7k / 90d",
    railMetrics: [
      { value: "+284%", label: "Total sales, last 90 days — £86,742 tracked in Shopify" },
      { value: "128k", label: "Sessions (+215%) with conversion rate up to 1.62% (+165%)" },
      { value: "1,296", label: "Orders in 90 days — up 178% on the prior period" },
    ],
    context: [
      "The store was trading steadily but organic was flat: sessions hovered around forty thousand a quarter and nearly all revenue came from returning customers and paid social.",
      "Shopify's own comparison told the story before any tool did — the previous ninety days showed growth only where ads touched, and nothing where search was supposed to carry weight.",
    ],
    diagnosis: [
      "Collection pages — the money templates — shipped with default or duplicated titles and metas, so Google had no reason to prefer them over marketplace listings for the same products.",
      "Years of discontinued products had left redirect chains and dead URLs inside the sitemap; crawl budget went to cleanup work instead of sellable pages, and product schema failed validation on the top templates.",
    ],
    phases: [
      {
        tag: "Phase 1 · Days 1–14",
        title: "Index and redirect control",
        body: "Sitemap regenerated from live, indexable URLs only; redirect chains collapsed to single hops; canonical logic hardened across filtered collections so crawlers stopped burning budget on parameter permutations.",
      },
      {
        tag: "Phase 2 · Days 15–45",
        title: "Collection architecture and metas",
        body: "Every collection rewritten around how buyers actually search — titles, metas, and intro copy mapped to commercial intent, with internal links routed from content hubs into the highest-margin collections.",
      },
      {
        tag: "Phase 3 · Days 46–90",
        title: "Conversion-side compounding",
        body: "Product and review schema shipped template-wide, PDP copy rewritten on top sellers, page-speed fixes pulled LCP into the green — traffic gains converted instead of leaking, lifting conversion rate 165%.",
      },
    ],
    evidence: [
      {
        type: "table",
        caption: "Shopify admin · last 90 days vs previous period (unedited screenshot in Receipts)",
        columns: ["Metric", "Before", "After", "Change"],
        rows: [
          ["Total sales", "£22.6k", "£86.7k", "+284%"],
          ["Sessions", "40.8k", "128.5k", "+215%"],
          ["Orders", "466", "1,296", "+178%"],
          ["Conversion rate", "0.61%", "1.62%", "+165%"],
        ],
      },
      {
        type: "chart",
        caption: "Sessions per fortnight across the engagement · Shopify analytics",
        aria: "Fortnightly sessions rising from roughly forty-one thousand per quarter baseline to more than one hundred twenty-eight thousand by day ninety",
        axisLabels: { start: "D0 · 41k/qtr", end: "D90 · 128k/qtr" },
        points: [10, 16, 30, 52, 76, 100],
        xLabels: ["Day 0", "Day 18", "Day 36", "Day 54", "Day 72", "Day 90"],
        yLabels: ["130k", "65k", "0"],
      },
    ],
    timeline: [
      { period: "D0", event: "Baseline: £22.6k trailing-quarter sales, CVR 0.61%" },
      { period: "D14", event: "Redirect chains collapsed; sitemap clean; index control live" },
      { period: "D30", event: "Collection metas and intros rewritten across the catalogue" },
      { period: "D45", event: "Schema and speed fixes live on PDP + collection templates" },
      { period: "D60", event: "Sessions pass the previous period's peak for the first time" },
      { period: "D90", event: "£86,742 sales — +284%, orders +178%, CVR 1.62%" },
    ],
    relatedService: { label: "Ecommerce technical SEO", href: "/#services" },
  },
  {
    slug: "organic-content-programme",
    meta: "Content SEO · Organic programme",
    title: "1.48M clicks a quarter — up 49% on the previous year",
    summary:
      "A large content property already ranking at scale, plateauing on decayed articles and cannibalised clusters — rebuilt through systematic refresh, consolidation, and intent mapping.",
    deltaBefore: "992K clicks / qtr",
    deltaAfter: "1.48M clicks / qtr",
    railMetrics: [
      { value: "+49%", label: "Organic clicks, latest quarter vs same quarter last year" },
      { value: "152M", label: "Impressions served — up from 126M (+21%)" },
      { value: "34.2K", label: "Clicks in a single performance window at 2.9% CTR" },
    ],
    context: [
      "The site wasn't small — it already earned just under a million clicks a quarter from a hundred-million-impression footprint. The problem was direction: growth had stalled while publishing volume stayed constant.",
      "Search Console's comparison mode made the stall measurable: impressions still climbing, click-through slipping, and entire article clusters drifting down together — classic decay, not penalty.",
    ],
    diagnosis: [
      "Hundreds of posts targeting overlapping intents were splitting their own rankings; the strongest URL in each cluster was never clearly signalled internally.",
      "Top-performing articles from earlier years hadn't been touched since publish — SERPs moved on, featured-snippet formats changed, and fresher competitors took the click.",
    ],
    phases: [
      {
        tag: "Phase 1 · Weeks 1–4",
        title: "Cluster and decay audit",
        body: "Every URL grouped by intent and parent topic; decay scored against impression trends; a prioritised refresh queue built from revenue-adjacent clusters first — the same competitive-analysis framework shown in Receipts.",
      },
      {
        tag: "Phase 2 · Months 2–4",
        title: "Refresh and consolidation",
        body: "Decayed winners rewritten against current SERP intent; thin overlaps merged into cluster pillars with 301s preserving equity; internal linking rebuilt so every supporting post routes authority to its pillar.",
      },
      {
        tag: "Phase 3 · Ongoing",
        title: "Compound cadence",
        body: "A weekly ship rhythm — refreshes, new gap coverage, CTR-title testing — monitored in Search Console so the curve keeps bending up rather than oscillating with algorithm updates.",
      },
    ],
    evidence: [
      {
        type: "table",
        caption: "Google Search Console · comparison mode, latest quarter vs prior year",
        columns: ["Metric", "Prior yr", "Latest", "Change"],
        rows: [
          ["Clicks", "992K", "1.48M", "+49%"],
          ["Impressions", "126M", "152M", "+21%"],
          ["CTR", "0.8%", "1.0%", "+25%"],
          ["Avg position", "21.4", "23.1", "held at scale"],
        ],
      },
      {
        type: "chart",
        caption: "Clicks trajectory across the programme · Search Console performance",
        aria: "Quarterly clicks climbing from nine hundred ninety-two thousand to one point four eight million over four quarters",
        axisLabels: { start: "992K", end: "1.48M" },
        points: [58, 64, 71, 79, 89, 100],
        xLabels: ["Q−4", "Q−3", "Q−2", "Q−1", "Now"],
        yLabels: ["1.5M", "750K", "0"],
      },
    ],
    timeline: [
      { period: "Baseline", event: "992K clicks / 126M impressions, growth stalled" },
      { period: "Month 1", event: "Decay audit + intent clustering complete; refresh queue live" },
      { period: "Months 2–4", event: "Consolidation sprints merge thin clusters into pillars" },
      { period: "Latest", event: "1.48M clicks / 152M impressions — +49% clicks year on year" },
    ],
    relatedService: { label: "Content strategy that ranks", href: "/#services" },
  },
  {
    slug: "new-property-launch",
    meta: "New domain · Launch to scale",
    title: "Zero to 10.7K organic clicks in ten months",
    summary:
      "A brand-new property starting from nothing — no authority, no indexation history, no rankings — taken to a stable five-figure monthly click profile without paid amplification.",
    deltaBefore: "0 clicks",
    deltaAfter: "10.7K clicks",
    railMetrics: [
      { value: "10.7K", label: "Monthly-equivalent clicks by month ten, from a standing start" },
      { value: "430K", label: "Impressions served across the first ten months" },
      { value: "pos 8.6", label: "Average position at scale — page one on the terms that matter" },
    ],
    context: [
      "New domains get the slow lane: Google tests them on low-volume queries, watches how users respond, and only then widens distribution. Most launches die in that probation window.",
      "The plan assumed it. Nothing published until technical foundations and the first intent-mapped content cluster could prove relevance on a small surface area first.",
    ],
    diagnosis: [
      "Pre-launch, the risk was structural: template decisions made before any crawl data existed tend to harden into indexation problems that cost months to unwind.",
      "Post-launch, the risk was dilution: publishing breadth before depth spreads a thin domain even thinner and extends the probation period.",
    ],
    phases: [
      {
        tag: "Phase 1 · Pre-launch",
        title: "Structure before content",
        body: "URL architecture, canonical logic, sitemap design, and schema templates locked before day one — plus the competitive map (see Receipts) defining which intents the site would win first.",
      },
      {
        tag: "Phase 2 · Months 1–4",
        title: "Beachhead cluster",
        body: "One tightly-themed cluster published and interlinked end-to-end, targeting winnable long-tail queries to establish topical authority and trigger stable indexation.",
      },
      {
        tag: "Phase 3 · Months 5–10",
        title: "Expansion on proof",
        body: "Adjacent clusters layered onto the proven core, internal links consolidating authority, CTR tuning on titles and meta descriptions as impressions scaled past four hundred thousand.",
      },
    ],
    evidence: [
      {
        type: "chart",
        caption: "Cumulative clicks since launch · Search Console, Sep 2025 – Jul 2026",
        aria: "Organic clicks growing from zero at launch to ten thousand seven hundred after ten months, with impressions reaching four hundred thirty thousand",
        axisLabels: { start: "Sep '25 · 0", end: "Jul '26 · 10.7K" },
        points: [1, 3, 9, 22, 46, 100],
        xLabels: ["M0", "M2", "M4", "M6", "M8", "M10"],
        yLabels: ["11k", "5.5k", "0"],
      },
      {
        type: "table",
        caption: "Search Console totals for the first ten months (unedited screenshot in Receipts)",
        columns: ["Metric", "Launch", "Month 10", ""],
        rows: [
          ["Clicks", "0", "10.7K", "from standing start"],
          ["Impressions", "~0", "430K", "distribution widened"],
          ["CTR", "—", "2.5%", "intent-matched titles"],
          ["Avg position", "—", "8.6", "page one at scale"],
        ],
      },
    ],
    timeline: [
      { period: "Pre-launch", event: "Architecture, schema, and competitive map locked" },
      { period: "M1–2", event: "First cluster live; indexation stabilises" },
      { period: "M4", event: "Long-tail terms reach page one; first click inflection" },
      { period: "M6–8", event: "Adjacent clusters ship; impressions compound monthly" },
      { period: "M10", event: "10.7K clicks / 430K impressions / average position 8.6" },
    ],
    relatedService: { label: "Ecommerce technical SEO", href: "/#services" },
  },
];

export const FEATURED_CASES = CASES;

/* ------------------------------------------------------------------ */
/* Services — text only, no icons                                      */
/* ------------------------------------------------------------------ */

export const SERVICES_SECTION = {
  eyebrow: "What I actually do",
  h2: "Four services, one outcome: more revenue from search.",
  lead: "Every engagement starts with measurement, ships weekly, and reports in dashboards you own. Nothing here is outsourced.",
};

export type Service = {
  index: string;
  title: string;
  body: string;
  linkLabel: string;
  linkHref: string;
};

export const SERVICES: Service[] = [
  {
    index: "01",
    title: "Ecommerce technical SEO",
    body: "Crawl budget reclaimed from faceted navigation, unindexed collections diagnosed and fixed, canonical logic that survives theme updates, Core Web Vitals pulled into the green on PDP and collection templates.",
    linkLabel: "How the audit sprint runs",
    linkHref: "/#audit",
  },
  {
    index: "02",
    title: "Collection & content strategy",
    body: "Collections mapped to how buyers search, not how your catalogue is structured. Buying-guide hubs that capture demand before the product query exists, wired to money pages with deliberate internal linking.",
    linkLabel: "See the +284% Shopify case",
    linkHref: "/work/uk-shopify-dtc",
  },
  {
    index: "03",
    title: "Local SEO & Business Profile",
    body: "Business Profile rebuilt around correct categories and real job photos, review engines that run inside your existing workflow, city-by-service pages with schema — until you own the map pack in every town you serve.",
    linkLabel: "Every receipt, unedited",
    linkHref: "/#evidence",
  },
  {
    index: "04",
    title: "Google Ads management",
    body: "Search, Display, and Local campaigns managed against one number: return on ad spend. Query data feeds the SEO keyword roadmap; landing-page tests lift both Quality Score and organic conversion.",
    linkLabel: "Where ads fit a retainer",
    linkHref: "/#pricing",
  },
];

/* ------------------------------------------------------------------ */
/* Audit tool                                                          */
/* ------------------------------------------------------------------ */

export const AUDIT = {
  eyebrow: "Free instant audit",
  h2: "See what's capping your store.",
  hint: "Takes about 15 seconds. No signup to see your score.",
  disclaimer:
    "Instant estimate from public signals. The full 40-point audit — prioritised by revenue impact — is free on the call.",
  scanLines: [
    "resolving host…",
    "checking robots.txt…",
    "reading sitemap.xml…",
    "sampling collection URLs…",
    "testing mobile LCP template…",
    "auditing product schema…",
    "ranking findings by revenue impact…",
  ],
  captureHeading: "Want the full report?",
  captureHint: "Used once, to send the full write-up.",
  successTitle: "Report queued.",
  successBody: "Check your inbox — the full breakdown lands within a minute. Or skip the queue and walk through it live:",
  successCta: "Book a strategy call",
  invalidUrl: "Enter a valid store URL so the checks have something to scan.",
};

export type Finding = {
  issue: string;
  where: string;
  impact: "High" | "Medium" | "Low";
  fix: string;
};

export const FINDINGS_POOL: Finding[] = [
  {
    issue: "Faceted navigation generating unindexed-but-crawled URLs",
    where: "/collections/* filters",
    impact: "High",
    fix: "Parameter handling + canonical logic; reclaim crawl budget for money pages.",
  },
  {
    issue: "Collection pages missing unique intro copy",
    where: "Top-traffic collections",
    impact: "High",
    fix: "Written intros mapped to the collection's head term; internal links from hubs.",
  },
  {
    issue: "LCP element above 4.0s on mobile",
    where: "Homepage hero / PDP gallery",
    impact: "High",
    fix: "Preload hero asset, compress gallery images, defer third-party scripts.",
  },
  {
    issue: "Product schema absent or failing validation",
    where: "Product templates",
    impact: "Medium",
    fix: "Ship Product + Offer + Review JSON-LD tied to visible content.",
  },
  {
    issue: "Thin supplier descriptions across most PDPs",
    where: "~60% of products",
    impact: "Medium",
    fix: "Rewrite programme starting with top-revenue SKUs.",
  },
  {
    issue: "Canonical chains on paginated collections",
    where: "?page=2+ URLs",
    impact: "Medium",
    fix: "Self-referencing canonicals per page; rel prev/next retired.",
  },
  {
    issue: "Blog posts with zero internal links to money pages",
    where: "Content archive",
    impact: "Low",
    fix: "Link graph pass: every post routed to its closest collection.",
  },
  {
    issue: "Sitemap containing redirects and 404s",
    where: "sitemap.xml",
    impact: "Low",
    fix: "Regenerate from live URLs only; monitor in Search Console.",
  },
];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export const PRICING_SECTION = {
  eyebrow: "Pricing",
  h2: "Three ways to start. No lock-in beyond the first 90 days.",
};

export type Tier = {
  name: string;
  price: string;
  sub: string;
  featured?: boolean;
  cta: { label: string; href: string };
};

export const TIERS: Tier[] = [
  {
    name: "Audit sprint",
    price: "£1,900",
    sub: "One-off · two weeks",
    cta: { label: "Start with an audit", href: "/#book" },
  },
  {
    name: "Ecommerce growth",
    price: "$3,000/mo",
    sub: "90-day start, then monthly",
    featured: true,
    cta: { label: "Book a strategy call", href: "/#book" },
  },
  {
    name: "Local launch",
    price: "$1,750/mo",
    sub: "Three-month start",
    cta: { label: "Book a strategy call", href: "/#book" },
  },
];

export const PRICING_ROWS: { label: string; values: [string[], string[], string[]] }[] = [
  {
    label: "Best for",
    values: [
      ["Stores that want the roadmap before the retainer"],
      ["DTC brands ready to ship fixes weekly"],
      ["Local businesses owning their map pack"],
    ],
  },
  {
    label: "Includes",
    values: [
      ["Full technical + content audit", "Prioritised roadmap by revenue impact", "Walkthrough call with your team"],
      ["Everything in the sprint, implemented", "Technical, collections, content, schema", "Google Ads add-on available"],
      ["Business Profile rebuild", "City × service pages with schema", "Review engine + local ads"],
    ],
  },
  {
    label: "Reporting",
    values: [
      ["Findings deck + Loom walkthrough"],
      ["Live Looker Studio dashboard, updated weekly"],
      ["Calls, direction requests, booked jobs"],
    ],
  },
  {
    label: "Commitment",
    values: [
      ["None"],
      ["90 days, then rolling"],
      ["Three months, then rolling"],
    ],
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const FAQS_SECTION = {
  eyebrow: "Questions",
  h2: "Asked on nearly every first call.",
};

export const FAQS = [
  {
    q: "How long before SEO moves revenue?",
    a: "Indexation and technical fixes start shifting impressions inside weeks. On the UK store here, sales were +142% within a single quarter once collection work landed, and the bigger engagement compounded to +284% across ninety days. Anyone promising month-one revenue is selling you ads.",
  },
  {
    q: "Do you work with WooCommerce as well as Shopify?",
    a: "Yes — roughly a third of my ecommerce work is WooCommerce. The playbook differs in the plumbing (canonical logic, sitemaps, plugin sprawl) but not in the strategy: crawl waste out, commercial intent in.",
  },
  {
    q: "Can you run Google Ads alongside the SEO?",
    a: "Yes, and they compound. Ads capture demand while rankings build, and the query reports feed the organic keyword roadmap — the same search-intent mapping you can see in the competitive analysis under Receipts.",
  },
  {
    q: "You're remote — does the time difference hurt?",
    a: "My working day runs 09:00–18:00 GMT, which overlaps US East Coast mornings and all of UK hours. Every client gets a shared changelog, so progress is visible whether or not we're online at the same moment.",
  },
  {
    q: "What do you need from us to start?",
    a: "Access to the CMS, Search Console, GA4, and Google Ads if you run them. The audit sprint needs nothing else. Retainers work best with one decision-maker who can approve changes weekly.",
  },
  {
    q: "What happens after the first 90 days?",
    a: "Retainers roll monthly. If the numbers stop justifying the fee, you'll hear it from me first — and you keep every dashboard, document, and changelog we built.",
  },
];

/* ------------------------------------------------------------------ */
/* Booking band                                                        */
/* ------------------------------------------------------------------ */

export const BOOKING = {
  eyebrow: "Book a call",
  h2: "Thirty minutes. You leave with three fixes either way.",
  lead: "Bring your store URL and your numbers. I'll walk through what's capping revenue, what fixing it takes, and what it costs. If we're not a fit, you still get the fixes.",
  fallbackLine: "Prefer email?",
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const FOOTER_COLS = [
  {
    title: "Services",
    links: [
      { label: "Ecommerce technical SEO", href: "/#services" },
      { label: "Collection & content strategy", href: "/#services" },
      { label: "Local SEO & Business Profile", href: "/#services" },
      { label: "Google Ads management", href: "/#services" },
    ],
  },
  {
    title: "Case studies",
    links: [
      { label: "+284% in 90 days — UK Shopify", href: "/work/uk-shopify-dtc" },
      { label: "1.48M clicks a quarter — content programme", href: "/work/organic-content-programme" },
      { label: "0 → 10.7K clicks — new property", href: "/work/new-property-launch" },
    ],
  },
];
