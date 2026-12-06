import { heroConfig } from "@/config/hero";

export const aboutConfig = {
  headline: ["Building with AI,", "crafting full-stack systems."],
  intro:
    "I'm Sai Nishanth — an **AI engineer** and **full-stack developer** building RAG systems, LLM apps, and real-world products. Passionate about integrating AI into full-stack applications to solve real-world problems.",
  quote:
    "I think they’re gonna be powerful tools. Ultimately, there’s no replacing human creativity.",
  traits: ["AI Engineer", "Builder", "Problem Solver", "Creator"] as const,
  traitStyles: {
    "AI Engineer":
      "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-300",
    Builder:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/80 dark:bg-emerald-950/40 dark:text-emerald-300",
    "Problem Solver":
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-300",
    Creator:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/80 dark:bg-violet-950/40 dark:text-violet-300",
  },
  meta: [
    { label: "Location", value: heroConfig.location },
    { label: "Status", value: "Open to opportunities" },
    { label: "Focus", value: "AI · RAG · Full-Stack" },
  ],
  story: {
    title: "The Journey",
    paragraphs: [
      "My journey began with a drive to understand how modern software and intelligent systems can transform data into real, accessible impact. Building tools that solve everyday problems using both strong backend foundations and intuitive frontends quickly became my calling.",
      "I spend my time engineering across the full stack — developing responsive interfaces in Next.js, React, and TypeScript, and pairing them with high-throughput Python and Node.js APIs, vector search pipelines, and persistent database architectures.",
      "I am deeply focused on the intersection of AI and practical software: building RAG (Retrieval-Augmented Generation) pipelines, LLM-powered applications, and reliable workflows that make intelligent software fast, verifiable, and delighting to use.",
      "For me, engineering is about craftsmanship and solving real human problems. I prioritize clean contracts, thoughtful UX, and shipping products that work consistently in production.",
    ],
  },
  principles: {
    title: "Engineering Principles",
    items: [
      {
        title: "Architecture first",
        description:
          "Clear abstractions, modular components, and decoupled services make systems sustainable as complexity scales.",
      },
      {
        title: "Solve real problems",
        description:
          "AI and technology are means to an end. True engineering value comes from solving actual user pain points.",
      },
      {
        title: "Performance by default",
        description:
          "Fast loading times, edge caching, and optimized rendering are core user features, not afterthoughts.",
      },
      {
        title: "Continuous curiosity",
        description:
          "The landscape moves fast. I stay ahead by building prototypes, learning in public, and experimenting constantly.",
      },
    ],
  },
  beyond: {
    title: "Beyond the Screen",
    paragraphs: [
      "When I'm not writing code or experimenting with new models, you can find me exploring emerging developer tools, contributing to open-source discussions, and reading about distributed systems.",
      "I believe in continuous learning, building in public, and creating technology that brings positive utility to people.",
    ],
  },
  connectLinks: [
    {
      name: "Email",
      href: `mailto:${heroConfig.email}`,
      icon: "mail" as const,
    },
    {
      name: "GitHub",
      href: "https://github.com/sainishanth-m",
      icon: "github" as const,
    },
    {
      name: "LeetCode",
      href: "https://leetcode.com/u/sainishanth_m/",
      icon: "leetcode" as const,
      previewImage: "/assets/previews/leetcode.png",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/sainishanth-m/",
      icon: "linkedin" as const,
      previewImage: "/assets/previews/linkedin.jpg",
    },
  ],
};
