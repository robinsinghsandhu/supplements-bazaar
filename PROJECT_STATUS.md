# Project status

## Authenticated restore preview smoke test - 2026-12-25 UTC

Owner signed in to Access for e0776ff8.supplements-bazaar.pages.dev. The homepage rendered; the catalogue showed 11 products; searching Multivitamin returned one result and its 60-tablet product modal opened. This supersedes the login-pending note below. This was a limited same-host preview smoke test, not a full restore: independent ZIP deployment, Git history and service settings remain untested. Do not merge restore-test-gate0. This test does not validate product claims.

## Isolated backup preview test - 2026-12-25 UTC

Branch restore-test-gate0 was created from backup-main-2026-12-25-gate0 at 2c05c5c, then a documentation-only marker was committed at 0991214. Cloudflare reported successful preview builds. Opening the marker preview reached Access login; authenticated runtime and content remain untested. Owner login is needed to continue. Do not merge the test branch. This is a same-host branch-based build test, not a full restore from the independent ZIP or recovery of Git history and service settings.

## Gate 0 follow-up - 2026-12-25 UTC
This follow-up supersedes the earlier exposure and backup observations below. Stop before Gate 1; PRs #7 and #8 remain unmerged. No storefront replacement, orders, payments, AI, admin or database was enabled.
Preview security: Cloudflare Pages Restrict previews was enabled. InPrivate requests to 30dd4901 and 3c8409c9 reached Access login after propagation; the production pages.dev storefront still rendered publicly. This is a limited unauthenticated test, not a full policy audit or a successful owner login test. Live claims and image rights still need verification.

Sitemap: the public XML returned HTTP 200 and application/xml in a fresh browser network test. Earlier Search Console live inspection fetched it, but the sitemap report still showed Couldn't fetch, unknown type and zero pages. Resubmission was accepted on Dec 26 in the console; that does not prove processing or indexing. Recheck after Google retries.

Recovery: the Gate 0 ZIP was extracted separately and public/index.html opened locally; catalogue navigation, creatine search and a product modal worked in a limited smoke test. This was not a full deployment restore. A later main ZIP containing the directive and status was downloaded to Downloads. ZIPs omit Git history, other branches, Cloudflare configuration and external services. Retain independent copies and test a reviewed branch and preview restore before production rollback.

Free-tier candidate, not deployed: static Pages from the private repository; future server-side Pages Functions or Workers for validated, rate-limited enquiries; D1 only if needed for structured data, with restricted access, exports, quota monitoring and tested recovery. Cloudflare documents 100,000 Workers Free requests/day shared with Pages Functions, and D1 Free 5 million rows read/day, 100,000 rows written/day, 5 GB total and 10 databases. D1 returns errors at daily limits and rejects writes at storage limits. Revalidate account plan and current terms before implementation; do not upgrade or enable billing.

Sources: https://developers.cloudflare.com/workers/platform/pricing/ ; https://developers.cloudflare.com/d1/platform/pricing/ ; https://developers.cloudflare.com/pages/configuration/preview-deployments/ ; https://ai.google.dev/gemini-api/terms

Gemini unpaid terms allow submitted content and responses to improve products and human review; do not submit confidential, sensitive or personal information. Privacy, consent, age eligibility, retention, quota and a genuinely free compliant AI path remain unresolved before Gate 2. Instagram, WhatsApp, product facts and image rights remain pending verification. Compliance for orders and payments remains unresolved.

## Earlier audit snapshot (superseded where noted above)


Updated 2026-12-25 UTC. Gate 0 only; stop for founder approval before Gate 1. This is a limited audit, not a full security or accessibility review.

Architecture: private GitHub robinsinghsandhu/supplements-bazaar; static HTML, JS, CSS and assets in public/. Cloudflare Pages uses build command exit 0, output public, main with automatic deployment. Production 2c05c5c was green and https://supplements-bazaar.pages.dev/ rendered. The original failure was not reproduced.

SEO: robots.txt, homepage-only sitemap, canonical, minimal WebSite schema and Google verification file are deployed. Cloudflare Web Analytics reported activity, which may include tests. Secure enquiries, admin, database, AI and automation are not verified as working.

Sitemap: Search Console still reports Could not fetch, type Unknown, 0 pages, last read 2026-12-25. The exact live sitemap parsed in a browser and earlier live inspection fetched successfully. Cause unresolved; processing and indexing are not confirmed.

Exposure: InPrivate access to 30dd4901.supplements-bazaar.pages.dev showed the old catalogue without login. No preview restriction or removal was made. Live product claims and images remain visible without verified facts or rights; Instagram and WhatsApp remain pending. Main was shown unprotected.

Pending PRs: #7 dialog-focus, commit 45898be, passed checks and limited keyboard preview testing; not merged. #8 holding-release, commit aea79e3, passed limited desktop/mobile preview tests; not merged. Do not merge #8 or replace the storefront without founder approval. Shared Pages output is restored to public.

Backup: branch backup-main-2026-12-25-gate0 points to main 2c05c5c. Downloads/supplements-bazaar-backup-main-2026-12-25-gate0.zip was spot-checked in Explorer, not fully extracted or restored. It excludes Git history, other branches, Cloudflare settings and external services; the branch is not an independent provider backup.

Recovery: preserve current state, compare checkpoint or extract ZIP separately, validate files, then restore through a reviewed branch and preview. Do not overwrite production blindly. Test restore and separately back up service settings.

Next: obtain confirmed business contacts, verified product facts and image rights; resolve visible unverified content with the founder. Investigate sitemap and preview access, review PRs, protect main and establish a tested independent backup. Preserve ownership, privacy, zero budget and server-side secrets. No payments or binding orders until legal/FSSAI clearance and founder approval. Update this file with evidence and blockers.
