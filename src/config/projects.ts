export type Project = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  href: string;
  website?: string;
  featured?: boolean;
  /** Optional cover image for project cards */
  cover?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "verirag",
    title: "VeriRAG",
    date: "11.2024",
    description:
      "An open-source knowledge workspace that turns documents, websites, and Google Drive files into cited, streaming answers.",
    tech: ["React", "Vite", "FastAPI", "Python", "ChromaDB", "PostgreSQL", "BM25", "sentence-transformers"],
    href: "https://github.com/sainishanth-m/VERIRAG",
    website: "https://verirag-eta.vercel.app/",
    featured: true,
    cover: "/assets/projects/verirag.png",
    gradient: "from-emerald-500/25 via-teal-500/15 to-cyan-500/25",
  },
  {
    slug: "find-my-blood",
    title: "FindMyBlood",
    date: "10.2024",
    description:
      "A modern blood donor discovery and management web application that connects patients in need with compatible blood donors, upcoming donation camps, and a live donor dashboard.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Radix UI", "React Router", "TanStack Query"],
    href: "https://github.com/sainishanth-m/FindMyBlood",
    website: "https://findmyblood.vercel.app/",
    featured: true,
    cover: "/assets/projects/find-my-blood.png",
    gradient: "from-red-500/25 via-rose-500/15 to-pink-500/25",
  },
  {
    slug: "voxara-ai",
    title: "VOXARA.AI",
    date: "12.2024",
    description:
      "A voice-first multilingual adaptive RAG engine for English, Hindi, Marathi, and code-mixed speech with parallel hybrid retrieval, cross-encoder reranking, and strict grounding verification.",
    tech: ["React", "Vite", "Tailwind CSS", "FastAPI", "Python", "Qdrant", "Google Gemini", "BM25"],
    href: "https://github.com/sainishanth-m/voxara.ai",
    website: "https://voxara-ai.vercel.app/",
    featured: true,
    cover: "/assets/projects/voxara-ai.png",
    gradient: "from-indigo-500/25 via-sky-500/15 to-cyan-500/25",
  },
  {
    slug: "resume-checker",
    title: "Resume Checker (AI Automation)",
    date: "11.2024",
    description:
      "An AI-powered Telegram bot built with Make.com that automates resume evaluation. It extracts content from Google Docs and delivers professional PDF/Email reports using GPT-5-mini.",
    tech: ["Make.com", "GPT-5-mini", "Telegram Bot API", "Google Docs API", "Regex"],
    href: "https://eu1.make.com/public/shared-scenario/d6KWpRuCf7a/telegram-watch-updates",
    website: "https://t.me/My_Resume_Checkerbot",
    featured: true,
    cover: "/assets/projects/resume-checker.png",
    gradient: "from-violet-500/25 via-purple-500/15 to-indigo-500/25",
  },
  {
    slug: "pongrl-pro",
    title: "PongRL Pro",
    date: "12.2024",
    description:
      "An open-source Deep Reinforcement Learning research workspace that turns raw Atari 2600 pixel streams into an autonomous, playable Pong agent with live telemetry and empirical training analytics.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "FastAPI", "Python", "PyTorch", "Gymnasium"],
    href: "https://github.com/sainishanth-m/PongRL",
    website: "https://pong-rl-szoy.vercel.app/",
    featured: true,
    cover: "/assets/projects/pongrl-pro.png",
    gradient: "from-sky-500/20 via-cyan-500/15 to-blue-500/20",
  },
  {
    slug: "enterprise-ai-lakehouse",
    title: "Enterprise AI Lakehouse",
    date: "12.2024",
    description:
      "A full-stack Medallion Architecture (Bronze → Silver → Gold) data lakehouse and Retrieval-Augmented Generation (RAG) workspace that turns unstructured logs, telemetry, JSON, and PDFs into 384-dimensional vector indices and grounded, cited answers.",
    tech: ["React", "Vite", "Palantir Blueprint", "FastAPI", "Python", "Apache Parquet", "Delta Lake", "NumPy", "Google Gemini"],
    href: "https://github.com/sainishanth-m/Chat-with-PDF-Enterprise-AI-Lakehouse-Pipeline",
    website: "https://enterprise-ai-lakehouse.vercel.app/",
    featured: true,
    cover: "/assets/projects/enterprise-ai-lakehouse.png",
    gradient: "from-amber-500/20 via-orange-500/15 to-yellow-500/20",
  },
  {
    slug: "navaneeth-photography",
    title: "Navaneeth Photography",
    date: "09.2024",
    description:
      "A bespoke freelance portfolio and client booking platform built for Navaneeth Photography—featuring curated visual galleries, responsive image optimization, and direct inquiry workflows.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    href: "https://github.com/sainishanth-m/navaneetg",
    website: "https://navaneeth-photography.vercel.app/",
    cover: "/assets/projects/navaneeth-photography.png",
    gradient: "from-stone-500/20 via-neutral-500/15 to-zinc-500/20",
  },
];
