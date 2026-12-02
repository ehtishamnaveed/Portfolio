// Single source for portfolio content. No em-dashes in visible copy.
export const contact = {
  email: "m.ehtisham.naveed@gmail.com",
  github: "https://github.com/ehtishamnaveed",
  linkedin: "https://www.linkedin.com/in/ehtishamnaveed/",
};

export type Project = {
  id: string; title: string; kind: string; desc: string; image: string;
  did: string[]; stack: string[]; logos: string[]; url?: string; urlLabel?: string; tint: string; dark?: boolean;
};

export const projects: Project[] = [
  {
    id: "spc",
    logos: ["wordpress","woocommerce","elementor","php","googleanalytics","googlesearchconsole"],
    title: "WooCommerce website, SEO and lead tracking",
    kind: "Smart Property Checks",
    desc: "A UK compliance company. I built their WooCommerce site, run their SEO and wrote a plugin that tracks where every lead comes from.",
    did: ["WooCommerce website with bookable services", "Technical and local SEO, schema, weekly blog", "Custom lead-tracking plugin (PHP)", "Lead generation: landing pages, quote forms, CRO"],
    image: "/assets/projects/spc.webp",
    stack: ["WordPress", "WooCommerce", "Elementor", "PHP", "GA4", "Search Console"],
    url: "https://smartpropertychecks.com", urlLabel: "Visit site",
    tint: "#E3EBF1",
  },
  {
    id: "aiblueprint",
    logos: ["wordpress","elementor","php"],
    title: "AI strategy consultancy website",
    kind: "The AI Blueprint",
    desc: "A website for an AI strategy consultancy. I built its service pages, a case study layout for public-sector work and an enquiry form that routes by topic.",
    did: ["Service pages for three advisory lines", "Case study layout for public-sector and regulated work", "Enquiry form that routes by topic", "Smooth scrolling and scroll-triggered animation"],
    image: "/assets/projects/theaiblueprint.webp",
    stack: ["WordPress", "Elementor Pro", "Lenis", "Scroll animation"],
    url: "https://theaiblueprint.net", urlLabel: "Visit site",
    tint: "#0F0F2E",
  },
  {
    id: "gemini-live",
    logos: ["electron","nodedotjs","googlegemini","claude","typescript"],
    title: "Voice-first AI desktop assistant",
    kind: "Gemini Live, personal product",
    desc: "My own desktop app. You talk to it, and a team of AI agents does the work on your computer.",
    did: ["Real-time voice with the Gemini Live API", "12-agent dev team working in parallel", "Works with Gemini, OpenRouter or Claude Code", "Usage and cost tracking per model"],
    image: "/assets/projects/gemini-live.webp",
    stack: ["Electron", "Node.js", "Gemini API", "Claude Code", "Multi-agent"],
    tint: "#1F3E51",
  },
  {
    id: "pak-imtehan",
    logos: ["python","googlegemini","cloudflareworkers","githubactions","instagram"],
    title: "Admin dashboard and AI news automation",
    kind: "Pak Imtehan",
    desc: "An exam prep platform. I built their admin dashboard and an AI pipeline that makes daily news posters and posts them to Instagram.",
    did: ["Admin dashboard for content and posters", "AI writes and fact-checks daily posts", "Posters rendered with Playwright", "Scheduled by a Cloudflare Worker with D1"],
    image: "/assets/projects/pakimtehan-ai-posters.webp",
    stack: ["Python", "Playwright", "Gemini API", "Cloudflare Workers", "Instagram API"],
    tint: "#DCE3E8",
  },
  {
    id: "luminor",
    logos: ["wordpress","php","woocommerce"],
    title: "LMS platform and automated content uploads",
    kind: "Luminor Academy",
    desc: "An MDCAT prep academy. I ran their WordPress learning platform for over a year and automated course uploads with the WordPress API.",
    did: ["Managed the WordPress LMS for over a year", "Courses, programs and student admissions", "Automated content uploads via the WordPress REST API", "Ongoing fixes, updates and support"],
    image: "/assets/projects/luminor.webp",
    stack: ["WordPress", "LMS", "WordPress REST API", "PHP", "Automation"],
    url: "https://luminor.com.pk", urlLabel: "Visit site",
    tint: "#EAF1F6",
  },
  {
    id: "tpf",
    logos: ["javascript","python","googlegemini","instagram"],
    title: "Poster studio and Instagram automation",
    kind: "The Prime Feed",
    desc: "A news brand. I built their poster studio and automated Instagram posting with AI captions.",
    did: ["Six brand poster templates", "Visual editor for text and photos", "Automatic Instagram posting", "AI captions, hashtags and retries"],
    image: "/assets/projects/tpf-studio.webp",
    stack: ["JavaScript", "Python", "Instagram Graph API", "AI captions"],
    tint: "#EFEEEA",
  },
  {
    id: "armultibiz",
    logos: ["astro","tailwindcss","cloudflare"],
    title: "Company website redesign",
    kind: "A & R MultiBiz",
    desc: "The parent company of Pak Imtehan. I redesigned their website in Astro with an interactive particle hero.",
    did: ["Astro site with Tailwind CSS", "Interactive WebGL particle hero", "Smooth scrolling and motion", "Deployed on Cloudflare Pages"],
    image: "/assets/projects/armultibiz.webp",
    stack: ["Astro", "WebGL", "Tailwind CSS", "Cloudflare"],
    url: "https://armultibiz.pages.dev", urlLabel: "Visit site",
    tint: "#0B1D26",
  },
  {
    id: "flapmind",
    logos: ["python","git"],
    title: "A game where AI learns to play",
    kind: "FlapMind, personal project",
    desc: "A Flappy Bird style game where a neural network teaches itself to play.",
    did: ["Neural network player", "Genetic algorithm training", "Manual and AI game modes", "Adjustable difficulty and themes"],
    image: "/assets/MainScreen.png",
    stack: ["Python", "Pygame", "Neural networks"],
    url: "https://github.com/ehtishamnaveed/FlapMind", urlLabel: "View code",
    tint: "#E3EBF1",
  },
];

