# Vertex Sanity Studio

Standalone Sanity Studio for authoring Vertex learning content. It connects to
project `8dni8r8f` and the `production` dataset. The project ID and dataset are
configured in `sanity.config.ts` and `sanity.cli.ts`; the Studio does not need
an API token.

## Local development

```bash
npm run dev
```

The Studio runs separately from the Next.js app in `my-app/`. The web app uses
its own server-only Sanity client and private read token in `my-app/.env.local`.
Never put that token in Studio configuration, browser-visible environment
variables, or committed files.

## Content model

- Courses reference instructors and categories and contain ordered modules.
- Modules contain ordered lesson references.
- Lessons, instructors, and categories are independently editable documents.
- Course module, learning outcome, and lesson resource are reusable object
  types.

## Commands

- `npm run dev` starts the local Studio.
- `npm run build` builds the Studio.
- `npx tsc --noEmit` checks schema types.
- `npm run typegen` extracts the schema and generates types for the app's GROQ
  queries.
