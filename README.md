# Bhuneshvar · Portfolio

Personal portfolio at <https://bhuneshvar.vercel.app>. A static Next.js 15 site with Tailwind CSS 4 and Motion. There is no database, auth or API: all content lives in [`lib/data.ts`](lib/data.ts).

## Run locally

```bash
npm install
npm run dev
```

## Update the content

Edit `lib/data.ts` (profile, stats, projects, experience, skills). Components only render that data.

## Checks

```bash
npm run typecheck
npm run build
```

## Deploy

Pushes to the production branch deploy on Vercel. No environment variables are required.
