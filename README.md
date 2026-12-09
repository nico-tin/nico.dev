# nico.dev

Personal portfolio of Nicolas Andrei Cervantes. Astro, static output, no runtime JavaScript framework.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Content

Every fact on the page lives in `src/data/profile.ts`. To show an email or LinkedIn link in the contact section, set `email` or `linkedin` there; they stay hidden while empty.

Project screenshots are in `src/assets/projects/` (captured from the live sites and repositories; the IskoHanap image is its logo because its live site requires a login).

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`. Set the repository variable `SITE_URL` (for example `https://nico.dev`), and `BASE_PATH` if the site is served from a sub-path such as `/nico.dev`.

## Design

See `PRODUCT.md` and `DESIGN.md`. The visual world is a darkroom contact sheet: an almost-black ground, off-white type, one neon pink (#FF2E93) with soft pink highlights, Anybody and Hanken Grotesk, and film-edge codes in JetBrains Mono.
