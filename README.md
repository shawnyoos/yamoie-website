# YAMOIE website

The official static product website for **YAMOIE**, a WeChat Mini Program for on-device photo editing, built and operated by **YMITech**.

## Run locally

Open `index.html` directly in a browser, or serve this directory with any static server:

```sh
python3 -m http.server 8000
```

There is no build step, package manager, framework, external font, analytics, or third-party image dependency. The page uses plain HTML and CSS with a small vanilla JavaScript enhancement for the Mini Program code dialog. Without JavaScript or native dialog support, the entry links open the official PNG directly. Illustrations are decorative CSS artwork, not product screenshots.

## Visual direction

Inspired by [Papaya Tiltgrid from the Stringers style library](https://stringers.io/styles/?s=papaya-tiltgrid): a white canvas, bold sans-serif headings, a tilted collage wall, cobalt and raspberry artwork, and a single warm-gradient primary action in each section. The mobile-app reference is adapted to a responsive product website; all gallery art is drawn locally in CSS, not borrowed screenshots or stock photos. The original reference's fictional product, pricing, and metrics are not used.

## Deploy with GitHub Pages

In **Settings → Pages**, select **Deploy from a branch**, then the branch containing the website and **/ (root)**. The `.nojekyll` file preserves the plain static site without Jekyll processing.

Expected project URL: <https://shawnyoos.github.io/yamoie-website/>

## Files

- `index.html`: English landing page and product/company information.
- `styles.css`: Responsive layout and CSS-drawn illustrations.
- `script.js`: Opens and dismisses the native Mini Program code dialog.
- `favicon.svg`: Local vector site icon.
- `yamoie-miniprogram-code.png`: Official live Mini Program code downloaded from the WeChat backend. Keep the full image and white margin intact; do not recreate it as a generic QR code.
- `.nojekyll`: Static GitHub Pages marker.

Only public website files belong in this repository. The private YAMOIE Mini Program repository and its source code are separate and unchanged.

Contact: <shawnyang189@gmail.com>
