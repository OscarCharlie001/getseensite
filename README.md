# Get Seen Site

Get seen on every screen. The website for getseensite.com: small businesses answer a few questions, add photos, and get a free one-page sample website in under a minute, then pay to have it finished and hosted.

## What's inside

- `index.html`, `styles.css`: the main site (Apple-like look)
- `app.js`: the step-by-step builder, AI help on each field, AI sample logos, address and map pin picker
- `generator.js`: builds the free sample site (cart, owner admin, socials, "Find us at" map card, "Website designed by getseensite.com" credit)
- `mascot.js`: the mascot whose eyes follow the cursor
- `vendor/`: GSAP 3.15.1 (with ScrollTrigger and SplitText) and Lenis 1.3.30
- `assets/`: favicon, link preview image, past work
- `robots.txt`, `sitemap.xml`: search engine crawling
- `llms.txt`, `llms-full.txt`, `index.md`: plain facts for AI search tools
- `vercel.json`: content types for those files

## Run it

It's a plain static site with no build step. Open `index.html` in a browser, or serve the folder with any static host (Vercel, Netlify, GitHub Pages).

Samples, orders and admin changes are stored in the visitor's browser only for now. Real accounts, orders and payments need a database and a payment provider.
