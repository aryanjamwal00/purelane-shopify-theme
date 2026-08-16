# Purelane — Shopify homepage assignment

Built as a complete stock-Dawn theme repository, ready to push to a development store.
Read `docs/build-notes.md` first — it's the "what I'd flag / what I
changed and why" deliverable the assignment asks for. `docs/ai-workflow-notes.md`
covers the AI workflow deliverable.

## Files

- `sections/purelane-hero.liquid` — 01 Hero
- `sections/purelane-shop.liquid` — 02 Shop / product grid
- `sections/purelane-combos.liquid` — 03 Best-selling combos
- `sections/purelane-bundles.liquid` — 04 Bundles
- `sections/purelane-reviews.liquid` — 05 Reviews rail
- `snippets/purelane-product-card.liquid`, `snippets/purelane-icon.liquid`
- `assets/purelane-base.css`, `assets/purelane.js`
- `locales/en.default.json` — stub, see build notes
- `docs/` — build notes, AI workflow notes, metafield notes, product seed plan

## Install into a dev store

1. Create a Partner account + development store (free) if you don't
   have one yet, running a clean Dawn install.
2. Authenticate with Shopify CLI, then push this repository to the store:
   `shopify theme push --store your-store.myshopify.com`.
3. Seed products per `docs/product-seed-plan.md` (8+ products, one sold
   out, one with no image, one long title, plus 4 "combo" products for
   the Best combos section).
4. Open **Online Store → Themes → Customize → Home page** and configure
   the hero stages, combo blocks and bundle tiers using the seeded products.
   The five Purelane sections are already included in `templates/index.json`.
5. Follow `docs/submission-checklist.md` before sharing the store URL.

## Still yours to do

The theme repository and its intentional commit history are already
published. The remaining work is store/account setup: a development
store, its product data and imagery, password, and the final submission
email.
