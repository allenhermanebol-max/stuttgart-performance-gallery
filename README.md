# Stuttgart Performance Gallery

An unofficial Porsche-inspired luxury automotive concept website built with Next.js,
TypeScript, Tailwind CSS, Framer Motion, Lenis and React Three Fiber.

This is a showcase/concept project only. It is not affiliated with Porsche AG, and it
does not use official Porsche logos or downloaded official media.

## Install

```bash
npm install
```

## Start Development

```bash
npm run dev
```

Open the local URL printed by Next.js, usually `http://localhost:3000`.

## Build

```bash
npm run build
```

Optional type check:

```bash
npm run typecheck
```

## Deploy To GitHub Pages

This project is configured for static GitHub Pages deployment through
`.github/workflows/deploy.yml`.

1. Push the repository to GitHub on the `main` branch.
2. In the GitHub repository, open `Settings` -> `Pages`.
3. Set `Build and deployment` to `GitHub Actions`.
4. The workflow publishes the generated `out/` directory.

For a repository named `stuttgart-performance-gallery`, the free public URL will be:

```text
https://<your-github-username>.github.io/stuttgart-performance-gallery/
```

For a custom domain, add it in `Settings` -> `Pages` -> `Custom domain` and point your
domain's DNS records to GitHub Pages.

## Media Sources

All project media and link research notes are documented in `MEDIA_SOURCES.txt`.
The website uses local generated assets from `public/media/` and does not hotlink
external images.

## Editing Links

External purchase/configuration links live in:

```text
components/BuyLinksSection.tsx
components/ModelShowcase.tsx
```

Each external link opens in a new tab and uses `rel="noopener noreferrer"`.

## Concept Notice

Footer text intentionally states that this is an unofficial concept website and not
affiliated with Porsche AG. Keep that disclaimer visible if the design is adapted.
