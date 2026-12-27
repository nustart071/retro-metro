# Retro Metro Drip

Online T-shirt shop. The business name is **Retro Metro Drip**; the folder is
"Retro Metro" and the repo is `retro-metro`. Static Astro site on GitHub Pages,
to be connected to Shopify later. See `README.md` for the file map and the
Shopify steps.

## Commands

- `npm run dev`: local site at http://localhost:4321
- `npm run build`: must pass before pushing

On Windows PowerShell, use `npm.cmd` if `npm` is blocked by the script policy.

## Publishing

- Pushing to `main` publishes to https://nustart071.github.io/retro-metro/.
  Work on a branch, and merge when the change should go live.
- The repo is public. Never commit secrets or a Shopify Admin API token.

## Conventions

- The site is served from `/retro-metro/`. Build every internal link with
  `url()` from `src/lib/shop.ts`; never hard-code a leading `/`.
- Pages get product data only through `src/lib/shop.ts`.
- All styles live in `src/styles/global.css`, using the color variables at the top.
- US English spelling, prices in USD.
- Artwork is original. Don't copy real transit agencies' logos or maps.

## Still placeholder

- "Searching for Something" is the owner's real design. The other products and
  the About text are samples; the footer says so, so update it as real ones go in.
- Print-size artwork stays in the local `artwork/` folder, never in Git. Only
  web-size copies go in `public/designs/`.
- Checkout is disabled until Shopify is connected.
- No shipping, returns, privacy or contact pages yet.
