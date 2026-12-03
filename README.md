# Prathamesh Mungekar — AI Engineering Portfolio

A premium, product-led portfolio documenting the transition from software engineering to Generative AI engineering. The site is built around systems, decisions, and lessons rather than a traditional résumé layout.

## Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- shadcn-style UI primitives with Radix Slot
- Lucide icons

## Content model

All personal, project, capability, and editorial content lives in:

`src/data/portfolio.json`

Update that file to change site copy, project links, skills, journey milestones, or social profiles. Components only define presentation and interaction.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production checks:

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the framework preset as Next.js.
4. Deploy; no environment variables are required.
5. Point the desired domain to the deployment.
6. Update `metadataBase`, sitemap, and robots URLs if the production domain differs from `prathameshmungekar.dev`.

## Key files

- `src/components/portfolio.tsx` — page composition and interactions
- `src/components/ui/button.tsx` — reusable shadcn-style button
- `src/data/portfolio.json` — single content source
- `src/app/globals.css` — visual system, grids, spotlights, and accessibility
- `src/app/opengraph-image.tsx` — generated social preview
- `src/app/resume/page.tsx` — printable profile brief
- `src/app/sitemap.ts` and `src/app/robots.ts` — search metadata

## Design system

The palette uses a near-black base, zinc neutrals, cyan as the primary signal, and violet/amber only to distinguish system types. Geist handles editorial text; Geist Mono labels architecture and system metadata. Motion respects the operating system’s reduced-motion preference.

## Recommended next improvements

- Replace the profile brief with the final résumé once supplied.
- Add verified employment and certification details to the JSON source.
- Add real project screenshots or short product demos.
- Connect the writing section to an MDX content collection.
- Fetch GitHub contribution data at build time and cache it.
- Add privacy-friendly analytics and Core Web Vitals monitoring.
