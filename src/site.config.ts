export type Lang = "zh" | "en";
export type AlternateLang = Lang | "x-default";
export type ProjectCategory = "ai" | "backend" | "open-source" | "course" | "other";

export const site = {
  name: "Ming",
  url: import.meta.env.PUBLIC_SITE_URL ?? "https://example.com",
  email: "your-email@example.com",
  github: "https://github.com/yourname",
  defaultOgImage: {
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&h=630&q=85",
    alt: "代码编辑器与笔记本电脑工作台",
  },
};

const contactFormEndpoint = import.meta.env.PUBLIC_CONTACT_FORM_ENDPOINT?.trim() ?? "";
const newsletterFormEndpoint = import.meta.env.PUBLIC_NEWSLETTER_FORM_ENDPOINT?.trim() ?? "";
const analyticsProvider = import.meta.env.PUBLIC_ANALYTICS_PROVIDER?.trim().toLowerCase() ?? "";
const analyticsScriptSrc = import.meta.env.PUBLIC_ANALYTICS_SCRIPT_SRC?.trim() ?? "";
const analyticsDomain = import.meta.env.PUBLIC_ANALYTICS_DOMAIN?.trim() ?? "";
const analyticsWebsiteId = import.meta.env.PUBLIC_ANALYTICS_WEBSITE_ID?.trim() ?? "";
const analyticsEndpoint = import.meta.env.PUBLIC_ANALYTICS_ENDPOINT?.trim() ?? "";

export const formConfig = {
  contact: {
    endpoint: contactFormEndpoint || `mailto:${site.email}`,
    isConfigured: Boolean(contactFormEndpoint),
    method: "post",
    enctype: contactFormEndpoint ? "application/x-www-form-urlencoded" : "text/plain",
  },
  newsletter: {
    endpoint: newsletterFormEndpoint,
    isConfigured: Boolean(newsletterFormEndpoint),
    method: "post",
    enctype: "application/x-www-form-urlencoded",
  },
} as const;

export const analyticsConfig = {
  provider: analyticsProvider,
  isEnabled:
    (analyticsProvider === "plausible" && Boolean(analyticsDomain)) ||
    (analyticsProvider === "umami" && Boolean(analyticsWebsiteId)) ||
    (analyticsProvider === "custom" && Boolean(analyticsEndpoint)),
  scriptSrc:
    analyticsScriptSrc ||
    (analyticsProvider === "plausible"
      ? "https://plausible.io/js/script.js"
      : analyticsProvider === "umami"
        ? "https://analytics.umami.is/script.js"
        : ""),
  domain: analyticsDomain,
  websiteId: analyticsWebsiteId,
  endpoint: analyticsEndpoint,
} as const;

