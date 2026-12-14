# Lasani Plaza Online — Shopping Store Demo

A responsive, no-framework static shopping storefront for Lasani Plaza Online. It is designed for deployment on Vercel and uses plain HTML, CSS and JavaScript.

## Included

- Header with Login, Cart and three-line menu
- Search bar and category navigation
- Hero banner and category tiles
- Temporary product collection (Rs 699 demo prices)
- Product search, category filtering, sorting and load more
- Cart with quantity controls and subtotal (saved in browser localStorage)
- Favourites list (saved in browser localStorage)
- Login preview modal and customer-support preview
- Bottom navigation: Home, Shop, Favourites, Support and Profile
- Responsive mobile layout, subtle animations and reduced-motion support
- Custom LP favicon

## Important: demo vs production

This is a **front-end demo**, not a complete live-commerce backend. The cart and favourites work in the visitor's browser only. Login, customer accounts, stock management, order submission, delivery calculation, newsletter collection, refunds and online payments are not connected. Do not accept real customer orders or payments until these services have been implemented and tested.

## Run locally

Open `index.html` in a browser, or run a local static server from this directory, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Vercel

1. Create a new GitHub repository, for example `lasani-plaza-store`.
2. Upload all files and folders from this project to the repository root (`index.html`, `styles.css`, `script.js`, `assets/`).
3. In Vercel, choose **Add New → Project**, import that GitHub repository.
4. For this plain static site, choose **Other** if asked for a framework. Leave Build Command empty and set Output Directory to `.` if Vercel asks for it. There is no package install or build step.
5. Deploy and test the generated Vercel URL first.
6. Only after testing, add or move `lasaniplazaonline.shop` to this Vercel project using Vercel's Domains settings. Do not remove the domain from the current live project until the new deployment has been tested and you are ready to switch.

## Edit temporary products

Open `script.js` and edit the `products` array near the top. Each product has:

- `id`: unique numeric ID
- `name`: product title
- `category`: Beauty, Fashion, Jewellery, Kitchen, Home, Toys or Footwear
- `tag`: small product label
- `price`: price in PKR (currently 699 for demo)
- `image`: image URL (replace with your own product photo)
- `alt`: accessible image description

Replace all demo product names and images with accurate products from your shops before going live.

## Add customer support WhatsApp

In `script.js`, change:

```js
const SUPPORT_WHATSAPP = "";
```

to your official number in international format with digits only, e.g. `923001234567`. This demo currently shows a support preview rather than a connected support chat; a production WhatsApp link should be added and tested as part of launch configuration.

## Add your real logo

The current LP mark is a simple temporary brand mark. Replace `assets/favicon.svg` with your final favicon. Update the `.brand-mark` and `.brand-copy` in `index.html` if you want to use a full image logo in the header.
