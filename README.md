# landing-bose

A Vite‑based landing page recreation for the Bose product line, built as part of the **Web Technologies Lab 10** assignment.

## Project overview

- Scaffolded with **Vite 5** and **vituum** (Pug + SCSS support).
- SCSS follows the **@layer cascade architecture** with design‑token abstracts, utilities and a responsive 2/6/12 CSS grid.
- Images are generated as responsive AVIF/WebP/JPEG assets via the `scripts/generate-images.js` script.
- Pug components are organized under `src/components` (header, sections, footer, etc.).
- A minimal placeholder `subscribe` section is included because the original layout does not contain a dedicated subscription form.

## How to run locally

```bash
# install dependencies (already present in node_modules)
npm install

# start development server
npm run dev

# build for production
npm run build
```

## Deploy to GitHub Pages

The repository contains a CI workflow that builds the site and publishes the `dist/` folder to the `gh-pages` branch, which GitHub Pages serves from the `/landing-bose/` base path.

1. Push the repository to GitHub.
2. Enable **GitHub Pages** in the repository settings (source: `gh-pages` branch, folder `/`).
3. The workflow will run automatically on every push to `main`.

## Notes

- The `subscribe` component is a placeholder (see `src/components/sections/subscribe.pug`). It can be replaced by a real newsletter form if needed.
- All commits are kept small and focused to satisfy the instructor’s requirement for many granular commits.
