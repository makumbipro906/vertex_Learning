# Lesson page design implementation prompt

## Goal

Update the existing lesson page to match `design/vertex-lesson.png`. Keep the page connected to the published Sanity lesson and course content. Keep the lesson video playing inside the page through the provider embed.

## Skills and guidance

1. Follow `my-app/AGENTS.md`, especially its requirements to match the supplied screen, preserve server and client boundaries, and get approval before coding.
2. Follow the `/develop` UI guide and its image reference and accessibility guidance.
3. Follow the Sanity best practices for Next.js and GROQ. Keep published content reads on the server and return only fields the page uses.
4. Reuse the current Clerk course bookmark behavior. Do not add a new lesson bookmark store or change authentication.
5. Follow the installed Next.js App Router guidance for Server and Client Components.

## Inspected code and data

1. The existing route is `my-app/app/lessons/[slug]/page.tsx`.
2. Lesson data is loaded by `getLessonBySlug` in `my-app/lib/sanity/data.ts`.
3. `getCourseBySlug` in the same file returns ordered modules and lesson references with their titles, slugs, durations, and preview flags.
4. `my-app/lib/sanity/types.ts` and `my-app/lib/sanity/queries.ts` define the current lesson and course data shapes.
5. The Studio lesson schema in `y/schemaTypes/documents/lesson.ts` provides video URL, thumbnail, duration, student count, Portable Text notes, key points, a tip, and resources. It has no lesson summary or learner progress field.
6. `my-app/components/course-header.tsx`, `my-app/components/course-bookmark.tsx`, and the course bookmark API provide existing navigation and account saved course behavior.
7. `my-app/app/globals.css` contains the current color and layout tokens, plus the existing lesson page styles.
8. The seeded lesson at `/lessons/nextjs-app-router-in-depth-file-system-routing` uses a YouTube video URL.

## Decisions and assumptions

1. Use the existing lesson query for the lesson, then use its related course slug with the existing course query to build the complete course outline. Do not add a schema or generate content.
2. Derive module and lesson numbers, the active lesson, and previous and next lessons from the ordered Sanity module and lesson arrays.
3. Use a module summary as the overview only when Sanity provides one. Omit the overview text when there is no source. Do not invent a lesson description.
4. Use the lesson duration and student count from the lesson, and the level, title, and cover image from its course. Omit unavailable optional values.
5. Show 0% progress and no completed lesson marks because learner progress is not stored. Do not copy the screenshot's 35% as if it were real.
6. Use the existing course bookmark control for the related course. Do not add lesson bookmark semantics or persistence.
7. Keep the existing provider embed and `start` query behavior. Do not build a custom video player or add autoplay.
8. Keep the existing top navigation, use the reference image for the lesson layout, and collapse the outline appropriately on narrow screens.

## Files expected to change

1. `my-app/app/lessons/[slug]/page.tsx`
2. `my-app/app/globals.css`
3. A small client component in `my-app/components/` only if tabs require client state.
4. This implementation prompt.

Do not edit `y/seed.ndjson`, `y/videos.json`, Sanity schemas, environment files, or unrelated routes.

## Requirements

1. Render the course header, course outline sidebar, breadcrumbs, lesson number, title, bookmark, sourced lesson metadata, embedded video, lesson content and notes tabs, key points, tip, resources, and previous and next lesson links as shown in the reference.
2. Use real Sanity values for every displayed content value. Missing optional data must be omitted or shown as a neutral empty state.
3. Keep the video in the page and preserve start time playback links.
4. Keep course navigation and bookmark actions working.
5. Keep the outline and page usable by keyboard and on small screens without horizontal overflow.
6. Keep missing lessons as 404 responses and show a useful retry state for Sanity failures.
7. Keep loading inside the existing Suspense boundary.
8. Do not introduce new dependencies or change seed content.

## Security

1. Keep Sanity access and its read token on the server.
2. Pass only the required content fields to any client component.
3. Reuse the existing server controlled Clerk bookmark flow. Do not expose private metadata or secrets.

## Acceptance criteria

1. The lesson route matches the supplied desktop design and adapts to a narrow screen.
2. Lesson title, course title, outline, current lesson, numbering, durations, level, student count, cover, key points, tip, resources, and notes come from Sanity or are derived from ordered Sanity references.
3. The known seeded lesson displays its YouTube embed inside the page. A `start` query value is preserved in the embed URL.
4. Tabs, module disclosure, breadcrumbs, previous and next links, and the existing course bookmark control work.
5. Progress remains honestly at 0%, with no fabricated completion marks.
6. Missing optional content does not produce invented text or broken layout.
7. A missing lesson returns 404. A Sanity failure displays a retry option.
8. No seed, schema, environment, or unrelated route files are changed.

## Checks

1. Run ESLint from `my-app`.
2. Run `npx tsc --noEmit` from `my-app`.
3. Run the production build from `my-app`.
4. Start the development server and inspect the seeded lesson in a browser at desktop and mobile widths.
5. Confirm the video embed, `start` parameter, lesson tabs, outline links, previous and next navigation, bookmark action, loading state, and missing lesson behavior.
6. Review the final diff and check that no secrets or environment files are staged.

## Manual test steps

1. Open `/lessons/nextjs-app-router-in-depth-file-system-routing` and compare the layout to `design/vertex-lesson.png`.
2. Confirm the lesson title and video belong to the seeded lesson, then use a `?start=90` query and confirm the player receives the start time.
3. Open and close course modules, then follow a neighboring lesson link and return through the breadcrumb.
4. Switch between lesson content and notes with the keyboard and pointer.
5. Use the bookmark control while signed out and confirm it opens sign in. If an authenticated test session is available, save and remove the course bookmark.
6. Check a narrow viewport and confirm the outline remains accessible without horizontal scrolling.
7. Open an unknown lesson slug and confirm the app returns its normal not found page.

## Git delivery

The last status check found 568 changed entries before adding this prompt. They include `skills-lock.json`, generated skill copies across many agent directories, the supplied design files, reports and prompts, and the Sanity seed files. After approval and successful checks, create a fresh feature branch from the latest `origin/main`, preserve these files, review the complete change set, and commit and push all of it as requested. Do not edit the seed files or commit environment secrets.
