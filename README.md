# YouCan Design Kit

Original, readable design system for YouCan stores. One small `loader.js` maps a store's domain to a design folder and loads its CSS and JS from the jsDelivr CDN. All code and designs here are written from scratch.

## Structure

```
loader.js                  domain -> design mapping, loads files from jsDelivr
designs/atelier/           men's design (ivory / ink / brass), live on souqexpresse
designs/cosmetics/         cosmetics design "Hidaya" (blush / cream / rose, rounded, circular category bubbles)
designs/kicks/             sneakers design "STRIDE" (sand / ink / burnt orange, motion-forward: ticker, full-screen menu, hero image with baked-in text, circular category slider, product page with the description under the order form and an image slider in the middle)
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
3. (Recommended) create a release tag `v1.2.1` and set `VERSION = "v1.2.1"`. jsDelivr caches `main`; a tag is stable. To refresh `main`, open `https://purge.jsdelivr.net/gh/sahou-agency/youcan-design-kit@main/loader.js`.
4. Check it opens: `https://cdn.jsdelivr.net/gh/sahou-agency/youcan-design-kit@v1.2.1/loader.js`.

## Install on a YouCan store

1. YouCan admin > Store > Themes (or Settings > Custom code / Scripts, depending on your plan) and open the theme code editor.
2. In `layout` / the main layout file, before `</body>`, add:
   ```html
   <script src="https://cdn.jsdelivr.net/gh/sahou-agency/youcan-design-kit@v1.2.1/loader.js"></script>
   ```
3. Add the store's hostname to `STORES` in `loader.js`, commit, tag a new version.
4. Edit `designs/atelier/config.js` for the client's brand, logo, menu links and WhatsApp number.
5. Reload the store. Unknown domains are ignored, so the loader is safe to add everywhere.

## Designs and stores

| Design | Look | Store |
| --- | --- | --- |
| `atelier` | men's, ivory / ink / brass, square corners | souqexpresse.youcan.store |
| `cosmetics` | beauty, blush / rose, soft and rounded | elitedxn.youcan.store |
| `kicks` | sneakers, sand / ink / burnt orange, animated | zkssshoes.youcan.store |

## Add a new design

Copy `designs/atelier` to `designs/<name>`, change the files, and map a store to `<name>` in `STORES`. Give each store a genuinely different look.

## Test locally

```
npx serve .         # in the repo folder
```
Open the store page with `?kit-base=http://localhost:3000/` to load your local files instead of the CDN, or open `test/index.html` through the server.

## Real products and real COD orders (v1.2+)

The demo themes no longer fake the order form. They use YouCan's own product template and express checkout, so orders are real and appear in the store's Orders.

- Product page: `templates/product.json` uses the theme's `single-product` section with the blocks title, price, description, variants and `buy_button`. `config/settings_data.json` sets `checkout_type` to `express`, which renders the native cash-on-delivery form (name, phone, address, city) and sends the order through the YouCan platform.
- Layout: `layout/theme.liquid` renders `head-config`, which loads the native scripts (`@youcan/js`, `component-product-form.js`) and `content_for_header`. Keep that line, or checkout stops working.
- Home page: product cards are read from the store's real products by slug (`all_products["slug"]`). If none of the slugs exist, the home shows the store's own first products instead, so a new store works without edits.
- The kit CSS in `designs/<name>/design.css` skins the native form, gallery, price and buttons. No JS is needed for checkout.
- `cod.js` is kept only for static landing pages without YouCan products. The demo themes do not use it.

## كيفاش تربط متجر جديد بتصميم (بالعربية، خطوات بسيطة)

1. فـ YouCan ديال المتجر الجديد: Store > Themes > Upload zip file، و پلودي ملف التيم ديال التصميم لي بغيتي (من Drive)، من بعد Activate.
2. حل هاد الصفحة فـ GitHub: https://github.com/sahou-agency/youcan-design-kit/blob/main/stores.txt
3. ضغط على أيقونة القلم (Edit this file).
4. زيد سطر جديد فالآخر: `newstore.youcan.store = Them3`
   - `Them1` = atelier (ملابس رجال)
   - `Them2` = cosmetics (تجميل)
   - `Them3` = kicks (أحذية رياضية)
5. ضغط على Commit changes، من بعد Commit changes مرة أخرى.
6. بعد حوالي 5 دقايق التصميم كيخدم على المتجر. ما كاين حتى ملف آخر تلمسو.

ملاحظات: كتب الدومين بلا https:// و بلا www. السطر لي كيبدا ب `#` تعليق. إلا ما بانش التصميم، تأكد بلي التيم مفعّل و أن الدومين مكتوب مزيان.

## Adopt a design on a new store (Sahou or any client)

1. Upload the design's theme zip as a new theme: admin > Store > Themes > Upload zip (`atelier-98-men-*.zip` or `hidaya-cosmetics-*.zip`, from the release assets or the archive). Do not overwrite the client's current theme.
2. Create the store's real products (name, price, images, category). Variants and options work through the native variants block.
3. Add one line to `stores.txt` (`client.youcan.store = Them1`) and commit. No release or theme rebuild is needed (needs a theme zip built for v1.4.0 or later; older themes use the built-in list).
4. Edit `designs/<name>/config.js` for the brand, logo, menu, WhatsApp number and announcement text.
5. Activate the theme. Place one test order, check it in Orders, then delete the test order.
6. Optional: to control which products appear on the home page, change the slug lists in `sections/hd-home.liquid` or `sections/atl-home.liquid`.

Currency is the store's own setting (Settings > Store > Currency). Prices follow it.

## Notes

- `hideSelectors` in `config.js` lists the theme's own header selectors. Check the real class names in the store's theme and adjust.
- Selectors for product cards in `design.js` target common class names; adjust to the theme.
- Respects `prefers-reduced-motion`.

License: MIT.
