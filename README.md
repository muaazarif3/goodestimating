# Good Estimating LLC

Fresh Next.js App Router + TypeScript website. Five complete routes, server-rendered copy and navigation, a small CSS design system and small client components for quote preparation and mobile menu behavior. No deployment or DNS changes have been made.

## Run locally

Use Node.js 20.9 or newer (developed with Node 24) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` followed by `npm start`. Use `npm run typecheck` and `npm run lint` for static checks.

## Editing

- `src/content/homepage.ts`: homepage services, trades, process and FAQs. `src/app/homepage.css` contains the homepage-specific layout.
- `src/content/navigation.ts`: shared desktop, mobile and footer navigation, including homepage section links.
- `src/content/business.ts`: confirmed business facts, software, sample email and live route inventory.
- `src/content/services.ts`: typed, trade-specific service content. `src/components/service-page.tsx` is the reusable layout; add separate route files and original content for future Electrical, Plumbing and MEP pages.
- `src/components/shared.tsx`: shared navigation, footer, FAQ, CTA and decorative drawing. Drawing is purely decorative and is not an estimate or client sample.
- `src/lib/seo.tsx`: metadata, canonical URLs, environment indexing and structured data.
- `src/app/globals.css`: responsive design tokens and styles; system fonts, no external font downloads.
- `public/brand/README.md`: exact asset path and instructions for the missing owner-supplied logo. Temporary text wordmark only.

## Quote preparation

The homepage has an enquiry preparation panel in the hero and one shared form at `#quote`. Name, email, location and at least one trade are required; notes and document link are optional.

No email provider or credentials existed in the repository. The form validates enquiry details, creates an encoded mailto draft and displays a copyable summary. **It does not send email.** The visitor must open and send the draft in an email application, or copy the summary and email `info@goodestimatings.com`. Long mailto links may exceed an email application's limits; the copyable summary remains available. Browser clipboard failures have a manual selection fallback. The quote page also supplies a direct email option without JavaScript.

Information is held only in component memory, with no local storage, uploads, submission API, analytics or submission logging. A page refresh clears the form state. No retention policy is asserted for email received by the business.

To add server-side delivery: select an owner-approved provider and verified sender, add credentials to server-only environment variables, add a server action or route handler with independent validation and field-length limits, validate document links, add request-size limits, honeypot and rate limiting, and send to the fixed business recipient using the validated enquiry email only as reply-to. Never log submissions or document links. Handle provider errors accessibly, preserve user input, and report acceptance only after a confirmed provider response (acceptance is not a delivery guarantee). Test rejection, timeout, spam prevention and retry behavior. Replace the form's explicit draft wording only after the integration is working.

## Indexing and launch

Copy `.env.example` to `.env.local` if needed. `SITE_INDEXABLE` defaults to false: pages emit noindex/nofollow and robots.txt disallows crawling. Set `SITE_INDEXABLE=true` **only on the actual production deployment**, then rebuild. Keep it false on all previews/staging, even when `NODE_ENV=production`. Production allows crawling and advertises the sitemap. Noindex is not access control; protect confidential previews with hosting authentication if needed.

All canonicals point to `https://goodestimatings.com` with trailing slashes. The sitemap lists only the five implemented canonical routes. Set optional `GOOGLE_SITE_VERIFICATION` to the actual supplied verification token and rebuild. Open Graph text metadata is present; no fabricated image or verification identifier is used. There are no analytics trackers.

**Before replacing the live site, review the current production URL inventory and create any needed explicit 301 redirects.** Audit existing backlinks, indexed URLs and canonical/trailing-slash behavior. Do not redirect all missing paths to the homepage; the custom not-found page returns an actual 404. Confirm production indexing, provider behavior if added, business copy and the supplied logo before launch.

## Next batch

Add original Electrical, Plumbing and combined MEP service pages using the shared template; update live links and sitemap together. Integrate the real logo and approved estimate samples when supplied, with sample components only once usable material exists. Configure server-side email if desired. Complete the production URL/redirect review before a separately authorized launch.
