# Next.js Portfolio Website

A responsive, accessible developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Centralized Content Config**: Update your bio, projects, experience, skills, and social links in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Dark & Light Theme**: Persistent theme toggle with system preference detection.
- **Interactive Project Filtering**: Filter projects by category (`All`, `Full-Stack`, `Frontend`, `Systems`).
- **Dynamic Case Study Pages**: Dedicated `/projects/[slug]` routes generated statically via `generateStaticParams`.
- **Contact Form & API Route**: Validated contact form connected to `POST /api/contact` plus one-click email copy.

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
