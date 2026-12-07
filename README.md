# YouCan Design Kit

Original, readable design system for YouCan stores. One small `loader.js` maps a store's domain to a design folder and loads its CSS and JS from the jsDelivr CDN. All code and designs here are written from scratch.

## Structure

```
loader.js                  domain -> design mapping, loads files from jsDelivr
designs/atelier/           men's design (ivory / ink / brass), live on souqexpresse
designs/cosmetics/         cosmetics design "Hidaya" (blush / cream / rose, rounded, circular category bubbles)
  config.js                brand, logo, menu, WhatsApp number, announcement text
  design.css               styles (RTL, Arabic)
  design.js                injects header, bottom-sheet menu, WhatsApp button, card reveal
  slider.js                product image slider (hand-rolled, swipe, pill pagination)
  cod.js                   cash-on-delivery order form (our own markup/style)
test/index.html, demo.html local test pages
```

## Publish

1. Repo: https://github.com/sahou-agency/youcan-design-kit (public, jsDelivr needs a public repo).
2. `GITHUB_USER` and `REPO` are already set in `loader.js`.
3. (Recommended) create a release tag `v1.1.0` and set `VERSION = "v1.1.0"`. jsDelivr caches `main`; a tag is stable. To refresh `main`, open `https://purge.jsdelivr.net/gh/sahou-agency/youcan-design-kit@main/loader.js`.
4. Check it opens: `https://cdn.jsdelivr.net/gh/sahou-agency/youcan-design-kit@v1.1.0/loader.js`.

## Install on a YouCan store

1. YouCan admin > Store > Themes (or Settings > Custom code / Scripts, depending on your plan) and open the theme code editor.
2. In `layout` / the main layout file, before `</body>`, add:
   ```html
   <script src="https://cdn.jsdelivr.net/gh/sahou-agency/youcan-design-kit@v1.1.0/loader.js"></script>
   ```
3. Add the store's hostname to `STORES` in `loader.js`, commit, tag a new version.
4. Edit `designs/atelier/config.js` for the client's brand, logo, menu links and WhatsApp number.
5. Reload the store. Unknown domains are ignored, so the loader is safe to add everywhere.

## Designs and stores

| Design | Look | Store |
| --- | --- | --- |
| `atelier` | men's, ivory / ink / brass, square corners | souqexpresse.youcan.store |
| `cosmetics` | beauty, blush / rose, soft and rounded | elitedxn.youcan.store |

## Add a new design

Copy `designs/atelier` to `designs/<name>`, change the files, and map a store to `<name>` in `STORES`. Give each store a genuinely different look.

## Test locally

```
npx serve .         # in the repo folder
```
Open the store page with `?kit-base=http://localhost:3000/` to load your local files instead of the CDN, or open `test/index.html` through the server.

## Slider and COD form

- Slider: list the theme's product-image containers in `gallerySelectors` (config.js). They become a rounded swipe slider with pill dots.
- COD form: put `<div data-atl-cod data-name="..." data-price="449" data-currency="د.م"></div>` on the product page (add `data-demo` on test stores: shows a "no real order" message). For real orders pass `onSubmit` to `AtelierCOD.mount` and connect it to the store's order API. This part is not wired by default and is untested against YouCan.

## Notes

- `hideSelectors` in `config.js` lists the theme's own header selectors. Check the real class names in the store's theme and adjust.
- Selectors for product cards in `design.js` target common class names; adjust to the theme.
- Respects `prefers-reduced-motion`.

License: MIT.
