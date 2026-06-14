export type IconName =
  | "linkedin"
  | "newsletter"
  | "twitter"
  | "articles"
  | "mail";

export interface NavLink {
  label: string;
  description: string;
  href: string;
  icon: IconName;
  primary?: boolean;
  external?: boolean;
}

export const PROFILE = {
  name: "Sreejith S",
  subtitle: ["CA Finalist", "Finance & Business Analyst"],
  tags: ["Audit", "Taxation", "Valuation"],
  intro:
    "Sharing insights on finance, business strategy, taxation, valuations, corporate analysis, and real-world case studies.",
  location: "India",
  status: "Open to opportunities & collaborations",
};

export const LINKS: NavLink[] = [
  {
    label: "LinkedIn Profile",
    description: "Connect & view my professional journey",
    href: "https://www.linkedin.com/in/sreejiths",
    icon: "linkedin",
    primary: true,
    external: true,
  },
  {
    label: "LinkedIn Newsletter",
    description: "Subscribe to weekly finance insights",
    href: "https://www.linkedin.com/newsletters/",
    icon: "newsletter",
    external: true,
  },
  {
    label: "X (Twitter)",
    description: "Quick takes on markets & money",
    href: "https://x.com/sreejiths",
    icon: "twitter",
    external: true,
  },
  {
    label: "Articles",
    description: "Browse my latest written work",
    href: "#insights",
    icon: "articles",
  },
  {
    label: "Contact Me",
    description: "Let's build something meaningful",
    href: "mailto:hello@sreejiths.com",
    icon: "mail",
  },
];

export interface Category {
  id: string;
  label: string;
}

export const CATEGORIES: Record<string, Category> = {
  newsletter: { id: "newsletter", label: "Newsletter" },
  article: { id: "article", label: "Finance Article" },
  case: { id: "case", label: "Case Study" },
  ca: { id: "ca", label: "CA Insights" },
};

export interface Insight {
  category: keyof typeof CATEGORIES;
  title: string;
  excerpt: string;
  meta: string;
  read: string;
}

export const INSIGHTS: Insight[] = [
  {
    category: "newsletter",
    title: "The Valuation Edge — Issue #08",
    excerpt:
      "Decoding Discounted Cash Flow in real markets: where textbooks end and judgement begins.",
    meta: "Newsletter Edition",
    read: "6 min read",
  },
  {
    category: "article",
    title: "How Auditors Read Between the Lines",
    excerpt:
      "The subtle red flags in financial statements that separate clean books from creative accounting.",
    meta: "Audit & Assurance",
    read: "8 min read",
  },
  {
    category: "case",
    title: "Restructuring a Mid-Cap's Debt",
    excerpt:
      "A 360° look at how a stressed balance sheet was turned around without diluting equity.",
    meta: "Corporate Case Study",
    read: "12 min read",
  },
  {
    category: "ca",
    title: "CA Final SFM: Portfolio Mastery",
    excerpt:
      "Breaking down portfolio management concepts into intuitive, exam-ready frameworks.",
    meta: "Chartered Accountancy",
    read: "5 min read",
  },
  {
    category: "newsletter",
    title: "Tax Matrix — Issue #12",
    excerpt:
      "Common GST input-credit pitfalls businesses make and how to stay audit-ready all year.",
    meta: "Newsletter Edition",
    read: "7 min read",
  },
  {
    category: "article",
    title: "Working Capital: The Silent Killer",
    excerpt:
      "Why profitable businesses still go bust — and the levers finance teams can pull to survive.",
    meta: "Business Strategy",
    read: "9 min read",
  },
];

export interface Highlight {
  title: string;
  body: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    title: "Chartered Accountancy Journey",
    body: "Pursuing CA Final with a rigorous foundation in audit, taxation and financial reporting — building discipline, ethics and analytical depth.",
  },
  {
    title: "Finance & Business Analysis",
    body: "Translating numbers into narratives through valuation, ratio analysis and strategic forecasting that drive real decisions.",
  },
  {
    title: "Corporate Case Studies",
    body: "Studying real businesses end-to-end — from balance sheets to boardroom strategy — to extract timeless lessons.",
  },
  {
    title: "Thought Leadership",
    body: "Writing clear, practical finance content that makes complex ideas accessible to professionals and students alike.",
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: "CA", label: "Finalist" },
  { value: "20+", label: "Insights Published" },
  { value: "5K+", label: "Readers & Subscribers" },
];

export const EXPERTISE = [
  "Financial Reporting",
  "Statutory Audit",
  "Direct & Indirect Tax",
  "Business Valuation",
  "DCF Analysis",
  "Corporate Strategy",
  "Due Diligence",
  "Risk Assessment",
];