export const services = [
  {
    title: "Websites that sell",
    desc: "WordPress and WooCommerce sites with booking, checkout and pages built to convert.",
    logos: ["wordpress", "woocommerce", "elementor", "php", "astro", "tailwindcss"],
    proof: { label: "Smart Property Checks", href: "#spc" },
  },
  {
    title: "SEO and lead tracking",
    desc: "Technical SEO, schema and content, plus tracking that shows where every lead comes from.",
    logos: ["googlesearchconsole", "googleanalytics", "wordpress", "php"],
    proof: { label: "Smart Property Checks", href: "#spc" },
  },
  {
    title: "AI automation",
    desc: "Pipelines that write, design and publish content daily, with a human approval step.",
    logos: ["googlegemini", "claude", "python", "cloudflareworkers", "githubactions", "instagram"],
    proof: { label: "Pak Imtehan and The Prime Feed", href: "#pak-imtehan" },
  },
  {
    title: "AI apps and agents",
    desc: "Desktop and web apps where AI agents do real work: voice, files, code and the browser.",
    logos: ["electron", "nodedotjs", "googlegemini", "claude", "typescript", "react"],
    proof: { label: "Gemini Live", href: "#gemini-live" },
  },
];

export const marquee = ["wordpress","woocommerce","elementor","php","astro","react","nextdotjs","tailwindcss","typescript","javascript","nodedotjs","python","fastapi","cloudflare","githubactions","mysql","nginx","linux","electron","googlegemini","claude","gsap","git","instagram"];

export const experience = [
  {
    period: "2025 - now",
    role: "Web Developer and DevOps",
    org: "Pak Imtehan (part-time)",
    summary: "I build the internal tools and automation behind Pak Imtehan's daily content.",
    points: [
      "Built the admin dashboard where the team reviews, edits and approves content before it goes live.",
      "Built an AI pipeline that writes daily news posters and posts approved ones to Instagram for Pak Imtehan and The Prime Feed.",
      "Redesigned the website for the parent company, A & R MultiBiz.",
    ],
    tools: ["Python", "Playwright", "Gemini API", "Cloudflare Workers", "D1", "Instagram API", "Astro"],
  },
  {
    period: "2023 - 2025",
    role: "Full-Stack Web Developer, then Lead",
    org: "Dynamic Leo, Islamabad",
    summary: "I built client websites from start to launch and grew from developer to lead.",
    points: [
      "Shipped 25+ websites for businesses in the UAE.",
      "Built WooCommerce stores with custom ACF setups and REST API integrations.",
    ],
    tools: ["WordPress", "WooCommerce", "ACF", "PHP", "REST APIs", "Elementor"],
  },
  {
    period: "2022 - 2023",
    role: "Independent Developer",
    org: "Freelance and personal projects",
    summary: "I took on small client sites and built my own projects to learn.",
    points: [
      "Built FlapMind, a game where a neural network learns to play using a genetic algorithm.",
      "Designed and built websites for small businesses.",
    ],
    tools: ["Python", "Pygame", "WordPress"],
  },
];
