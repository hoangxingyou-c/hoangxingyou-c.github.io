# Charles Hoang: personal site

The source of [hoangxingyou-c.github.io](https://hoangxingyou-c.github.io), a one-page site about my work as a software engineer. Built with Vite, React and TypeScript, with plain CSS and no UI library.

## Run it

```sh
pnpm install
pnpm dev        # http://127.0.0.1:4340
pnpm build      # typecheck, then a static build in dist/
pnpm contrast   # checks every text colour against its background (4.5 to 1 or better)
```

## Versions

The same content is laid out in several ways, chosen in the address:

- `?v=` picks the layout: `full` (the front page), `short`, `work-first`, `card`, `cases`, `story`, `gallery`, `studio`
- `?look=` picks a look for the full layout: `paper`, `terminal`
- `?pick=1` shows a switcher for all of them

## Where things live

- `src/site.config.ts`: name, contact details and the resume file
- `src/content/`: all the words on the page, one file per section
- `src/components/`: one component per layout; styles are in `src/styles/`
- `scripts/contrast.mjs`: the colour contrast check

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist` to GitHub Pages.

`wrangler.jsonc` describes the same static build for Cloudflare Workers: build with `pnpm build`, deploy with `npx wrangler deploy`. Nothing in it runs on a server; it only serves the files in `dist`.