export const locales = {
  zh: {
    langName: "中文",
    title: "Ming 的数字花园",
    description:
      "一个记录 AI 应用、后端系统、技术写作与个人成长的 Astro 个人博客网站。",
    skipLink: "跳到主要内容",
    searchLabel: "搜索内容",
    searchPlaceholder: "Search...",
    themeLabel: "切换深色模式",
    menuLabel: "打开主菜单",
    switchLang: "English",
    switchHref: "/en",
    nav: [
      { key: "home", label: "首页", href: "/" },
      { key: "projects", label: "作品集", href: "/projects" },
      { key: "blog", label: "博客", href: "/blog" },
      { key: "about", label: "关于", href: "/about" },
      { key: "resume", label: "简历", href: "/resume" },
    ],
    home: {
      title: "把工程实践、AI 应用和思考沉淀成长期作品。",
      intro:
        "这里是 Ming 的个人博客与作品集。我会持续记录项目复盘、论文阅读、后端系统设计和智能应用开发，把零散经验整理成可以被再次使用的知识。",
      focusKicker: "Current Focus",
      focusTitle: "当前关注",
      focusDescription:
        "站点内容围绕可落地的技术实践展开，既展示结果，也保留判断、取舍和复盘。",
      latestPosts: "最新文章",
      latestProjects: "最新项目",
      viewPosts: "查看全部文章",
      viewProjects: "查看全部项目",
    },
    projects: {
      kicker: "Portfolio",
      title: "作品集按方向组织，方便快速定位能力边界。",
      description:
        "这里会沉淀 AI 项目、后端系统、开源项目、课程项目和其他实验。每个项目都尽量记录背景、实现路径、关键取舍和后续计划。",
      empty: "这个分类还在整理中。",
    },
    blog: {
      kicker: "Writing",
      title: "把学习过程写成可回看的路线图。",
      description:
        "博客会优先记录真实项目和学习路径：问题从哪里来、方案如何选择、实现中遇到什么，以及下次可以怎样做得更好。",
    },
    about: {
      kicker: "About",
      title: "我把这里当作一间公开的工作室。",
      description:
        "它会保存正在做的项目、正在读的材料、正在形成的判断，以及那些还没有完全成熟但值得继续追踪的想法。",
      introTitle: "你好，我是 Ming",
      intro:
        "我关注人工智能、后端系统与智能应用开发。相比只展示完成品，我更希望把过程写清楚：为什么选择这个方向，怎么拆解问题，技术方案有哪些权衡，最后留下哪些可复用的经验。",
      second:
        "这个网站会从个人博客开始，逐步扩展成作品集、知识库和简历入口。它不追求一次性完美，更像一个持续生长的数字花园。",
      principleTitle: "内容原则",
      principle:
        "少写空泛结论，多保留证据、上下文和复盘；少追求热闹，多沉淀真正能复用的工程经验。",
      contact: "联系我",
      roadmapTitle: "网站计划",
      roadmapDescription: "先把结构搭稳，再让内容一篇篇长出来。",
    },
    resume: {
      kicker: "Resume",
      title: "简历页面承接更正式的经历与能力展示。",
      description:
        "当前版本先整理能力方向和项目叙述框架。后续可以继续补充教育经历、实习经历、论文项目和 PDF 下载。",
      profileTitle: "个人定位",
      profile:
        "关注 AI 应用开发、后端系统设计和技术写作，希望把工程能力与清晰表达结合起来，做出可解释、可维护、可迭代的系统。",
      experienceTitle: "项目经历摘要",
      contactTitle: "联系信息",
      downloadsTitle: "简历下载",
      cnResume: "中文简历",
      enResume: "English CV",
    },
    search: {
      kicker: "Search",
      title: "搜索文章和项目。",
      description: "使用 Pagefind 提供静态全文搜索，可检索文章正文、项目详情和站点页面。",
      placeholder: "输入标题、标签或描述...",
      blogTitle: "博客文章",
      projectTitle: "项目作品",
    },
    footer: {
      content: "Content",
      resources: "Resources",
      newsletterTitle: "Stay Updated",
      newsletterText: "订阅入口会在后续接入表单服务。",
      subscribe: "订阅",
      rights: "All rights reserved.",
    },
  },
  en: {
    langName: "English",
    title: "Ming's Digital Garden",
    description:
      "A personal Astro site for AI applications, backend systems, technical writing, and growth notes.",
    skipLink: "Skip to content",
    searchLabel: "Search content",
    searchPlaceholder: "Search...",
    themeLabel: "Toggle dark mode",
    menuLabel: "Open menu",
    switchLang: "中文",
    switchHref: "/",
    nav: [
      { key: "home", label: "Home", href: "/en" },
      { key: "projects", label: "Portfolio", href: "/en/projects" },
      { key: "blog", label: "Blog", href: "/en/blog" },
      { key: "about", label: "About", href: "/en/about" },
      { key: "resume", label: "Resume", href: "/en/resume" },
    ],
    home: {
      title: "Turning engineering practice, AI work, and thinking into durable artifacts.",
      intro:
        "This is Ming's personal blog and portfolio. I write about project reviews, paper reading, backend systems, and practical AI applications.",
      focusKicker: "Current Focus",
      focusTitle: "Current Focus",
      focusDescription:
        "The site is organized around practical technical work: outcomes, decisions, tradeoffs, and retrospectives.",
      latestPosts: "Latest Posts",
      latestProjects: "Latest Projects",
      viewPosts: "View all posts",
      viewProjects: "View all projects",
    },
    projects: {
      kicker: "Portfolio",
      title: "Portfolio organized by direction and capability.",
      description:
        "Projects are grouped into AI projects, backend systems, open-source work, course projects, and other experiments, with notes on context, implementation, tradeoffs, and next steps.",
      empty: "This category is still being organized.",
    },
    blog: {
      kicker: "Writing",
      title: "Writing the learning process into a map I can revisit.",
      description:
        "The blog focuses on real projects and learning paths: where problems came from, why solutions were chosen, what broke, and what can improve next time.",
    },
    about: {
      kicker: "About",
      title: "I treat this site as a public studio.",
      description:
        "It keeps ongoing projects, reading notes, emerging judgments, and ideas that are not fully formed yet but worth tracking.",
      introTitle: "Hi, I'm Ming",
      intro:
        "I focus on AI applications, backend systems, and practical software engineering. I care about explaining the process, not just showing polished outcomes.",
      second:
        "This site starts as a personal blog and grows into a portfolio, knowledge base, and resume entry point.",
      principleTitle: "Writing Principles",
      principle:
        "Prefer evidence, context, and retrospectives over vague conclusions. Preserve engineering experience that can be reused.",
      contact: "Contact me",
      roadmapTitle: "Roadmap",
      roadmapDescription: "Stabilize the structure first, then let content grow post by post.",
    },
    resume: {
      kicker: "Resume",
      title: "A more formal view of experience and capabilities.",
      description:
        "This page summarizes skills and project narratives first. Education, internships, papers, and downloadable PDFs can be added next.",
      profileTitle: "Profile",
      profile:
        "Focused on AI application development, backend system design, and technical writing, with an emphasis on maintainable and explainable systems.",
      experienceTitle: "Project Highlights",
      contactTitle: "Contact",
      downloadsTitle: "Downloads",
      cnResume: "Chinese Resume",
      enResume: "English CV",
    },
    search: {
      kicker: "Search",
      title: "Search posts and projects.",
      description: "Static full-text search powered by Pagefind across posts, projects, and site pages.",
      placeholder: "Search titles, tags, or descriptions...",
      blogTitle: "Blog Posts",
      projectTitle: "Projects",
    },
    footer: {
      content: "Content",
      resources: "Resources",
      newsletterTitle: "Stay Updated",
      newsletterText: "A newsletter form can be connected later.",
      subscribe: "Subscribe",
      rights: "All rights reserved.",
    },
  },
} as const;

