export interface NavLink {
  href: string;
  label: string;
}

export const SITE = {
  title: "Pen's Pulse",
  homeTitle: "Pen's Pulse — 技術筆記與開發心得",
  description: "分享技術研究筆記、程式挑戰計畫與開發心得，記錄前端開發與技術學習的點點滴滴",
  lang: "zh-Hant",
  url: "https://penspulse.com",
} as const;

export const PROFILE = {
  name: "Shin",
  tagline: "Software Engineer",
  email: "penspulse@gmail.com",
  github: "https://github.com/penspulse326",
  experiences: ["軟體工程師", "六角學院 專題教練", "WebConf Taiwan 2025/2026 網站開發"],
  techStack: [
    "JavaScript",
    "TypeScript",
    "Vue",
    "Nuxt",
    "React",
    "Next",
    "Node.js",
    "Express",
    "NestJS",
  ],
} as const;

export const SECTIONS = {
  blog: {
    href: "/blog",
    title: "文章",
    homeTitle: "最新文章",
    description: "與職涯、活動、產業趨勢等相關的文章。",
    metaDescription: "Pen's Pulse — 技術文章典藏。與職涯、活動、產業趨勢等相關的文章。",
  },
  plans: {
    href: "/plans",
    title: "主題計劃",
    homeTitle: "主題計劃",
    description: "紀錄個人 side project 心路歷程的系列文章。",
    metaDescription: "Pen's Pulse — 主題計劃彙整。紀錄個人 side project 心路歷程的系列文章。",
  },
  notes: {
    href: "/notes",
    title: "筆記",
    homeTitle: "研究筆記",
    description: "簡短的摘要，通常不會寫太長，主要寫給自己快速回顧。",
    metaDescription: "Pen's Pulse — 研究筆記。簡短的摘要，通常不會寫太長，主要寫給自己快速回顧。",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { href: SECTIONS.blog.href, label: SECTIONS.blog.title },
  { href: SECTIONS.plans.href, label: SECTIONS.plans.title },
  { href: SECTIONS.notes.href, label: SECTIONS.notes.title },
];

export const FOOTER = {
  copyrightOwner: "Pen's Pulse",
  startYear: 2026,
  inspiredBy: {
    label: "My Scholar",
    href: "https://github.com/mychiffonn/myscholar",
    author: "My (Chiffon) Nguyen",
    license: "Apache-2.0",
  },
} as const;

export const ANALYTICS = {
  gaMeasurementId: import.meta.env.PUBLIC_GA_ID || "G-35Y61P3HMP",
  clarityProjectId: import.meta.env.PUBLIC_CLARITY_ID || "zvazrkkjqq",
} as const;

export const ADSENSE = {
  clientId: import.meta.env.PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-7839897107973641",
} as const;
