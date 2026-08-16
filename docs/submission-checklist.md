# Submission checklist

## Store and theme

- [ ] Create a Shopify Partner development store using a clean Dawn theme.
- [ ] Push this repository and preview it on the development store.
- [ ] Set a storefront password and record the store URL and password for the handoff.
- [ ] Configure the five homepage sections in the theme editor.

## Product data

- [ ] Create the 12 products in `product-seed-plan.md`.
- [ ] Upload product imagery, except for the deliberately no-image product.
- [ ] Set the specified compare-at prices, tags and sold-out inventory state.
- [ ] Configure each hero, combo and bundle block with its intended product.
- [ ] Confirm the long-title, sold-out and no-image product cards render correctly.

## QA

- [ ] Compare the five scoped sections with the supplied prototype at 375px, 768px and 1440px.
- [ ] Test keyboard focus, add-to-cart, product links, carousel controls and reduced motion.
- [ ] Test adding, removing and reordering blocks in the theme editor.
- [ ] Confirm Theme Check passes in GitHub Actions.
- [ ] Add `SHOP_STORE_OS2`, `SHOP_PASSWORD_OS2` and `SHOP_ACCESS_TOKEN` GitHub Actions secrets, then confirm Lighthouse runs against the preview store.

## Hand-off

- [ ] Send `nj@troopod.io` the store URL/password and the GitHub repository URL.
- [ ] Include `docs/build-notes.md`, `docs/metafields.md` and `docs/ai-workflow-notes.md` in the hand-off.
- [ ] Use the subject: `AI Product Engineer Assignment - Your Name`.