export const projectCategories: Record<Lang, Array<{ key: ProjectCategory; label: string; description: string }>> = {
  zh: [
    { key: "ai", label: "AI 项目", description: "LLM、RAG、智能体、NLP 与智能应用实践。" },
    { key: "backend", label: "后端系统", description: "接口设计、数据库、服务模板、部署和工程规范。" },
    { key: "open-source", label: "开源项目", description: "工具、模板、组件库和公开协作项目。" },
    { key: "course", label: "课程项目", description: "课程设计、实验项目、作业实践和阶段性作品。" },
    { key: "other", label: "其他", description: "研究笔记、写作实验和暂时无法归类的作品。" },
  ],
  en: [
    { key: "ai", label: "AI Projects", description: "LLM, RAG, agents, NLP, and applied AI prototypes." },
    { key: "backend", label: "Backend Systems", description: "APIs, databases, service templates, deployment, and engineering standards." },
    { key: "open-source", label: "Open Source", description: "Tools, templates, libraries, and public collaboration work." },
    { key: "course", label: "Course Projects", description: "Course design, experiments, assignments, and academic practice." },
    { key: "other", label: "Other", description: "Research notes, writing experiments, and uncategorized work." },
  ],
};

export const focusAreas: Record<Lang, Array<{ title: string; text: string }>> = {
  zh: [
    {
      title: "AI 应用开发",
      text: "关注 LLM、RAG、智能体和业务流程结合，记录从原型到可用系统的取舍。",
    },
    {
      title: "后端系统设计",
      text: "沉淀接口设计、数据建模、服务治理、部署运维等工程经验。",
    },
    {
      title: "技术写作",
      text: "把项目复盘、论文阅读和学习路径整理成可检索、可复用的公开笔记。",
    },
  ],
  en: [
    {
      title: "AI Application Development",
      text: "LLM, RAG, agents, and practical workflows from prototypes to usable systems.",
    },
    {
      title: "Backend System Design",
      text: "API design, data modeling, service structure, deployment, and operational notes.",
    },
    {
      title: "Technical Writing",
      text: "Turning project reviews, paper notes, and learning paths into reusable public notes.",
    },
  ],
};

