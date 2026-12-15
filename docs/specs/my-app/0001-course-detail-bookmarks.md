# Course Detail and Account Bookmarks

**Status:** In Progress
**Date:** 2026-12-15
**Mode:** Enhancement
**User decision:** The bookmark storage and behavior choices are approved. Full spec review is pending.

## Summary

Upgrade the existing course route to match the supplied course page design and use the published course and lesson content already in Sanity. Let signed-in learners save one bookmark per course in their Clerk account, without inventing learner progress.

## Context

The app already has a Sanity-backed course route and catalog. The current detail route is more minimal than the supplied design. Seeded Sanity courses contain the details, modules, lessons, and cover images needed for a richer page. The app has no learner progress store or bookmark feature.

The app uses Clerk for identity and Sanity for published course content. There is no separate application database, and no public production domain has been selected. Preserve existing uncommitted homepage work while implementing this feature.

## Requirements

### User stories

1. As a learner, I want a course page that shows real course details and lessons so I can decide what to learn and start the course.
2. As a signed-in learner, I want to save and remove a course bookmark from my account so I can return to it later.

### Acceptance criteria

1. **AC-1:** `/courses/[slug]` loads the matching published Sanity course and its linked modules and lessons. A missing course returns a 404.
2. **AC-2:** The page follows `my-app/design/vertex course design.png` and presents the course title, cover, popularity when set, level, student count when set, duration, learning outcomes, and module outline using Sanity data.
3. **AC-3:** The outline shows up to six modules initially. Each module can be expanded to reveal its actual lessons and lesson links. A control reveals the remaining modules when there are more than six.
4. **AC-4:** The page displays 0% progress because learner progress is not stored. “Start Learning” links to the first real lesson. If there are no lessons, explain that and disable the action.
5. **AC-5:** Signed-in learners see whether the current course is bookmarked. Saving and removing are persisted to the current Clerk account and remain correct after a reload.
6. **AC-6:** Signed-out learners can read the public course page. Selecting the bookmark control opens the sign-in modal. Bookmark API requests without a signed-in session return 401.
7. **AC-7:** Bookmark writes are idempotent. A repeated save does not create duplicates; a repeated removal succeeds.
8. **AC-8:** A failed bookmark write restores the previous button state and displays an actionable error. If the initial bookmark state cannot be loaded, keep the course content visible, explain the failure, and provide a reload action without claiming a saved state.
9. **AC-9:** A Sanity failure displays a clear error state with retry, rather than fabricated course data. A genuinely missing course remains a 404.
10. **AC-10:** Course metadata uses Sanity title, summary, and cover image when available. The page is indexable and includes Course structured data. Do not invent a description or image when the source field is absent.
11. **AC-11:** The layout remains usable at narrow mobile widths, with no horizontal overflow.

## Feature design

### Confirmed data model

The logical bookmark is uniquely identified by `(Clerk user ID, Sanity course ID)`. Its physical representation is a list of course IDs in that Clerk user's private metadata:

| Field | Type | Source | Rules |
|---|---|---|---|
| `clerkUserId` | string | Verified Clerk session | Derived on the server. Never accepted from the browser. |
| `courseId` | string | Published Sanity course `_id` | Required. Unique for each Clerk user. |

Store course IDs in `privateMetadata.vertexBookmarkedCourseIds: string[]`. An absent key means no bookmarks. Do not store a timestamp. The Clerk user owns the list, so the user ID is implicit in storage. Bookmark membership relates one Clerk user to many Sanity courses. Validate the existing metadata shape before mutation. If it is malformed, preserve it and surface an error rather than overwriting it. Preserve all unrelated private metadata fields when updating this key.

### Value sourcing

| Value or action | Source |
|---|---|
| Course name, summary, level, popularity, student count, duration, cover image, and learning outcomes | Published Sanity course returned by the existing course query |
| Module titles, module duration, lessons, and lesson links | Sanity module and lesson references returned by the existing course query |
| Progress percentage | Fixed at 0 until real learner progress storage exists |
| Start Learning destination | First linked lesson with a usable slug |
| Initial bookmark state | The signed-in Clerk user's private metadata, read on the server |
| Bookmark mutation identity | Clerk session on the server |
| Bookmark control state | Server-loaded bookmark state, the learner's current action, and the mutation response |
| Page title, description, and Open Graph image | Sanity course title, summary, and cover image when present |
| `PUT` course validation | Published Sanity course lookup by `_id` |
| `DELETE` target | Course ID in the route parameter; removal succeeds when already absent |
| Error and retry state | Sanity or Clerk operation result; reload retries an initial bookmark read |
| Module visibility | Sanity module list and the initial limit of six |

