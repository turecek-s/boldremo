# Architecture rules
- Keep homepage Google review fetching in a dedicated client hook; the review service must answer an unavailable lookup as a normal response with available:false rather than an error status, so an optional failure is never recorded as a page crash and never shows invented ratings.
- Keep the compact founder introduction separate from the hero and before homepage pricing so it remains independently reusable.
- Keep the homepage comparison in a reusable compact image slider with a shared position in its enlarged dialog so visitors can inspect both states without obscuring hero copy.
- Verify homepage comparison image delivery on the published domain after publication; preview-only checks cannot establish production availability.
- Bundle homepage comparison photos as static WebP imports because the asset proxy has failed image loading in browser checks.- Set per-route title, description, canonical and OG tags in each route's head() via seoHead() reading ROUTE_SEO, so crawlers get them in server-rendered HTML; never reintroduce react-helmet or hidden fallback copy.
- Keep public URLs in trailing-slash form (router trailingSlash "always"; router-compat useLocation strips it for comparisons) because canonicals, the sitemap and indexed pages use it.
- Apply permanent page redirects in the server entry: retired shower URLs go directly to Services, and only same-origin GET/HEAD slash-normalization redirects become 301, leaving other responses untouched.

- Keep contact form sorting in send-contact-email as four files: contact-schema.ts (honeypot and validation, no server start), lead-sorter.ts (rules, AI step, fallback; no remote imports), lead-sorter-ai.ts (the only Gateway call) and process-submission.ts (save, CRM, emails through injected deps), so every path is testable with mocks; the sorter must return lead on any AI doubt or failure.
- Run edge function tests with `DENO_NO_PACKAGE_JSON=1 deno test --no-lock supabase/functions/send-contact-email/` because Deno otherwise resolves npm imports through the web app's package.json; `scripts/test-spam-cleanup.sh` checks the spam cleanup and only runs against a local draft backend.
- Fit form submissions (source "bathroom-fit") bypass the sorter inside process-submission.ts and are always saved as a lead, because the form itself already qualifies the visitor.
