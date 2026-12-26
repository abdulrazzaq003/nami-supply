# Nami Supply — concept storefront

A self-contained luxury lifestyle e-commerce portfolio concept with an editorial homepage, six product entries, licensed lifestyle photography, detailed item modal, category/search/sort, saved items, add/remove and quantity controls, consistent cart subtotal and a clearly labelled simulated checkout. No third-party libraries, API keys, analytics, remote calls, payments, orders or data submission.

## Run

Open `index.html` directly or serve this directory with any static host. No installation/build step. All CSS, JavaScript and images are local. Cart and saved selections are in-memory and reset when the page is refreshed.

## Image provenance

All photographs used in this deliverable are locally stored, resized WebP assets sourced from individual photo pages marked free to use under the [Unsplash License](https://unsplash.com/license), verified on 26 December 2026. The photos are used illustratively for a fictional design concept; the photographers and depicted objects are not affiliated with Nami Supply. No stock image hotlinks are required at runtime.

| Local asset | Photographer | Source page |
| --- | --- | --- |
| hero.webp | Alef Morais | https://unsplash.com/photos/modern-living-room-with-beige-furniture-BRgyXJDJKBk |
| editorial.webp | Linus Belanger | https://unsplash.com/photos/a-lamp-sitting-on-top-of-a-dresser-next-to-a-chair-Sdx5RnYjNog |
| glass.webp | Valentin | https://unsplash.com/photos/two-glass-tumblers-on-gold-surface-FN6fqCkX8A8 |
| lamp.webp | Melissa Huntsman | https://unsplash.com/photos/a-lamp-on-a-table-TdworOAShcA |
| blanket.webp | Salvador Godoy | https://unsplash.com/photos/waffle-blanket-on-bed-with-rug-VTo5kJ_CLqk |
| vase.webp | Md Ishak Rahman | https://unsplash.com/photos/a-decorative-light-green-ceramic-vase-on-white-xtFBmyGH8NI |
| tray.webp | Md Ishak Rahman | https://unsplash.com/photos/two-long-oval-wooden-serving-trays-on-a-white-background-MzJ6pzgLtC0 |
| cushion.webp | Denley Photography | https://unsplash.com/photos/a-black-and-white-striped-pillow-TWHdT8TVkA4 |


All product names, pricing and specifications are invented for the demo; no physical goods are listed for purchase. Do not treat prices or materials as actual retail offers.

## QA

JavaScript syntax checked with Node. Mock DOM interaction assertions cover initial product count, category filter, text search, adding items and correct subtotal, favorites filtering, demo checkout clearing the cart. Native dialogs, practical keyboard focus restoration, accessible button labels, status announcements and reduced-motion CSS are implemented. The full viewport/actual-browser rendering must also be checked where a browser is available.
