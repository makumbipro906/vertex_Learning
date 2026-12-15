# Restore the Vertex homepage design

## Goal

Restore the homepage composition and visual styling to match `design/vertex-home.png`, while keeping the live Sanity course data and Clerk authentication already wired into the page.

## Guidance reviewed

1. `my-app/AGENTS.md`, especially the requirement to follow the supplied screenshot exactly and preserve the separate web and Studio workspaces.
2. The `/develop` UI guide, image source guide, implementation phases, and accessibility checklist.
3. Installed Next.js 16 App Router guidance for the existing route structure.

## Code and assets inspected

1. `my-app/design/vertex-home.png`, a 1024 by 1536 homepage reference.
2. `my-app/app/page.tsx` and `my-app/app/globals.css`.
3. `my-app/lib/sanity/data.ts`, Sanity types, and the existing course route.
4. The current feature branch and homepage worktree state.

## Decisions and assumptions

1. The supplied image is the source of truth for the homepage layout, spacing, colors, typography, and course card composition.
2. Preserve Sanity backed course data, Clerk sign in behavior, and the current search form. Change only what is required to restore the reference.
3. Show the three course cards visible in the reference on the homepage. Keep the remaining published courses accessible through the existing View all courses action.
4. Use the existing CSS and local assets. Do not fetch new imagery or modify seed content.
5. Keep the page responsive while retaining the reference layout at its desktop size.

## Files expected to change

1. `my-app/app/page.tsx`
2. `my-app/app/globals.css`
3. `my-app/app/courses/page.tsx` only if needed to keep View all courses functional.
4. `my-app/design.md` to record the screenshot derived direction and point to CSS tokens.

## Requirements

1. Restore the centered page canvas, patterned outer margins, header, hero, search field, three card row, and bottom announcement treatment shown in the image.
2. Keep course cards populated from Sanity, with an honest loading, error, and empty state that does not break the composition.
3. Keep the search and account controls functional and accessible.
4. Keep every course reachable from View all courses.
5. Do not change course data, Studio schemas, authentication behavior, or local environment files.

## Security

1. Do not read, print, stage, or commit local environment values.
2. Keep Sanity access server side.
3. Do not add tokens or private configuration to source files.

## Acceptance criteria

1. At the reference viewport, the homepage matches the supplied screenshot composition and style.
2. The page remains usable on mobile without horizontal overflow.
3. Sanity backed courses and search remain functional.
4. View all courses reaches the complete catalog.
5. TypeScript, lint, and production build pass.

## Checks

1. Run web TypeScript, lint, and production build checks.
2. Render the homepage at desktop and mobile sizes and inspect the result.
3. Verify that View all courses and an individual course link navigate successfully.

## Manual test

1. Open the web app homepage and compare it with `my-app/design/vertex-home.png`.
2. Check the homepage at a narrow viewport for overflow and accessible control sizes.
3. Open an individual course and View all courses.
4. Submit a search query and verify it reaches the search results page.
