export const siteConfig = {
  name: "Sai Nishanth",
  title: "Sai Nishanth | AI Engineer & Full Stack Developer",
  description:
    "AI engineer and full-stack developer building RAG systems, LLM apps, and real-world products. Passionate about integrating AI into full-stack applications to solve real-world problems.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://sai-nishanth-portfolio.vercel.app"),
  githubUsername: "sainishanth-m",
  twitterHandle: "@sainishanth",
  initials: "SN",
  ogImage: "/assets/og-image.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  copyright: "All rights reserved.",
};
