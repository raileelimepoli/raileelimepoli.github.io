# Railee Policarpio | Personal Developer Portfolio

A responsive single-page personal portfolio built with React, Vite and Tailwind CSS.

The portfolio includes a responsive introduction, persistent light and dark themes, and an interactive project showcase. Browse featured work by category or search, open case-study details and explore additional coursework. The About, Skills, Education and Contact sections introduce my background, current interests and academic learning. The featured application previews use actual screenshots with sample data. Project and profile data are organized separately from the interface.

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
- `public/images/` — portrait and authentic application screenshots
- `tests/` — project data, filter and media tests
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment

## Deployment

The production build is generated in `dist/`. GitHub Actions builds and publishes the site to GitHub Pages after changes are merged into `main`. Select GitHub Actions as the Pages source in repository settings.

Live site: https://raileelimepoli.github.io/
