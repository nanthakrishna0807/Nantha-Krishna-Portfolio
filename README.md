# V. Nantha Krishna — Multi-Page Personal Portfolio

A responsive, production-ready **multi-page portfolio** built with **React**, **TypeScript**, **Vite**, and **React Router**. Designed with a cinematic matte black & light blue theme (`#080A0F` / `#141B26` / `#70C7FF` / `#C5E9FF`) plus a persistent ice-white light theme.

## Routes

- **`/` — Welcome**: Full-screen cinematic welcome page with your uploaded portrait, subtle blue particles, cursor-following spotlight, animated role headline, and buttons for **Explore Portfolio** (`/about`), **View Projects** (`/projects`), and **Download Resume**.
- **`/about` — About**: Professional introduction, career goals, soft skills, languages, and an expandable education timeline.
- **`/skills` — Skills**: Interactive skill categories (`Programming`, `Frontend`, `Backend`, `Databases`, `AI & Analytics`, `Development Tools`). Selecting any skill shows the projects associated with it.
- **`/projects` — Projects**: Ordered project cards (`CricConnect`, `SCORP`, `Human Recognition & Facial Expression System`, `IdeaBridge`, `Loan Predictor Application`).
- **`/projects/:slug` — Project Detail**: Dedicated page with overview, screenshots, technology stack, your role & contribution, and conditional GitHub/live-demo links.
- **`/experience` — Experience**: Interactive timeline covering your AI/ML internship at Nexilla Technologies, certifications, workshops, and conference achievements.
- **`/contact` — Contact**: Email, GitHub, LinkedIn, and Chennai location (phone number is kept private).

## Navigation

Consistent navigation bar across every page:

`NK | Welcome | About | Skills | Projects | Experience | Contact | Resume`

Includes active route highlighting, subtle page fade/slide transitions, browser Back/Forward support, direct URL access, responsive mobile menu, and dark/light theme toggle.

## Local Setup

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

Build output is written to `dist/`.

## SPA Routing on Vercel & Netlify

Both configs are already included so refreshing nested routes like `/projects/ideabridge` never returns a 404:

- **Vercel**: `vercel.json` rewrites all paths to `/index.html`.
- **Netlify**: `public/_redirects` maps `/* /index.html 200`.

## Updating Content

All profile details, links, skills, projects, education, experience, and resume configuration live in:

- **`src/data/portfolioData.ts`**

To switch the resume from DOCX to PDF, place your PDF at `public/resume/V_Nantha_Krishna_Resume.pdf` and update `profile.resume` in `src/data/portfolioData.ts`.
"# Nantha-Krishna-Portfolio" 
