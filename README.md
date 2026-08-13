# Purelane — 5 production sections

Built against a stock Dawn install (drop these folders in and merge).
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
2. Copy `sections/`, `snippets/`, `assets/*`, and merge `locales/en.default.json`
   into the theme (Shopify CLI: `shopify theme dev` / `shopify theme push`,
   or drag the files in via the theme file editor).
3. Seed products per `docs/product-seed-plan.md` (8+ products, one sold
   out, one with no image, one long title, plus 4 "combo" products for
   the Best combos section).
4. Add each section to the homepage template via the theme editor and
   configure blocks (hero stages, combos, tiers, reviews) by picking
   the seeded products.

## Still yours to do

Everything above is the code. The Partner account, the dev store
itself, seeding real products/images, `git init` + commit history, and
sending the submission email to nj@troopod.io are store/account/admin
steps I can't do from here — happy to help with any of the content
inside them (e.g. drafting the submission email, or the product CSV)
if useful.
