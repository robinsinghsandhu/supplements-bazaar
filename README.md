# Supplements Bazaar
Live catalogue: https://supplements-bazaar.pages.dev/

## Owner operations
The private GitHub repository is the source of truth. The current site is static: public/index.html, public/catalogue.js, public/shop.js, public/shop.css and assets are served from public/. There is no separate store-admin panel yet.

Cloudflare Pages is connected to the repository. Production uses main, build command `exit 0` and output directory `public`. Changes to main deploy automatically. Use a branch and preview before merging; check deployment status and the live site after every release.

Back up the repository with GitHub Code > Download ZIP and keep dated copies in an owner-controlled secure location. Git history enables recovery of earlier versions, but is not a substitute for an independent backup. Verify a backup by opening it. For an incident, inspect Cloudflare Pages deployments and roll back to a known-good production deployment, then revert the bad change in GitHub so a later deploy does not restore it; retest the live site.

Never place passwords, API keys, dealer documents or customer data in public/. The entire folder is published. Protect owner accounts and review access. Verify product facts, image rights and the business contact address before relying on them.

## Status and roadmap
On 25 Dec 2026 the existing production homepage rendered, search for creatine returned one product, its detail modal and flavour selector opened, Hindi navigation switched, and a sample 3 kg vs 5 kg cost comparison calculated correctly. The footer says no orders or payments. This is a limited desktop smoke test, not a full security, accessibility, mobile or legal audit.

Next: verify FSSAI and other applicable requirements before any orders or payments; confirm owned Gmail, Instagram, WhatsApp, catalogue facts and asset rights. Then design a secure enquiry backend with abuse controls, access control, retention and backups; build a tested owner admin and inventory. Add indexable product pages, structured data, Search Console and privacy-conscious analytics. Evaluate free/open-source AI and workflow tools with owner approval for sensitive actions and outbound messages. None of these integrations are claimed working yet.
