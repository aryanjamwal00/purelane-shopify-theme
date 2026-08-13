# Metafield definitions used by these sections

Only one is needed, and it's optional — everything else in the five
sections runs on native product fields (title, price, compare_at_price,
featured_image, available, variants) plus theme-editor block settings,
by design, so the sections work on a brand-new store with zero setup.

## `reviews.rating` / `reviews.rating_count` (product metafields)

- Namespace: `reviews`
- Keys: `rating` (type: `rating`), `rating_count` (type: `number_integer`)
- Used by: `snippets/purelane-product-card.liquid`

This is the namespace Shopify's own review apps (Shopify Product Reviews,
Judge.me, Loox, etc.) write to automatically once installed, so it's not
something this theme needs to define from scratch in most stores — it
already exists the moment a review app is installed. The product card
checks for it and simply omits the star row if it's blank, so the grid
works identically before a review app is installed and after.

To test the empty/blank state without installing an app, leave a product
with no reviews metafield set — the card will render without the rating
line, which is the intended fallback, not a bug.

## No metaobjects required

The "Best combos" and "Bundles" sections deliberately avoid a custom
metaobject. A combo is just a real, purchasable product (see
`sections/purelane-combos.liquid`) referenced from a block, plus up to
three more products referenced purely for the visual "stack" thumbnails.
That means:

- The price / compare-at price / savings shown are **not** typed in by a
  merchant anywhere — they're read straight off the bundle product, so
  they can never drift out of sync with what actually gets charged at
  checkout.
- Merchants build and edit combos entirely inside the theme editor
  (pick a product, pick up to 3 components, done) — no admin →
  metaobjects detour, no definitions to ship with the theme.

The trade-off: someone still has to create the bundle **product** itself
(e.g. "Kitchen essentials combo", ₹499, compare-at ₹897) in Product
admin, the normal way, or via a bundles app if the store uses one for
inventory-linked bundles. That's a one-time per-combo setup cost, not a
per-page one.
