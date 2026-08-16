# Build notes

## What I'd flag about the original file

- **Every product "photo" is an inline base64 SVG baked into `:root`.**
  Fine for a prototype, unusable in production — no merchant can change a
  product image by editing a CSS custom property. Replaced with real
  `product.featured_image` data through `image_url` + `image_tag`
  (responsive `srcset`, explicit `sizes`, lazy-loaded except the hero's
  first paint image).
- **The full-page "scenes" system** (`.scenes`, 4 huge inline-SVG water
  layers, scroll-driven crossfade keyed to `data-scene` attributes on
  *other* sections) is beautiful but structurally incompatible with a
  section-based theme: it assumes a fixed set of sections in a fixed
  order, each declaring which "scene" it belongs to. The moment a
  merchant removes, reorders, or duplicates a section in the theme
  editor, the scene index math breaks. I dropped the cross-section
  choreography and gave each of the five sections its own self-contained
  background treatment instead. This is the one place I changed the
  *visual system*, not just the code under it, and I think it's the
  right call for "survives the theme editor" — happy to talk through
  reproducing the full cinematic as a page-level, opt-in section if
  that's wanted.
- **The inline SVG turbulence paths are heavy** — dozens of long `<path>`
  strings duplicated per water layer, per scene, always in the DOM
  regardless of viewport. That's real paint/parse cost for a background
  most visitors register as ambient motion, not detail. Went out with
  the scenes system above.
- **Everything is one 1,700-line HTML file**: CSS, JS, markup and content
  all interleaved, no separation between structure and copy. Every string
  a merchant would plausibly want to change (headline, price, product,
  review quote) is now a setting or a block field.
- **Hero pricing tiers, combo prices and bundle "you save" amounts are
  hand-typed strings** (`₹499 <s>₹897</s>`) that have no relationship to
  what's actually in the cart. In the hero, combos and bundles sections,
  price, compare-at price and saving are now computed from a referenced
  Shopify product, so they can't silently drift from what checkout charges.
- **No accessible names on decorative icon-only elements**, inconsistent
  heading levels (`h3`/`h4`/`h5` used for visual size, not document
  structure), and the reviews marquee had no pause affordance. Fixed:
  consistent `h3` inside each card-type component so document structure
  no longer depends on which section it's dropped into; `aria-hidden` on
  decorative stars/icons with a visually-hidden text equivalent for the
  rating; marquee pauses on hover **and** focus, and doesn't duplicate
  the track (for the seamless loop) or animate at all under
  `prefers-reduced-motion`.
- **Google Fonts loaded via `<link>` in `<head>`** — fine for a static
  prototype, but in a merchant's real theme that's a render-blocking
  request fighting the theme's own font strategy. Flagged, not fixed
  in this pass: the right fix is wiring `Outfit`/`Inter` through
  Dawn's native `font_picker` settings (with `font_face` + `swap`) so
  the theme controls loading once, not per-section. Noted under "with
  more time."

## What I built, and how

Five sections, one shared stylesheet (`purelane-base.css`, loaded once,
cached across sections) and one shared script (`purelane.js`):

1. **Hero** (`sections/purelane-hero.liquid`) — heading/subheading/CTAs
   as settings; up to three "stage" blocks (1/2/3-product scenes) each
   backed by real product references, with Product 1 driving the real
   price display; trust badges as
   repeatable blocks.
2. **Shop grid** (`sections/purelane-shop.liquid`) — a real collection
   (defaults to All), product count as a range setting, cards via the
   shared `purelane-product-card` snippet so shop/combos/bundles never
   duplicate card markup.
3. **Best combos** (`sections/purelane-combos.liquid`) — each combo is a
   real bundle product (price/compare-at/availability all native) plus
   up to three component products for the stack thumbnails. See
   `docs/metafields.md` for why this avoids a metaobject.
4. **Bundles** (`sections/purelane-bundles.liquid`) — pricing-tier
   cards as blocks (tag, qty, purchasable bundle product, feature list,
   optional preview images from real products). Genuine mix-and-match pricing at
   checkout needs a bundles/discount app or Shopify Function; this
   section is the merchandising entry point into that flow, same as
   the original's `href="#shop"` links.
5. **Reviews rail** (`sections/purelane-reviews.liquid`) — review
   blocks, marquee track duplicated once in JS for a seamless loop,
   static and unduplicated under reduced motion.

All five: work with zero blocks (show a plain-language empty state
instead of breaking), re-init correctly on `shopify:section:load` so
the theme editor doesn't need a full page reload to preview edits, and
share one `.pl-` prefixed class namespace so nothing here can collide
with Dawn's own CSS.

## What I'd do with more time

- Wire `Outfit`/`Inter` through theme `font_picker` settings instead of
  assuming Google Fonts are available, and audit real Core Web Vitals
  numbers on the dev store (Lighthouse + a live PageSpeed run) rather
  than reasoning about weight from the source file alone.
- Full `t:` locale-key wiring for every schema string (right now
  `locales/en.default.json` only stubs section names) so the theme is
  actually translatable, not just English-editable.
- An AJAX cart (fetch to `/cart/add.js` + a shared cart-count event)
  instead of the plain-form `POST /cart/add` the cards use now — that
  works today, but a full-page redirect on every add is not the
  experience a merchant running paid traffic wants.
- Visual QA pass at 375px / 768px / 1440px against the source file
  side-by-side, plus a real screen-reader pass (VoiceOver + NVDA), not
  just a static accessibility-tree read-through.
- The full-page "scenes" cinematic as an opt-in, section-agnostic
  layer (CSS `background-attachment: fixed` + `@scroll-timeline` where
  supported, no JS scroll listener) if the client wants the immersive
  version back.
