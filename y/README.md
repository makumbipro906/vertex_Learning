# Vertex Sanity Studio

Standalone Sanity Studio for authoring Vertex courses and learning content.

## Local setup

Copy `.env.example` to `.env.local` and keep the configured project ID and dataset:

```bash
cp .env.example .env.local
npm run dev
```

The Studio uses the `production` dataset in the Sanity project configured by
`SANITY_STUDIO_PROJECT_ID`. These Studio variables contain no API token.

## Content model

- **Courses** are top-level documents with instructor/category references and ordered embedded modules.
- **Modules** are embedded in their course and contain ordered lesson references. Their display numbers come from array order.
- **Lessons**, **Instructors**, and **Categories** are independently editable documents.
- A lesson's parent course is derived from the course's module lesson references; it is not stored on the lesson.

## Commands

- `npm run dev` starts the local Studio.
- `npm run build` builds the Studio.
- `npx tsc --noEmit` checks schema types.

The web app has a separate server-only Sanity client under `my-app/lib/sanity`.
Configure its private read token in `my-app/.env.local`; never put that token in
Studio environment variables or commit it.
