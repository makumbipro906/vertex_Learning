# Course description design

## Goal

Make the course description on the course detail page easier to notice and read, while keeping the existing Vertex look and using only the description stored in Sanity.

## Skills and guidance reviewed

The `develop` skill, its UI guide, the workspace instructions, the Vertex design direction, and the course detail specification.

## Code inspected

`my-app/app/courses/[slug]/page.tsx` renders the Sanity summary in the course hero.
`my-app/app/globals.css` defines the current course summary styles and responsive layout.
`my-app/design/vertex course design.png` is the course page visual reference.

## Recommended approach

Keep the description directly below the course title, as shown in the reference. Give it a small “Course overview” label, a comfortable reading width, clear spacing, and the existing muted serif body style. Do not add a new card, invented copy, or extra course data.

Only change the course detail markup and the directly related CSS. Preserve the existing Sanity value and hide the entire description block when no summary is available.

## Requirements

1. Make the course summary distinct from the title and course metadata.
2. Keep the content and wording sourced from Sanity.
3. Keep the description readable on desktop and narrow mobile screens.
4. Do not change other course page behavior or page sections.

## Security

This is a presentational change. It must not expose private data or change server data access.

## Acceptance criteria

1. A course with a summary displays the “Course overview” label and its actual summary below the title.
2. A course without a summary does not display an empty label or description area.
3. The layout remains within the existing course hero and has no horizontal overflow on narrow screens.
4. The course page builds and passes lint.

## Checks

Run the app build and lint from `my-app`.

## Manual test

Open a course with a summary at desktop and mobile widths. Confirm that the label and paragraph are clear and fit the hero layout. Open a course without a summary if one is available and confirm that no empty description block appears.
