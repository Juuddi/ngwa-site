# No Girl Walks Alone — site

A rebuild of [nogirlwalksalone.com](https://nogirlwalksalone.com) (currently WordPress) on our Next.js site framework
(forked from `site-template`). Stack: Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript,
Tailwind CSS v4, shadcn/ui on Base UI.

## Where things live

- **Research:** `docs/research/live-site-report.md` (crawl of the live site, with screenshots and verbatim copy in
  `docs/research/copy/`) and `docs/research/wordpress-theme-report.md` (audit of the WordPress theme and its design brief).
- **Content data:** `lib/walks.ts` (weekly walk, upcoming dates, parking, route, FAQs, education walks), `lib/team.ts`,
  `lib/journal.ts`. Update the upcoming walks list in `lib/walks.ts` each week.
- **Brand:** tokens in `app/globals.css` (hot pink `#fe64c2`, berry, cream, charcoal, clay); Hawkins (licensed,
  `app/fonts/` + a TTF copy in `lib/fonts/` for OG images), DM Mono for eyebrows, Helvetica for body. Wrap a word in
  `<em>` inside a heading or paragraph for the pink signature emphasis.
- **Photos:** `public/photos/` (resized from the WordPress uploads, metadata stripped) and the hero drone clip in `public/video/`. `components/photo.tsx` frames them.
- **Redirects** from the old WordPress URLs are in `next.config.ts`.

## Getting started

```bash
npm install
npm run dev
```

Then follow [FORKING.md](./FORKING.md).

## Scripts

| Script              | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Dev server                                     |
| `npm run build`     | Production build                               |
| `npm run start`     | Serve the production build                     |
| `npm run lint`      | ESLint                                         |
| `npm run typecheck` | `tsc --noEmit`                                 |
| `npm run format`    | Prettier write (`format:check` to verify only) |
| `npm run spell`     | cspell over `app/`, `components/`, `lib/`      |

A pre-commit hook runs lint-staged (ESLint fix, Prettier, cspell) on staged files.

## Layout

```
app/            routes, layout, globals.css, OG images, icons, robots, sitemap, manifest, error pages, /plain
components/     site chrome (header, footer, nav link, theme toggle, page shell, page heading) and components/ui/
lib/            site.ts (config), nav.ts (page registry), og-card.tsx, og-fonts.ts, palette.ts, utils.ts
docs/           plans, specs, and recipes
proxy.ts        rewrites terminal user agents to /plain
```

## Environment

`NEXT_PUBLIC_SITE_URL` (optional) overrides the site URL. Leave it unset on Vercel: production uses the URL in
`lib/site.ts`, previews use their own deployment URL so canonicals and OG images point at the preview. Previews also
get a `robots.txt` that disallows everything.

## Caching

Cache Components is enabled. Nothing is cached unless you say so with `'use cache'` and `cacheLife()`, and route
segment configs like `revalidate` are not available. See [docs/recipes/cached-data.md](./docs/recipes/cached-data.md)
for the data-loader pattern.