Do not change the seed files, create replacement course content, or write course data back to Sanity.

### Critical test scenarios

1. A published course renders Sanity content, and a nonexistent slug returns 404. (AC-1)
2. A signed-out visitor can read the course page; bookmarking opens sign-in; API writes return 401. (AC-6)
3. An authenticated learner saves a bookmark, reloads and sees it saved, removes it, reloads and sees it removed. (AC-5)
4. Repeated `PUT` and `DELETE` requests leave exactly the intended state. (AC-7)
5. A course ID that does not resolve to a published course cannot be saved. (AC-5)
6. A Clerk write failure rolls the button back and displays an error. A Clerk read failure does not hide course content or claim a saved state. (AC-8)
7. A Sanity outage gives a retryable error, while a successful empty result gives 404. (AC-1, AC-9)
8. The progress display stays at 0%; the first real lesson is linked, or the action is disabled when no lesson exists. (AC-4)
9. Test module counts below, equal to, and above six, and verify that the reveal control and lesson expansion work with keyboard navigation. (AC-3)
10. Verify the supplied desktop design and a narrow mobile viewport, including no horizontal overflow. (AC-2, AC-11)
11. Verify metadata and structured data use available Sanity values and omit unavailable optional values. (AC-10)

## Technical Context

### Current state

1. The route is `my-app/app/courses/[slug]/page.tsx`.
2. Course and lesson queries and types are in `my-app/lib/sanity/queries.ts` and `my-app/lib/sanity/types.ts`.
3. The course route is public. Sanity access is server-side.
4. Clerk is already configured. Read request-scoped auth inside a Suspense boundary because the app uses Next.js Cache Components.
5. No progress tracking, bookmark API, bookmark persistence, sitemap, or public site origin is configured.

### API

1. `PUT /api/bookmarks/[courseId]` requires an active Clerk session, verifies that the course is published in Sanity, then adds the bookmark if it is not already present.
2. `DELETE /api/bookmarks/[courseId]` requires an active Clerk session and removes the bookmark if present. It succeeds if it was already absent.
3. Derive the user ID only from awaited Clerk server auth. Never accept or trust a user ID supplied by the client.
4. Keep Clerk private metadata access server-only. Do not expose private metadata or provider error details to the browser.
5. Return 204 for successful writes, 401 for unauthorized requests, 404 when a save targets no published course, and 500 for provider failures. Do not return a success response when persistence failed.
6. Preserve unrelated private metadata fields when writing the bookmark list.
7. Do not add a GET route. The initial saved state is read server-side for the current user. If it cannot be loaded, the visible reload action retries the page read.

### Security and access

1. Course content remains public and read-only.
2. Bookmark reads and writes are scoped to the authenticated Clerk user. Never expose one user's bookmarks to another.
3. Only a published Sanity course can be added as a bookmark.
4. All Clerk secret and private metadata operations stay on the server. No new browser-visible secret or environment variable is introduced.
5. Log operational failures without logging tokens, private metadata, or unnecessary personal data.

### Data migration

No schema or database migration is needed. Clerk private metadata is the persistence store. Existing users begin with no bookmarks.

### Out of scope

1. Recording, estimating, or displaying learner progress other than the honest 0% state.
2. Bookmark folders, timestamps, sharing, or cross-user bookmark access.
3. Changes to Sanity schemas or seeded content.
4. A new database or a public bookmarks listing page.
5. Canonical URLs and a sitemap until the public site origin is known.

## Decision

Use the existing course page, Sanity read path, and Clerk private metadata to implement the course experience and account bookmarks. Treat each bookmark as a course ID record within the owning user's private metadata. The user has approved this persistence choice, including last-write-wins behavior for rare simultaneous updates.

## Options considered