export const timeline: Record<Lang, Array<{ time: string; title: string; text: string }>> = {
  zh: [
    {
      time: "现在",
      title: "搭建个人知识与作品入口",
      text: "先完成网站的视觉基底和信息架构，再逐步补充真实文章、项目详情和简历内容。",
    },
    {
      time: "下一步",
      title: "把项目复盘写成系列文章",
      text: "每个项目都记录背景、目标、技术选型、关键实现、问题复盘和后续计划。",
    },
    {
      time: "长期",
      title: "形成可持续的数字花园",
      text: "让博客既能展示成果，也能保存学习路径、想法草稿和可验证的技术判断。",
    },
  ],
  en: [
    {
      time: "Now",
      title: "Build the entry point for knowledge and work",
      text: "Stabilize the visual system and information architecture before expanding real posts and project pages.",
    },
    {
      time: "Next",
      title: "Turn project reviews into a series",
      text: "Document context, goals, technical choices, key implementation details, problems, and future plans.",
    },
    {
      time: "Long term",
      title: "Grow a sustainable digital garden",
      text: "Make the site useful for showing outcomes and preserving learning paths, drafts, and technical judgments.",
    },
  ],
};

export const skillGroups: Record<Lang, Array<{ title: string; items: string[] }>> = {
  zh: [
    { title: "AI 与数据", items: ["LLM 应用", "RAG", "NLP", "数据处理", "评测思路"] },
    { title: "后端工程", items: ["接口设计", "数据库", "服务部署", "日志监控", "工程规范"] },
    { title: "前端与内容", items: ["Astro", "响应式设计", "Markdown", "信息架构", "技术写作"] },
  ],
  en: [
    { title: "AI & Data", items: ["LLM Apps", "RAG", "NLP", "Data Processing", "Evaluation"] },
    { title: "Backend", items: ["API Design", "Databases", "Deployment", "Logging", "Standards"] },
    { title: "Frontend & Content", items: ["Astro", "Responsive UI", "Markdown", "Information Architecture", "Writing"] },
  ],
};

export const resumeHighlights: Record<Lang, Array<{ title: string; text: string }>> = {
  zh: [
    { title: "个人博客网站", text: "使用 Astro 重构个人站点，完成双语信息架构、内容集合、作品分类和博客入口。" },
    { title: "AI 知识库问答", text: "规划面向课程资料和论文的 RAG 应用，重点关注资料组织、检索质量和结果可追溯。" },
    { title: "后端服务模板", text: "准备沉淀常用后端项目的接口规范、数据库设计、配置管理和部署流程。" },
  ],
  en: [
    { title: "Personal Blog Website", text: "Rebuilt the site with Astro, bilingual routes, content collections, portfolio categories, and blog pages." },
    { title: "AI Knowledge Base QA", text: "Planning a RAG application for course materials and papers, focused on retrieval quality and traceability." },
    { title: "Backend Service Template", text: "Preparing reusable backend conventions for APIs, databases, configuration, and deployment." },
  ],
};

export function localizedPath(lang: Lang, path: string) {
  if (lang === "zh") return path;
  if (path === "/") return "/en";
  return `/en${path}`;
}

export interface AlternatePath {
  lang: AlternateLang;
  path: string;
}
