# mindus.now

Campaign site for the Caxton Works businesses. Static HTML, served by GitHub Pages.
Updates live in the `ups` array near the end of index.html (newest first). Public sources only.

## Adding an update
1. Open `index.html` on GitHub and click the pencil icon.
2. Find `const ups=[` and add a new line at the top of the list, in this shape:
   `["2026-12-14","On the ground","What happened, in one or two sentences.","https://link-to-the-public-source"],`
3. Click "Commit changes". The site updates within a couple of minutes.

The lists are also copied into the page as plain HTML, for search engines and link previews.
After editing an array, run `node tools/prerender.js` (needs Playwright) to refresh that copy.
If you skip it, visitors still see the new update; only the plain copy lags behind.

Rust texture: "Rust Coarse 01" from Poly Haven (CC0), https://polyhaven.com/a/rust_coarse_01, resized and tinted.
