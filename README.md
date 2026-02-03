# Batter by Bella

A responsive, interactive bakery website for Batter by Bella – artisan pastries from the heart.

## Run locally

Open `index.html` in a browser, or use a local server:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000` (or the port shown).

## Features

- **Layout**: Hero, About, Products, Menu, Order CTA, Contact, Footer
- **Colours**: Cream, wheat, tan, brown, gold (warm bakery palette)
- **Typography**: Cormorant Garamond (display), Outfit (body)
- **Interactivity**: Smooth scroll, sticky header, mobile menu, product hover overlays, scroll-triggered animations, order form feedback, subtle hero parallax
- **Images**: Unsplash placeholders (replace with your own for production)

## Customisation

- **Colours**: Edit CSS variables in `:root` in `styles.css`
- **Copy**: Edit `index.html`
- **Images**: Replace Unsplash URLs in `styles.css` (`.hero-image`, `.about-image`, `.product-1/2/3`, `.menu-img-1/2/3`, `.order-cta-image`)
