# Railee Policarpio | Personal Developer Portfolio

A responsive single-page personal portfolio built with React, Vite and Tailwind CSS.

The foundation includes a responsive introduction, navigation, persistent light and dark themes, a reusable component structure and a GitHub Pages deployment workflow. Project and profile data are organized separately from the interface.

## Local development

Node.js 22.12 or later and npm are required.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run lint
npm test
npm run build
```

## Structure

- `src/components/` — reusable layout and presentation components
- `src/hooks/` — theme state and persistence
- `src/data/` — structured portfolio content and filtering helpers
- `tests/` — project data and filter tests
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment

## Deployment

The production build is generated in `dist/`. GitHub Actions builds and publishes the site to GitHub Pages after changes are merged into `main`. Select GitHub Actions as the Pages source in repository settings.

Intended site: https://raileelimepoli.github.io/