| Option | Benefits | Tradeoffs |
|---|---|---|
| Clerk private metadata | Uses the existing identity provider and avoids new infrastructure. Data is naturally scoped to an account. | Metadata is not a transactional relational store. Concurrent updates can overwrite one another, and it is not suited to large or frequently queried bookmark collections. |
| Separate application database | Supports transactions, querying, and future learner data. | Requires selecting, provisioning, and securing a database, plus new deployment configuration. This is unnecessary for the current small catalog and approved scope. |
| Browser local storage | Smallest implementation and requires no server mutation. | Does not follow the account between devices and does not satisfy the requested account-saved behavior. |

## Rationale

Clerk private metadata satisfies the approved account-level behavior without adding infrastructure or mixing learner data into Sanity's read-only course content. The expected bookmark list is small for the current catalog. If concurrent updates, collection size, or querying needs grow, move bookmarks to a database with transactional uniqueness.

## UX and Error States

1. Use the existing site header and visual language. Match the supplied course design for the detail content.
2. The bookmark control has saved, unsaved, saving, and error states. Optimistic changes roll back on a failed write.
3. A signed-out bookmark attempt opens Clerk's sign-in modal.
4. Modules use accessible expand and collapse controls. Hide the “show all” control when there are six or fewer modules.
5. Missing optional course fields are omitted or given a neutral presentation. Do not invent ratings, progress, student counts, or course details.
6. When the current user's saved state cannot be read, preserve access to the course page and provide a visible retry path for bookmark state.
7. When Sanity cannot provide the requested course, show a retryable service error. Use 404 only when the query succeeds and finds no published course.

## SEO

Generate page title and description from the Sanity course. Include its cover image for Open Graph when available, and emit Course structured data using only sourced values. Keep the page indexable. Do not set a canonical URL or create a sitemap until the public origin is configured.

## Build plan

Use the default end-to-end tracer bullet approach.

1. Implement a server-only Clerk bookmark helper and the idempotent `PUT` and `DELETE` handlers. Verify session-derived identity, published course validation, metadata shape validation, and provider failure handling. (AC-5, AC-6, AC-7, AC-8)
2. Connect the course page to the server-loaded saved state and bookmark control. Implement the signed-out modal path, optimistic rollback, visible errors, and reload retry behavior. (AC-5, AC-6, AC-8)
3. Complete the responsive Sanity-backed page design, including outcomes, six-module reveal behavior, real lesson links, the honest 0% state, missing data behavior, and retryable Sanity errors. (AC-1, AC-2, AC-3, AC-4, AC-9, AC-11)
4. Add dynamic metadata and Course structured data. Validate metadata and responsive behavior without changing homepage design or seed files. (AC-10, AC-11)

## Consequences

### Positive

1. The detail page uses real seeded content and provides a useful route into the first lesson.
2. Bookmarks persist per account without adding another data service.
3. The UI does not misrepresent progress that the system does not track.

### Negative

1. Clerk private metadata has no transactional update guarantee. Rare concurrent changes may be last-write-wins, as approved.
2. Bookmark state is not designed for large collections or analytical queries.
3. Canonical URLs and sitemap generation remain pending until the public domain is available.

### Neutral

1. The course content model and Sanity seed remain unchanged.
2. Users who have not saved a course have no bookmark metadata to migrate.

## Follow-up

1. After implementation, add the Clerk Next.js and Sanity skill pointers to `my-app/AGENTS.md` if they remain absent, so later agents find the applicable conventions.
2. When the public domain is selected, configure the site origin and add canonical URLs and a sitemap.
3. Revisit database-backed bookmarks if scale or transactional requirements exceed Clerk metadata's fit.

## Implementation Skills

1. `clerk-nextjs-patterns` from `makumbipro906/vertex_Learning`, `.agents/skills/clerk-nextjs-patterns/`
2. `sanity-best-practices` from `makumbipro906/vertex_Learning`, `.agents/skills/sanity-best-practices/`

## References

1. `my-app/AGENTS.md`
2. `my-app/app/courses/[slug]/page.tsx`
3. `my-app/lib/sanity/queries.ts`
4. `my-app/lib/sanity/types.ts`
5. `my-app/design/vertex course design.png`
6. `.agents/skills/clerk-nextjs-patterns/SKILL.md`
7. `.agents/skills/sanity-best-practices/SKILL.md`
