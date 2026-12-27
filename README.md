# Retro Metro Drip

Online T-shirt shop built with [Astro](https://astro.build), deployed to GitHub Pages.

## Work on it

```
npm install
npm run dev
```

Then open http://localhost:4321. Every push to `main` rebuilds and publishes the site.

## Where things are

| What | File |
| --- | --- |
| Products, prices, collections (samples for now) | `src/data/products.ts` |
| The only place pages get product data from | `src/lib/shop.ts` |
| Browser cart | `src/lib/cart.ts` |
| T-shirt artwork | `src/components/Tee.astro` |
| Colors and layout | `src/styles/global.css` |

## Connecting Shopify later

Product data already follows the shape of Shopify's Storefront API: `handle`,
`title`, `variants`, and prices as `{ amount, currencyCode }`.

1. In `src/lib/shop.ts`, replace the sample data with Storefront API queries.
   Pages call only these functions, so they need little change.
2. Show Shopify product photos in place of the `Tee` drawings.
3. On the cart page, create a Shopify cart from the saved variant IDs and send
   the shopper to its `checkoutUrl`. Shopify then handles payment.

GitHub Pages serves static files only, so anything in the site is public. Use
only a **public** Storefront API token here, never an Admin API token. Product
changes made in Shopify appear after the next build.
