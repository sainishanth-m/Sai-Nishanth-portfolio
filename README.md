# Sai Nishanth — Developer Portfolio

Personal professional portfolio for **Sai Nishanth**, AI Engineer & Full Stack Developer based in Vijayawada, India. Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and MDX. Features a clean modern design, high performance, interactive animations, and a centralized configuration architecture.

![Portfolio preview](./public/assets/readme-preview.png)

**Live Demo:** [https://sai-nishanth-portfolio.vercel.app/](https://sai-nishanth-portfolio.vercel.app/) · **GitHub:** [github.com/sainishanth-m](https://github.com/sainishanth-m) · **LinkedIn:** [linkedin.com/in/sainishanth-m](https://www.linkedin.com/in/sainishanth-m/)

---

## Highlights

- **Hero & Profile:** Dynamic intro, interactive rotating titles, avatar smile hover animation, live timezone comparison widget, and last-played music status.
- **Tech Stack:** Grid of frontend, backend, database, and devops tooling with SVG iconography.
- **Featured Experience:** High-impact professional work milestones with company logos and expandable details.
- **Projects:** Interactive cards with live preview links, GitHub repositories, and full-length MDX case study articles.
- **Achievements:** Hackathon awards and developer summit milestones with photo galleries.
- **Articles & Blog:** MDX-driven technical writing with cover imagery and clean reading typography.
- **Resume:** Embedded resume preview with direct PDF download functionality.
- **Command Palette:** Fast navigation across all pages and profiles via `⌘K` / `Ctrl+K`.
- **Theme Support:** Dark and light modes with seamless system preference synchronization.
- **Pixel:** Interactive cursor companion follower.

---

## Tech Stack

| Layer | Tools |
|-------|-------|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) & React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, Liquid Gradients, Glassmorphism |
| Content | MDX (`gray-matter`, `next-mdx-remote`, `remark-gfm`) |
| Icons | [Phosphor Icons](https://phosphoricons.com/), [Lucide React](https://lucide.dev/) |
| UI Primitives | Radix UI (`collapsible`, `slot`, `tooltip`), cmdk |
| Animation | Motion |
| Theme | next-themes |

---

## Getting Started

### Prerequisites

- Node.js 18+ (tested on Node.js 20 & 24)
- npm, pnpm, or yarn

### Installation & Run

```bash
# Clone the repository
git clone https://github.com/sainishanth-m/Sai-Nishanth-portfolio.git
cd Sai-Nishanth-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the Next.js development server with hot-reload |
| `npm run build` | Compiles an optimized production build |
| `npm start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint type and code style validation |

---

## Project Structure & Architecture

```
├── content/              # Long-form markdown content
│   ├── blog/             # MDX blog posts
│   └── projects/         # Detailed project case studies
├── data/
│   └── visitors.json     # Local fallback visitor store
├── public/
│   ├── assets/           # Images, project covers, logos & PDF resume
│   └── oneko/            # Interactive cursor companion
├── src/
│   ├── app/              # Next.js App Router pages and API routes
│   │   ├── about/        # Narrative about page
│   │   ├── achievements/ # Awards & milestones
│   │   ├── blog/         # Articles & post reader
│   │   ├── books/        # Recommended reading list
│   │   ├── favourites/   # Favorite films and series
│   │   ├── projects/     # Project showcase & case studies
│   │   ├── resume/       # Resume preview & download
│   │   └── work/         # Complete career history
│   ├── components/       # UI primitives & landing sections
│   ├── config/           # Centralized data files for easy editing
│   └── lib/              # Metadata helpers, MDX parsers, tech icons
```

---

## Customizing Content

All personal information is decoupled from UI code and centralized in **`src/config/`**:

| File | Purpose |
|------|---------|
| `src/config/meta.ts` | Site title, SEO description, canonical URL, author initials, social metadata |
| `src/config/hero.ts` | Name, role, email, bio, location, timezone, social links |
| `src/config/about.ts` | Headline, bio story, core principles, traits, connect links |
| `src/config/experience.ts` | Work history, roles, companies, tech stack, and achievements |
| `src/config/projects.ts` | Projects array with slugs, descriptions, tech tags, demo & repo links |
| `src/config/achievements.ts` | Hackathon wins and awards with gallery images |
| `src/config/education.ts` | Degree, schools, graduation years, and technical skill sets |
| `src/config/resume.ts` | Resume paths, file IDs, and download endpoints |
| `src/config/tech-stack.ts` | Technology icons and order displayed on the home page |
| `src/config/quote.ts` | Featured quote and rotating hero subtitle titles |

---

## License

MIT License — Copyright (c) 2026 Sai Nishanth.
