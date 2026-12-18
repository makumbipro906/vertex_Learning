I prepared this implementation prompt for a review-only approval step.

# Goal

Implement Vertex's standalone Sanity content model and Studio for courses, embedded course modules, lessons, instructors, and categories. Add a server-only Sanity read client and typed data access functions to the Next.js app.

# Skills and guidance reviewed

- `my-app/AGENTS.md`, especially the content model, standalone workspace, private dataset, and server-only data-layer requirements.
- `sanity-best-practices`, including schema, Next.js, security, GROQ, Portable Text, Studio-structure, and project-structure guides.
- `content-modeling-best-practices`, including reference-vs-embedding, content reuse, taxonomy, and separation-of-concerns references.
- Installed Next.js 16 documentation for server/client boundaries and data fetching.

# Code inspected

- `y/` is the standalone Sanity Studio workspace on Sanity 7, with project `8dni8r8f`, `production` dataset, and an empty schema registry.
- `my-app/` is the Next.js 16 App Router workspace. Clerk is already configured and must remain unchanged.
- Studio schema currently has one empty registry; there are no content schemas, Sanity client, query layer, or Sanity dependencies in the web app.

# Decisions and assumptions

- Keep the Studio in `y/`; do not embed it in Next.js or deploy shared Sanity resources.
- Implement exactly the five requested model concepts. `module` is an embedded object in courses; instructor, category, course, and lesson are documents.
- Use Sanity references for reusable instructor/category relationships and course-module lesson membership. Derive a lesson's parent course through reverse references, not a stored parent field.
- Use Portable Text for lesson notes and instructor bios; represent lesson resources and course outcomes as typed objects.
- Configure project ID and dataset through environment variables. Keep the read token server-only and do not read or print existing environment files.
- The project scaffold uses a private Sanity dataset. Data functions will fail with a clear configuration error when required environment variables are missing; they will never fall back to mock or success-shaped data.
- Data access is read-only and published-content oriented. Do not add content writes, progress records, video ingestion, search, new pages, or Visual Editing in this change.
- Do not deploy the Studio or schema, create tokens, change CORS, or alter the existing homepage/authentication.

# Files expected to change

- `y/schemaTypes/index.ts` and new schema files under `y/schemaTypes/`.
- `y/sanity.config.ts` and `y/sanity.cli.ts` for an orderly Vertex Studio and environment-based project settings.
- `y/.env.example` for safe Studio configuration documentation.
- `my-app/package.json` and lockfile to add `next-sanity`.
- `my-app/lib/sanity/` for the server-only client, GROQ queries, result types, and read functions.
- `my-app/.env.example` for the web app's Sanity environment contract.

# Requirements

1. Define validated, editor-friendly schemas:
   - Course: title/slug, summary, cover image, level, price/currency, optional popular flag, student count, learning outcomes, instructor/category references, ordered embedded modules.
   - Module object: title, summary, ordered lesson references; no persisted module or lesson numbering.
   - Lesson: title/slug, supported-provider HTTPS video URL field, poster image, duration, preview flag, display student count, Portable Text notes, key points, optional pro tip, and typed resources.
   - Instructor: name/slug, photo, expertise, Portable Text bio.
   - Category: title/slug and description.
2. Organize Studio navigation as Courses, Lessons, Instructors, Categories; keep modules editable in their parent course.
3. Use server-only Sanity client code with environment-based project/dataset configuration, a required private read token, a pinned API version, and CDN reads.
4. Provide typed GROQ queries and read functions for course catalog, course by slug, lesson by slug (including reverse course association), instructor by slug, and categories.
5. Keep all Sanity credentials out of browser code and Git. Add committed examples with names/placeholders only; do not create or alter real local environment values.
6. Preserve current Next.js pages, Clerk auth, and separate deployable workspaces.

# Security considerations

- Never expose `SANITY_API_READ_TOKEN` or place it in `NEXT_PUBLIC_*`, `SANITY_STUDIO_*`, browser code, Studio config, or committed files.
- Do not read existing `.env*` files or print credentials.
- Keep project ID and dataset configurable, use no public-dataset fallback, and make missing server configuration explicit.
- Do not run deployment, token creation, CORS, or other shared-resource mutation commands.

# Acceptance criteria

- Studio has all five model concepts with the relationships and validations above, and a useful document navigation order.
- Web app has a server-only read layer with the specified functions and no client-accessible Sanity token.
- Environment examples are committed and contain no real credentials.
- Existing Clerk and homepage behavior remains unchanged.
- Studio TypeScript/build and web typecheck/lint/production build succeed.

# Checks to run

- In `y/`: `npx tsc --noEmit`, `npm run build`.
- In `my-app/`: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Inspect the resulting diff and ensure no real `.env*` files or tokens are staged.

# Manual test

1. Add the documented environment values locally, using a private-dataset read token only in `my-app/.env.local`; never commit it.
2. Start the Studio with `cd y && npm run dev`, authenticate in the browser, and verify the four document groups plus embedded module editing.
3. Start the web app with `cd my-app && npm run dev`; import each exported server-side read function in a Server Component or server-side test and verify it returns published data from the configured dataset.
4. Remove or omit the required read token and verify a data call reports a clear configuration error without exposing any secret.
