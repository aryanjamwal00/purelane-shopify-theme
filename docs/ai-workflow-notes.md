# AI workflow notes

## What I delegated

- Reading the 1,700-line prototype and extracting the design system
  (colour tokens, type scale, spacing, the exact CSS for `.card`,
  `.combo`, `.tier`, `.rcard`) into scoped, reusable classes.
- First-pass Liquid for each section: schema settings/blocks, the
  loop logic, and translating hardcoded prices into computed values
  off real product objects.
- Drafting these notes and the metafield documentation.

## Where it needed a human hand

- **Deciding what to cut, not just what to convert.** An agent will
  happily port a scroll-driven, cross-section "scenes" background
  literally if asked — it takes a judgment call to notice that system
  assumes a fixed section order and will break the moment a merchant
  reorders sections in the theme editor, and to decide that's worth
  redesigning rather than preserving. That's a spec-level call, not a
  code-level one.
- **The combo/bundle data model.** The natural first draft an agent
  reaches for is a metaobject with manually-entered price fields,
  because that's the generic "structured content" answer. Recognising
  that a combo *is* just a product, and that pointing the price
  display at that product's real fields is both less to build and
  impossible to desync from checkout, took a specific "what does this
  actually sell as in Shopify" read of the requirements, not just the
  file.
- **Anything I couldn't verify from the file alone** — actual Core Web
  Vitals numbers, real screen-reader behaviour, how this renders next
  to Dawn's own section spacing — isn't guessed at here; it's called
  out as unverified in the build notes rather than asserted.

## What I'd systematise for twenty more of these

- A standing "design-tokens extraction" pass that turns any prototype's
  `:root` variables and repeated class blocks into a scoped stylesheet
  automatically, since that first step is identical every time and is
  where most of the token-fidelity mistakes would otherwise creep in.
- A checklist run against every section before it's called done:
  renders with zero blocks, renders with one block, re-inits on
  `shopify:section:load`, has no bare `<h4>`/`<h5>` used for visual
  size instead of document structure, every icon-only or
  animation-only element has an accessible fallback.
- A short "what did you replace with real Shopify data, and why" note
  written *as each section is built*, not reconstructed afterward —
  it's much more accurate that way, and it's exactly what a reviewer
  needs to trust the code without re-deriving every decision.
