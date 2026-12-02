// Single source for portfolio content. No em-dashes in visible copy.
export const contact = {
  email: "pakimtehan@gmail.com",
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
    desc: "I built their WooCommerce website, run their SEO, wrote their custom lead-tracking plugin and work on their lead generation.",
    did: ["WooCommerce website with bookable services", "Technical and local SEO, schema, weekly blog", "Custom lead-tracking plugin (PHP)", "Lead generation: landing pages, quote forms, CRO"],
    image: "/assets/projects/spc.webp",
    stack: ["WordPress", "WooCommerce", "Elementor", "PHP", "GA4", "Search Console"],
    url: "https://smartpropertychecks.com", urlLabel: "Visit site",
    tint: "#E3EBF1",
  },
  {
    id: "gemini-live",
    logos: ["electron","nodedotjs","googlegemini","claude","typescript"],
    title: "Voice-first AI desktop assistant",
    kind: "Gemini Live, personal product",
    desc: "A voice-first desktop assistant that acts on your computer. It talks in real time, runs a team of AI agents in parallel and remembers context.",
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
    desc: "The admin dashboard for Pak Imtehan, plus a daily AI pipeline that writes news posters, sends them for review and posts approved ones to Instagram.",
    did: ["Admin dashboard for content and posters", "AI writes and fact-checks daily posts", "Posters rendered with Playwright", "Scheduled by a Cloudflare Worker with D1"],
    image: "/assets/projects/pakimtehan-ai-posters.webp",
    stack: ["Python", "Playwright", "Gemini API", "Cloudflare Workers", "Instagram API"],
    tint: "#DCE3E8",
  },
  {
    id: "tpf",
    logos: ["javascript","python","googlegemini","instagram"],
    title: "Poster studio and Instagram automation",
    kind: "The Prime Feed",
    desc: "A poster studio with six brand templates and an editor, connected to automatic Instagram posting with AI captions and hashtags.",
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
    desc: "I redesigned the website for A & R MultiBiz, the parent company of Pak Imtehan. Rebuilt in Astro with an interactive particle hero and deployed on Cloudflare.",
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
    desc: "A Flappy Bird style game where a neural network, trained by a genetic algorithm, learns to play on its own.",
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
    points: [
      "Built the admin dashboard for content, posters and Instagram publishing.",
      "Built the AI news-poster pipeline and automatic Instagram posting for Pak Imtehan and The Prime Feed.",
      "Redesigned the website for the parent company, A & R MultiBiz.",
    ],
  },
  {
    period: "2023 - 2025",
    role: "Full-Stack Web Developer, then Lead",
    org: "Dynamic Leo, Islamabad",
    points: [
      "Shipped 25+ client websites for businesses in the UAE, UK and Pakistan.",
      "Built WooCommerce stores, custom ACF setups and REST API integrations.",
    ],
  },
  {
    period: "2022 - 2023",
    role: "Independent Developer",
    org: "Freelance and personal projects",
    points: ["Built FlapMind, a neural network game trained with a genetic algorithm.", "Designed and built websites for small businesses."],
  },
];
