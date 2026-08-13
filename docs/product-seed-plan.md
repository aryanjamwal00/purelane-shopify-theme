# Dev-store product seed plan

The assignment asks for 8+ products including one sold out, one with no
image, and one with a very long title. Suggested set (mirrors the
product line implied by the prototype file):

| # | Title | Price | Compare-at | Notes |
|---|---|---|---|---|
| 1 | Foaming Kitchen Cleaner | ₹200 | ₹299 | tag: `best-seller` |
| 2 | Dishwash Gel, Organic | ₹200 | ₹299 | |
| 3 | Tap Cleaner & Limescale Remover | ₹200 | ₹299 | tag: `best-seller` |
| 4 | Non-Toxic Laundry Detergent | ₹220 | ₹320 | |
| 5 | Natural Herbal Floor Cleaner | ₹200 | ₹299 | |
| 6 | Gentle Hydrating Liquid Handwash | ₹180 | ₹260 | |
| 7 | Washing Machine Cleaner & Descaler | ₹200 | ₹299 | tag: `new`; **mark as sold out** (zero inventory, "Continue selling when out of stock" off) |
| 8 | Copper, Bronze & Brass Cleaner | ₹200 | ₹299 | **remove the featured image** — leaves the shop-grid card in its "Image coming soon" state |
| 9 | Complete Bathroom Deep-Clean Refill Pack for Hard Water Stains, Soap Scum and Everyday Limescale Build-Up | ₹499 | ₹897 | the long-title case — set as the "Bathroom deep clean" **combo product** |
| 10 | Kitchen Essentials Combo | ₹499 | ₹897 | combo product for the "Kitchen essentials" block |
| 11 | Laundry Care Bundle | ₹499 | ₹947 | combo product |
| 12 | Complete Home Bundle | ₹799 | ₹1,495 | combo product, feature this one |

Products 9–12 exist so the **Best combos** section has real bundle
products to reference (see `docs/metafields.md` for why combos are
modelled as products, not a metaobject) — they don't need to double as
shop-grid inventory, though nothing stops a merchant from also showing
them there.

Not included here because it's store setup, not theme work: actually
creating these in the Partner dev store, uploading imagery, and setting
inventory/tags — that's a five-minute admin task once the theme is
installed, faster than scripting it.
