I prepared this implementation prompt for a review-only approval step.

# Goal

Replace the Next.js starter page with a responsive implementation of the supplied Vertex design-system reference:
`/home/professorthingsceo/vertex/my-app/design/vertex-designsystem.png`.

# Skills and guidance reviewed

- `my-app/AGENTS.md`
- Sanity skills: no Sanity integration is required for this visual implementation.
- Next.js 16 App Router conventions: use existing local project structure and Tailwind CSS patterns.

# Code inspected

- `app/page.tsx` is the Next.js starter screen.
- `app/globals.css` contains only the default Tailwind and light/dark variables.
- `app/layout.tsx` loads Geist and Geist Mono and renders the app shell.
- `package.json` has no icon or component library dependency beyond Next, React, and Tailwind.

# Decisions and assumptions

- The supplied image is the source of truth for layout, spacing, typography, color, and content.
- Implement a static design-system showcase; do not add Sanity, auth, routing, or search behavior beyond what is visible.
- Use local CSS and inline SVG/CSS icons because no icon library is currently installed.
- Preserve the existing Geist font setup, while reproducing the reference's Playfair Display/Inter typography with locally available web fonts or browser-safe fallbacks.
- Keep desktop proportions close to the reference (image width approximately 1920 px) and make the page responsive on narrower screens.
- Use semantic HTML and accessible labels for controls.

# Files expected to change

- `app/page.tsx`
- `app/globals.css`
- `app/layout.tsx` if metadata or font setup needs adjustment
- New reusable components may be added under `app/` or `components/` if that keeps the implementation clear.

# Requirements

1. Build the complete design-system canvas shown in the reference:
   - Header/brand and left introduction
   - Colors
   - Typography and type scale
   - Spacing system
   - Radius and shadows
   - Icons
   - Buttons
   - Inputs
   - Badges and tags
   - Status indicators
   - Progress bar
   - Cards
   - Navigation
   - Principles
2. Match the primary orange `#F97316` and the displayed neutral palette.
3. Reproduce the reference's soft rounded section cards, thin borders, white canvas, and compact typography.
4. Implement visible button states and input controls.
5. Keep card, navigation, pagination, and status examples visually accurate.
6. Use no external assets unless already present or available through the project.

# Security considerations

- No secrets, tokens, or server-side integrations are needed.
- Interactive examples must remain local and must not submit data or contact external services.

# Acceptance criteria

- The starter page is fully replaced.
- The desktop layout closely matches the reference at its native aspect ratio.
- Sections stack sensibly at tablet and mobile widths without horizontal overflow.
- The page builds and passes lint/type checks.
- No unrelated starter UI or links remain.

# Checks to run

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- `npm run dev` and visually verify the page

# Manual test

1. Open the app at the local Next.js URL.
2. Verify the design-system sections appear in the reference order.
3. Resize the viewport from desktop to mobile and confirm sections reflow without overlap or horizontal scrolling.
4. Hover/focus visible buttons and inputs and confirm states remain usable.
