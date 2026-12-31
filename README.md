# Aura Beauty

Static e-commerce storefront for **Aura Beauty** built with Vite, React, TypeScript, and Tailwind CSS, featuring transparent INR (`₹`) pricing, interactive shade/size selectors, and a `localStorage`-persisted shopping bag.

## Editing Products & Prices

Update items, shades, sizes, ratings, and INR prices in `src/data/products.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

Do **not** set GitHub Pages to deploy directly from the repository root (`main / (root)`), because browsers cannot execute raw `/src/main.tsx` files (which causes a `text/html` MIME type error).

Instead:

1. Push this repository (including `.github/workflows/deploy.yml`) to GitHub.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the **Deploy to GitHub Pages** workflow under the **Actions** tab to finish — it runs `npm run build` (using `base: './'`) and publishes `./dist`.
