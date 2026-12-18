# PostHog Self-driving setup report

## Summary

PostHog Self-driving is configured for project 817647. Error Tracking and Support were turned on, six signal sources were enabled, a four-scout built-in troop plus three custom scouts was set up, and two Replay Vision scanners were created. No repo files were changed; all changes were made in PostHog. Findings should start appearing in the inbox within about 30 minutes: https://us.posthog.com/project/817647/inbox

The project has no events, recordings, or errors yet. Most scouts and both scanners will close out cheaply until data arrives.

## AI data processing

Approved (enforced by the wizard before this run).

## GitHub

Connected before the run started by the wizard. You picked no GitHub Issues source, so no GitHub issue responder was enabled.

## Products enabled

| Product | Result |
|---|---|
| Session Replay | already enabled |
| Error Tracking | enabled |
| Support (Conversations) | enabled, but it produces tickets only after a channel is connected (see follow-ups) |

Web app check: `instrumentation-client.ts` sets `capture_exceptions: true` and does not disable session recording, so the server settings take effect. I left the init alone.

## Signal sources

| Source | Action |
|---|---|
| `health_checks` / `health_issue` | enabled |
| `error_tracking` / `issue_created` | enabled |
| `error_tracking` / `issue_reopened` | enabled |
| `error_tracking` / `issue_spiking` | enabled |
| `conversations` / `ticket` | enabled (idle until a channel is connected) |
| `logs` / `alert_state_change` | enabled. The repo ships OTLP logs to PostHog from the bookmark route. |
| `signals_scout` / `cross_source_issue` | on by default, no row needed |
| `endpoints` | skipped. The endpoint probe lacked the `endpoint:read` scope, so usage is unknown. |
| `session_replay`, `replay_vision` | covered by the Replay Vision scanners below. No source row needed. |

## Connected tools

You picked none. No issue-tracker, support-desk, or other external sources were connected or enabled.

## Scout troop

Run budget: 100 runs a day (read from `scout-metadata-get`), 0 used today. Enabled-scout cap: 250, so slots were not a constraint.

| Scout | State | Reason |
|---|---|---|
| `general` | enabled | Cross-product sweeps and surfaces no specialist covers. |
| `product-analytics` | enabled | The app captures custom events. |
| `web-analytics` | enabled | Browser pageviews and landing pages. |
| `logs` | enabled | The app ships logs to PostHog. |
| `inbox-validation`, `dreaming` | enabled (operational) | These run the self-driving system itself and sit outside the ten-scout ceiling. |
| `error-tracking` | disabled | Covered by the native error tracking sources. |
| `session-replay` | disabled | Covered by the Replay Vision scanners. |
| The other 24 built-in scouts | disabled | No evidence of use. Enable them from the inbox if you adopt the product (feature flags, experiments, surveys, revenue analytics, AI observability, and so on). |

The troop has 7 enabled scouts, 4 built-in and 3 custom, under the ceiling of ten.

## Custom scouts

You approved all three proposals. Each runs daily, emits to the inbox, and closes out early when its events are quiet. To make a noisy scout a dry run, set `emit: false` on its config in PostHog.

| Scout | Watches | Discriminator | Why no built-in scout covers it |
|---|---|---|---|
| `signals-scout-vertex-auth-funnel` | Clerk `/sign-up` and `/sign-in` pageviews compared with `$identify` | Completion ratio against the 14-day baseline while entrants hold steady | Web analytics watches traffic and landing pages, not whether auth completes. |
| `signals-scout-vertex-learning-journey` | `/courses`, `/courses/<slug>`, `/lessons/<slug>`, `course_modules_expanded` | Step-conversion drop with entrants steady | Product analytics only reads saved funnels, and none exist yet. |
| `signals-scout-vertex-bookmarks` | `course_bookmark_toggled`, `course_bookmark_failed`, `course_bookmark_updated` | Failure share and client-versus-server mismatch | It partly overlaps error tracking and the logs scout, which catch crashes but not a quiet rise in rejected requests. |

Considered and not proposed: search relevance. The search route and its events are not built yet (see `AGENTS.md`), so a scout there would have nothing to watch.

## Replay Vision scanners

A scanner is an LLM that watches individual session recordings on a schedule and pushes what it finds to the inbox. These two are the only part of this setup that spends Replay Vision quota. Their findings arrive at half weight, so each needs corroboration before it is promoted into a report.

| Scanner | Status | Watches | Query scope | Sampling | Estimated spend |
|---|---|---|---|---|---|
| Vertex course and lesson breakage | created | Visible breakage such as an empty catalog, not-found or error pages, lesson videos that fail, bookmark errors, and search that never loads | Visited `/courses`, `/courses/<slug>`, `/lessons/<slug>`, or `/search` | 0.5 | 0 credits (no recordings yet) |
| Vertex learner frustration | created | Learners stuck on bookmarks, module expansion, video play, search, or auth | Sessions with a `$rageclick` event | 1.0 | 0 credits (no recordings yet) |

- **Pages:** the breakage monitor's pages come from the repo's routes, because the project has no recordings to ground them in. Check them against real URLs once traffic arrives.
- **Tier:** no recordings exist, so the volume is unknown. I created both scanners as free-credits-only, and each pauses when the organization's free credits run out.
- **Paid credits:** to keep a scanner running on paid credits, turn off "Free credits only" on its scanner page.
- **Re-run:** run this setup again after recordings arrive to size the scanners to real traffic.
- **Rate findings:** rating findings thumbs up or down on a scanner's page teaches it.

Scanner pages:
- https://us.posthog.com/project/817647/replay-vision/01a27abe-3a1e-7295-a2ac-85f29caf484c
- https://us.posthog.com/project/817647/replay-vision/01a27abe-54ff-72c3-bcbc-231a8ff9fb71

## Follow-ups

- [ ] Connect a Support channel (email, inbox, or Slack) in PostHog. Support tickets reach the inbox only after that.
- [ ] The project profile was not built yet at run time (404), so the troop was picked from repo evidence. Re-run setup after traffic arrives to re-rank scouts on real usage.
- [ ] Optional: enable other scouts from the inbox if you adopt feature flags, experiments, surveys, or revenue.
- [ ] Optional: re-authorize the PostHog connection with the `endpoint:read` scope so setup can check for Endpoints.
- [ ] Optional: connect an issue tracker or support desk later via https://us.posthog.com/project/817647/pipeline/new/source
- [ ] I could not read the token in `.env.local`, so I did not check that it matches project 817647. Confirm `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` there is the project's token.

## What happens next

The scout coordinator picks up the new configs within about 30 minutes. Each run draws on the project's daily budget of 100 runs. Findings cluster into reports in the inbox, and actionable ones can start coding tasks. This work is billed to your PostHog organization and capped by its Self-driving billing limit. See https://us.posthog.com/organization/billing for your organization's terms.
