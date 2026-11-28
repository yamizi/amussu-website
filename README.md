# AMUSSU · Pisciculture de Tijghicht

Single-page website (FR/EN) for the AMUSSU project in the High Atlas and the field-visit report of 09/05/2026: the fish ponds, water tower, technical building, filling of the ponds, and the work on the spring.

Plain static HTML/CSS/JS, with no build step.

```
index.html               page (French text inline)
assets/css/style.css     styles (light + dark mode)
assets/js/main.js        FR/EN toggle (English dictionary), mobile menu, lightbox, scroll reveal
assets/img/              photos and partner logos taken from the report
assets/docs/             the full report (.docx)
```

## Before publishing

- **Contact**: replace the `[à compléter]` placeholders in the `#contact` section of `index.html` (search for `TODO`). The English version shows `[to be completed]` until you do.
- Check the photos: they come from the report, and one shows a child at the spring. Make sure you have consent to publish them.

## Publish on GitHub Pages

1. Create an empty repository on github.com (for example `amussu-website`).
2. From this folder:
   ```powershell
   git add .
   git commit -m "AMUSSU project website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/amussu-website.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
4. After about a minute the site is live at `https://<your-account>.github.io/amussu-website/`.

## Editing text

- French: edit `index.html` directly.
- English: edit the matching key in the `EN` object in `assets/js/main.js` (the key is the element's `data-i18n` attribute).
