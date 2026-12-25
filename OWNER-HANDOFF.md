# Supplements Bazaar: owner handoff

Status as of 25 December 2026. Live catalogue: https://supplements-bazaar.pages.dev/

The existing static catalogue is served from public/ by Cloudflare Pages, connected to the private GitHub repository. Production uses main, build command exit 0 and output directory public. The project and homepage were already green when inspected; the original deployment failure was not reproduced, so it is not claimed fixed.

Existing features include catalogue search, filters, product modals, flavour selection, saved items, a pack-cost comparison and partial Hindi navigation. Footer says orders and payments are disabled. Product facts, assets and business contacts remain unverified.

Added and deployed: homepage-only sitemap and robots.txt, homepage canonical and minimal WebSite JSON-LD, Cloudflare Web Analytics beacon with English/Hindi disclosure, and baseline response headers. These headers are not a complete security audit or backend protection.

Search Console ownership was verified for the approved business Google account. Keep the HTML proof deployed. The sitemap submission was accepted, but the report still said "Couldn't fetch", type Unknown and zero discovered pages at the last check. Recheck later; do not treat it as processed or indexed.

Tests: production homepage, creatine search, detail modal, flavour selector, Hindi navigation and sample pack comparison worked in a desktop smoke test. Limited mobile emulation rendered the homepage, search and modal. This is not a full device, accessibility, performance, security or legal audit.

The live sitemap and robots.txt opened; Google live inspection reported successful sitemap fetch and homepage availability, not guaranteed indexing. Live source and headers were checked. Analytics script returned 200 and RUM 204, but dashboard reporting was not verified.

Owner access: sign in to GitHub and open robinsinghsandhu/supplements-bazaar. There is no separate admin panel. Edit public/catalogue.js for product data, public/index.html for copy and layout, and public/shop.js and public/shop.css for behaviour and styling. Use branches and preview deployments before merging.

Backup and recovery: GitHub Code > Download ZIP provides a snapshot; keep dated copies in an independent secure owner location and verify them. For an incident, inspect Cloudflare Pages deployments, roll back to a known-good version if available, revert the bad Git change and retest. Never put secrets or customer data in public/.

Roadmap: first confirm owned Gmail, Instagram and WhatsApp, catalogue facts, image rights and authenticity process. Verify applicable FSSAI and other legal requirements before orders or payments. Do not invent prices, stock, reviews, certifications or legal status.

Next build a validated enquiry service with abuse controls, minimal collection, protected storage, retention and deletion policy, delivery monitoring and tested failure paths. Add an owner admin, inventory and billing with access controls, audit logs and export/restore tests. Keep checkout and payments disabled until compliance is verified.

Create indexable product pages from verified records, with accurate titles, descriptions and supported structured data; expand the sitemap and test both languages, accessibility and mobile performance. Use only a verified local business profile/address. Recheck Search Console and analytics reporting.

AI should use approved catalogue facts, cite sources, abstain on gaps and avoid medical advice. Start with an internal draft-only pilot, measure accuracy and escalation, and exclude customer data until privacy and access controls are designed. No functional AI support or automation was deployed.

Automation candidates: Activepieces documents Docker Compose with PostgreSQL and Redis (https://www.activepieces.com/docs/install/options/docker-compose); OpenClaw documents a gateway and chat channels (https://docs.openclaw.ai/); Hermes Agent describes an installable agent (https://hermes-agent.nousresearch.com/docs). None was installed or production-tested.

Before selecting tools, compare licences, hosting and inference costs, isolation, credential handling, updates and backups. Prefer narrow draft-only workflows with owner approval for sensitive actions and external communications. Free software does not guarantee free hosting.

Organic Instagram: after confirming account and rights, use original English/Hindi educational posts about label reading, pack comparisons and authenticity, plus owner-reviewed product updates. Avoid unsupported health claims, maintain a sustainable cadence and measure profile visits and enquiries. No posts or messages were sent.

Zero-budget guardrail: verify current free-tier limits before adding services; do not activate billing or purchase infrastructure. Revisit international expansion after catalogue, operations, localization and each market's regulatory requirements are verified.


Analytics recheck (25 Dec 2026, 18:04 UTC): Cloudflare Web Analytics showed 16 visits and 18 page views over the last 24 hours with bot exclusion. Counts may include our tests and do not establish organic traffic.

Update, 25 December: The live site now includes a bilingual two-product reference comparison of category, pack sizes and flavours from the existing catalogue. It labels these facts unverified and does not compare ingredients, nutrition, prices or availability. Desktop selector and Hindi toggle, stacked mobile layout, and existing search/modal interactions passed limited preview smoke tests; a live selector also updated after deployment. This is not a full QA or verification of the catalogue.
