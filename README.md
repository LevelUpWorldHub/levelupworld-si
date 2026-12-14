# levelupworld

Public site and project showcase for Level Up World LLC (https://levelupworld.io). Next.js App Router, static output, no database.

## Pages

- `/` company home and featured work
- `/projects` all projects with a stage filter
- `/projects/[slug]` one project
- `/about`

## Data

All project cards come from one file: `content/projects.json`. Only entries with `"visibility": "public"` are ever rendered. This repository is public, so the file lists only entries that are safe to show; keep anything else out of it entirely.

Rules for entries:

- Every link must already be public and load without a login. Use `null` for a link that does not exist yet. Never guess a URL.
- Videos go on the @LevelUpWorld-e2p YouTube channel only.
- Event names are text only. No event logos.
- Company name is Level Up World LLC.

`npm run check:data` enforces the schema rules and fails on withheld topics.

## Develop

```bash
npm ci
npm run dev      # http://localhost:3000
npm test         # data check + typecheck
npm run build
```

Deploys on Vercel (team adtoplate) from `main`.
