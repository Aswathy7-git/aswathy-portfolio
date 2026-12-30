# aswathy-portfolio

Personal portfolio website for **Aswathy C**, a full-stack developer focused on LLM and RAG applications. It is a single-page site covering featured projects, experience, grouped skills, education and certifications, and contact details. All content comes from her résumé and LinkedIn profile.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) with TypeScript
- [Tailwind CSS 3](https://tailwindcss.com/)
- React 19
- No API keys, environment variables or external services required

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check a production build:

```bash
npm run build
npm start
```

## Customize the content

Almost everything you will want to change is in one file: **`data/portfolio.ts`**.

| What | Where in `data/portfolio.ts` |
| --- | --- |
| Name, title, tagline, contact links | `profile` |
| About paragraphs | `about` |
| Hero numbers | `highlights` (only use figures you can back up) |
| Projects | `projects` |
| Work experience | `experience` |
| Skill groups | `skillGroups` |
| Degrees and certifications | `education`, `certifications` |

**Project GitHub links:** each project's `repo` currently points to the GitHub profile. Replace these with the direct repository URLs.

**Résumé download:** replace `public/Aswathy_C_Resume.pdf` with an updated PDF, keeping the same file name.

**Colors:** the light and dark palettes are CSS variables at the top of `app/globals.css`. Change `--accent` to restyle the whole site.

## Project structure

```
aswathy-portfolio/
├── app/
│   ├── globals.css        # theme variables, base styles
│   ├── layout.tsx         # metadata, theme script
│   └── page.tsx           # page composition
├── components/
│   ├── Navbar.tsx  ThemeToggle.tsx  Footer.tsx
│   ├── Hero.tsx  AgentPipeline.tsx
│   ├── Projects.tsx  ProjectCard.tsx
│   ├── About.tsx  Experience.tsx  Skills.tsx
│   ├── Education.tsx  Contact.tsx
│   └── Reveal.tsx  SectionHeading.tsx  Icons.tsx
├── data/
│   └── portfolio.ts       # all site content
├── public/
│   └── Aswathy_C_Resume.pdf
└── package.json, tailwind.config.ts, tsconfig.json, ...
```

## Deploy

The site works on any Next.js host. On [Vercel](https://vercel.com/), import the repository and deploy with the default settings.
