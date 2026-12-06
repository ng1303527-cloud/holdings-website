# Northstar Holdings

A responsive holdings-company website built with React, TypeScript, and Vite. It includes a home page, portfolio filters, individual company profiles, an about page, and a contact form. Hash-based navigation works on GitHub Pages without server-side routing.

The Northstar brand and company profiles are illustrative sample content, not representations of actual businesses. Replace the sample company names, descriptions, contact email, and related copy before using the site as a real company website. The contact form opens a prefilled email draft and does not store or send submissions.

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

The deployment workflow is in `.github/workflows/static.yml`.
