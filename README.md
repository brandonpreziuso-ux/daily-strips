# Daily Strips

Static site for Daily Strips oral supplement strips (Energy, Sleep, Health, Beauty).
No build step: open `index.html` in a browser.

- `index.html` home page (hero, scroll box-opening animation, tabbed shop)
- `energy.html`, `sleep.html`, `health.html`, `beauty.html` product pages: identical shells that set `window.PRODUCT`; all logic is in `product.js` (pricing tiers in `SUP`, CAD). `product.html#key` still works for old links
- Edit the shared nav/footer in every page shell if you change it
- `variety.html` + `variety.js` variety pack (all 4 products from `VARIETY.keys`; free gift text is `GIFT` in boxes.js)
- `policies.html` shipping, returns, privacy (placeholders)
- `boxes.js` product data, sticker art, logo, box and packet drawings
- `cart.js` cart drawer (localStorage; checkout not connected yet)
- `styles.css` all styles

Placeholders before launch: ingredient doses, prices/costs, reviews, policies, checkout, email signup.
