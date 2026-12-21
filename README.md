# Shree Raj Siliguri

Multi-page static website for **Shree Raj Siliguri** — Shree Raj Furniture (est. 2005) and Shree Raj Enterprises (est. 2006), authorised Nilkamal dealership / distributor in Siliguri, West Bengal. The visual design is a warm, homely furniture-showroom theme with linen backgrounds, serif headings and terracotta accents.

## Pages

- `index.html` — Home
- `catalogue.html` — All 185 Nilkamal product lines, filterable by `?type=` and `?q=`
- `about.html` — Family story and retail / institutional capability
- `contact.html` — WhatsApp quote builder, placeholder contact details, FAQ

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## Contact placeholder

Edit `WHATSAPP_NUMBER` in `assets/js/config.js` when the live WhatsApp number is confirmed. Until then the site uses `91XXXXXXXXXX`.

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` deploys on push to `main` and via **workflow_dispatch**. In the repository settings, set Pages source to **GitHub Actions**. Relative paths keep the site working at `https://aryan-lohia.github.io/shreerajsiliguri/` and on a custom domain.

Catalogue data lives in `assets/data/catalog.json` (185 verified product lines). Preview images in `assets/images/` are illustrative AI-generated visuals.
