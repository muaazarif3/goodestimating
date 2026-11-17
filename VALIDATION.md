# Phase 1 validation — November 17, 2026

Environment: Windows, Node 24.18.0, npm 11.16.0, Next.js 16.4.6, React 19.3.1. Exact dependency resolutions are in package-lock.json.

## Passed

- `npm run build`: production build, all five pages prerendered plus custom not-found, robots and sitemap routes.
- `npm run typecheck`: no TypeScript errors.
- `npm run lint`: no errors or warnings.
- HTTP checks: all five implemented pages return 200, unique titles/descriptions, one H1, absolute self-canonical URLs, en-US language, Organization JSON-LD, and BreadcrumbList on inner pages.
- All internal page links resolve successfully. Sitemap contains exactly the five implemented canonical URLs. Unknown route returns actual HTTP 404 and the custom not-found content.
- Preview mode emits noindex/nofollow and robots disallow. Separate production-mode build verified index/follow, robots allow and the production sitemap URL. Rebuilt with preview-safe defaults for handoff.
- Browser layout checks at 375, 768 and 1440 CSS pixels across all five routes: no horizontal document overflow. Desktop and mobile views inspected; no captured browser console warnings or errors.
- Mobile menu opens, navigates and closes after selection; fixed its initial tendency to remain open across client navigation. Native details disclosure works without JavaScript; Escape closes the hydrated menu and returns focus to the toggle.
- Quote flow: empty required fields prevented submission and focused the first invalid input; missing trades produced an accessible error; javascript: document URL was rejected; valid enquiry produced an encoded mailto with the correct recipient and preserved ampersands in the document URL and notes. Copy Enquiry reported successful copying. The summary is also selectable if clipboard access is unavailable.
- The Prepare Email button is disabled in initial HTML and enabled after hydration, preventing native GET submission before JavaScript is ready. Direct email contact and no-script guidance remain available.

## Limits and missing inputs

- No actual email was sent. This is a draft/copy flow, with no configured server delivery provider. Opening mailto links depends on the visitor's email application; long drafts can require the provided copy fallback.
- Owner-supplied logo and real estimate samples were not available. No replacement logo, fabricated samples, reviews or metrics were introduced. See public/brand/README.md.
- No Lighthouse score or exhaustive assistive-technology certification is claimed. Browser checks were performed in the available in-app browser, not a full cross-browser/device lab.
- Google Search Console token remains optional and unset. No analytics installed.
- Production URL inventory and needed 301 redirects must be reviewed before replacing the live website. No production deployment, DNS changes or remote Git push performed.

Local production preview: http://127.0.0.1:3000/ while the preview process remains running. Restart using `npm start`; use `npm run dev` for live editing. Screenshot: `qa-output/homepage.jpg` (local, ignored by Git).
