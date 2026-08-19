# Bacca Bucci campaign site

A responsive, campaign-led footwear storefront built with semantic HTML, modern CSS, and lightweight JavaScript.

**Live site:** [https://vsaitanmai.github.io/Bacca-Bucci/](https://vsaitanmai.github.io/Bacca-Bucci/)

This is an independent frontend challenge concept. Product names, photography, prices, and outbound product links come from the Bacca Bucci store; no testimonials, customer counts, or performance claims were invented.

## Features

- Full-screen, autoplaying brand film with a local MP4 source
- Twelve-product editorial grid using official Bacca Bucci photography
- Responsive navigation and layouts for desktop, tablet, and mobile
- Accessible labels, reduced-motion support, and keyboard-friendly links
- Lightweight reveal and hover interactions without framework dependencies
- Looping EVOLVE commercial and structured footer navigation

## Assessment coverage

- Hero with a clear footwear value proposition and a primary “Explore the edit” call to action
- Twelve real products with local images and links to their official product pages
- Restrained motion: scroll reveal plus a single product-card hover treatment
- Verified at 390px mobile and 1440px desktop with no horizontal overflow
- Native light presentation with accessible labels and `prefers-reduced-motion` support
- Concise implementation rationale in [`DECISIONS.md`](./DECISIONS.md)

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
└── assets
    ├── media
    ├── products
    └── product-data.json
```

## Run locally

```sh
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080) in a browser.

## Technology

The site uses plain HTML, CSS, and JavaScript. No build step or package installation is required.
