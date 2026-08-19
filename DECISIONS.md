# Decisions

## 1. Data strategy

I used an editorial snapshot of the official Bacca Bucci best-seller collection instead of fetching store data in the visitor’s browser. The collection response was reviewed once, twelve visually distinct products were selected, and the relevant product images were stored locally. Source URLs, product handles, prices, descriptions, and image provenance remain in `assets/product-data.json`.

The rejected alternative was a runtime request to the store on every page load. That would add latency and make the experience dependent on CORS rules, rate limits, markup changes, and third-party availability. A local snapshot makes the GitHub Pages build deterministic while every “Shop the pair” action still leads to the official product page.

## 2. Time-limit trade-off

I prioritized the campaign sequence and responsive polish over a larger commerce feature set. The result is deliberately focused: one full-screen brand film, one twelve-product edit, one mini commercial, and one closing action. With a full week, I would add a generated product template, image variants selected with `srcset`, automated link checking, and performance budgets for the two videos. I would keep the visual hierarchy and restrained motion rather than adding more effects.

## 3. AI use and verification

AI tools assisted with code review, repetitive refactoring checks, and test scripting. I chose the concept, supplied the campaign videos, selected the products, and directed the layout and motion revisions. I personally checked the final copy and outbound links, confirmed that all displayed product images and both videos are local assets, and ran the page at 390px and 1440px. I also verified keyboard-accessible links, reduced-motion behavior, video loop attributes, zero missing product images, and zero horizontal overflow. No testimonials, user counts, awards, or partner logos were fabricated.
