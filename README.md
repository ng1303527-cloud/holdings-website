# Northstar Holdings

A responsive holdings-company website built with React, TypeScript, and Vite. The company profile pages use hash-based navigation, so they work on GitHub Pages without requiring server-side routing.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Publish with GitHub Pages

1. Open the repository’s [Pages settings](https://github.com/ng1303527-cloud/holdings-website/settings/pages).
2. Under **Build and deployment**, set **Source** to **GitHub Actions** and save.
3. Push a commit to the `main` branch (or run **Deploy to GitHub Pages** from the Actions tab).
4. Once the workflow completes, the site will be available at **https://ng1303527-cloud.github.io/holdings-website/**.

The deployment workflow is in `.github/workflows/deploy.yml`.
