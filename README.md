# site-template

A Next.js starter for personal sites, carrying the SEO, metadata, OG image, and tooling conventions from
judi.solutions and trip.judi.solutions. Fork it, edit one file, deploy.

Stack: Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript, Tailwind CSS v4, shadcn/ui on
Base UI, `next-themes`. Deploys to Vercel with no configuration.

## What you get

- **One config file.** `lib/site.ts` holds the name, description, author, email, links, and production URL.
- **One page registry.** `lib/nav.ts` entries drive the header, page headings, `<title>`, descriptions, og/twitter
  cards, OG image alt text, the sitemap, and the plain-text renderer.
- **Full metadata.** `metadataBase`, title template, canonical, robots directives, referrer policy, Open Graph,
  Twitter cards, JSON-LD `Person` + `WebSite`, viewport theme colors.
- **Generated assets.** Per-route OG images from a shared card renderer with glyph-subsetted Google Fonts, an
  `apple-icon`, an SVG favicon, and a web manifest, all prerendered at build time.
- **SEO routes.** `robots.txt` that blocks preview deploys, `sitemap.xml` built from the page registry.
- **Error surfaces.** `not-found`, `error`, and a Tailwind-free `global-error`.
- **Terminal mode.** `curl https://your-site/about` returns plain text via `proxy.ts`.
- **Light/dark** with system detection, oklch tokens, and a reduced-motion guard.
- **Tooling.** Prettier, ESLint flat config, husky + lint-staged, cspell, exact-pinned dependencies.
- **Claude Code setup.** `CLAUDE.md`, `AGENTS.md`, shadcn rules and skill, a `new-page` skill, and the shadcn MCP
  server in `.mcp.json`.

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
