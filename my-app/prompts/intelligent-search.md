# Intelligent search

## Goal

Replace the current lesson keyword filter with grounded search over Sanity lessons and existing video records. Use the Sanity Context MCP and OpenAI from a server route, then show ranked lesson and video result cards on `/search`.

## Guidance reviewed

The `develop` skill, Sanity Context agent guidance, Sanity Next.js guidance, the workspace instructions, the Vertex design direction, and the existing search page and data model.

## Decisions and assumptions

1. Use the existing GROQ Context endpoint and existing video records. Do not create or deploy an endpoint.
2. Read `SANITY_CONTEXT_MCP_URL`, `SANITY_ORGANIZATION_TOKEN`, and `OPENAI_API_KEY` only on the server. You will configure these locally after implementation. Never read or edit `.env.local`.
3. Use the Vercel AI SDK, its MCP client, the OpenAI provider, and Zod as specified by the workspace guidance.
4. The Context endpoint must expose the existing video records with chapter and transcript data. If a required configuration value is missing, return a clear service error. Do not quietly switch to lesson only search.
5. Search returns structured result cards, not an AI chat response. Keep all claims, matches, timestamps, and counts grounded in returned Sanity data.
6. Do not set up Conversation Insights or change the Context endpoint configuration in this task.

## Expected code areas

1. Add a server route at `app/api/search/route.ts`.
2. Replace the direct filtering in `app/search/page.tsx` with the search experience.
3. Add a client results component and scoped styles for query submission, loading, errors, empty results, result count, sorting, and the two result card types.
4. Add a server helper for Context connection, initial context caching, prompt rules, and result validation.
5. Remove the superseded direct lesson filtering query and helper if no other callers remain.
6. Add the required package dependencies and update the lockfile.
7. Add variable names, without values, to `.env.example`.

## Requirements

1. Search both lesson topics and video moments. For video moments, search chapters first and transcript chunks only when no relevant chapter matches.
2. Merge results and rank exact lesson title matches above broader matches.
3. Video cards show course, module, lesson, thumbnail, a grounded description, clip length, and the matched time. Their link opens the lesson at that time.
4. Lesson cards show course, module, lesson, key points, and a grounded description. Their link opens the lesson.
5. Show the total result count and a sort control that defaults to relevance.
6. Show useful loading, configuration or provider error, and no results states.
7. Keep the existing homepage search form working with `/search?q=...`.
8. Use the MCP tool list dynamically. Include the initial Context in the system instructions, and remove the `initial_context` tool only when its content was successfully included.
9. Keep the API response streamed and validate inputs and structured results with Zod.
10. Do not expose the MCP URL token, organization token, or OpenAI key to browser code.

## Security

Only the server route may connect to the MCP or OpenAI. Validate the query length and result structure. Return safe error messages to the browser and keep provider details in server logs. Never return full transcripts or internal video documents as results.

## Acceptance criteria

1. Submitting a plain language query calls the server search route and displays ranked lesson and video results.
2. Video links preserve the matched start time and open the lesson page.
3. Results contain only fields sourced from the MCP query results. No result or timestamp is invented.
4. The UI shows a result count, defaults to relevance, and supports the available sort choices.
5. Empty, loading, and service error states are usable and accessible.
6. Missing endpoint configuration produces a clear service error, with no silent local search fallback.
7. The browser never receives an organization token or OpenAI key.
8. The app builds and passes lint.

## Checks

Run the app lint and production build. Check the server route with missing configuration. After you add credentials locally, submit representative lesson and video queries and verify that result links open the expected lesson and timestamp.
