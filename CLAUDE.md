@AGENTS.md

# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project overview

A personal-site starter: Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4, shadcn/ui on Base UI,
TypeScript. Forked per site; `FORKING.md` is the checklist.

## Commands

- `npm run dev` — dev server
- `npm run build` — production build (also the main verification step)
- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`
- `npm run format` / `npm run format:check` — Prettier
- `npm run spell` — cspell over `app/`, `components/`, `lib/`

The pre-commit hook runs lint-staged: ESLint fix, Prettier, and cspell on staged files.

## Architecture

- **`lib/site.ts`** is the single config file: name, description, author, email, links, production URL. Everything
  else reads from it. Never hardcode the site name or URL elsewhere.
- **`lib/nav.ts`** is the page registry. One `NavEntry` per page drives the header, `<h1>`, `<title>`, description,
  og/twitter cards, OG image alt, sitemap, and the plain-text renderer. A page is `const page = navEntry('/x')` plus
  `export const metadata = navMetadata(page)`.
- **OG images** are `opengraph-image.tsx` files calling `renderOgImage()` from `lib/og-card.tsx`. Fonts come from
  `lib/og-fonts.ts`, glyph-subsetted and cached with `use cache`, so the images prerender at build.
- **`lib/palette.ts`** holds hex colors for places CSS variables can't reach (OG, icons, manifest, global-error).
- **`proxy.ts` + `app/plain/route.ts`** serve a plain-text site to curl/wget user agents.
- **Theming**: `next-themes` with the `dark` class. Tokens live in `app/globals.css` under `:root` and `.dark`.
- **Cache Components is on.** Do not export `revalidate`, `dynamic`, `fetchCache`, or `runtime` from routes. Cache
  data with `'use cache'` + `cacheLife()`; see `docs/recipes/cached-data.md`. Avoid `new Date()`/`Math.random()`
  in prerendered server code.

## Code style

- Prettier: single quotes, no parens on single arrow params, trailing commas (es5), 120 char width, 2-space indent.
- shadcn rules in `.claude/rules/` apply: semantic tokens, `gap-*` not `space-*`, `render` not `asChild` (Base UI),
  `nativeButton={false}` when a Button renders a link.
- Add words the spell checker should accept to `cspell.json`.

## Adding a page

Use the `new-page` skill, or by hand: add a `NavEntry` in `lib/nav.ts`, create `app/<slug>/page.tsx` and
`app/<slug>/opengraph-image.tsx` modeled on `app/about/`, then `npm run build`.
