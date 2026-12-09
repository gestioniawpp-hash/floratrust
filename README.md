# AndesBloom Connect

B2B marketplace prototype for the commercialization and export of flowers from Ecuador, connecting flower farms and suppliers with international buyers. Trust is centered on mandatory document verification and bidirectional reputation.

This is a static, dependency-free implementation of the design in `design/andesbloom-connect/`.

## Stack

- Vanilla HTML5 + CSS3 + JavaScript
- No build step, no external dependencies, no CDNs
- System font stack only

## Structure

- `index.html` — semantic markup and all page content
- `styles.css` — design tokens (`:root` CSS variables) and component styles
- `app.js` — sample data, directory filtering, reviews, rating and validation logic

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```sh
python3 -m http.server 4173
# then open http://127.0.0.1:4173/
```

The directory filters, document-validation form and bidirectional rating are all client-side and work without a backend. Sample companies and reviews are illustrative demo data.
