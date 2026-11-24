---
name: new-page
description: >-
  Add a page to this site: a NavEntry in lib/nav.ts, a route under app/<slug>/ with its page and OG image, and a
  verifying build. Use when the user asks to add, create, or scaffold a page or route.
argument-hint: '<slug> [title] [description]'
---

# New page

Every page is registered once in `lib/nav.ts` and built from two files. The header, `<title>`, description, og/twitter
cards, OG image alt, sitemap, and the plain-text renderer all follow from the entry; nothing else needs editing.

Heed `AGENTS.md`: this Next.js version may differ from training data. Check `node_modules/next/dist/docs/` before
using an API you have not seen in this repo. Cache Components is on, so do not export `revalidate`, `dynamic`, or
`runtime` from the new route.

## Step 1: Register the page

Add a `NavEntry` to `navItems` in `lib/nav.ts`, in the position it should appear in the header (or inside a group's
`entries` to put it in that dropdown):

```ts
{
  path: '/<slug>',
  label: '<slug>',            // header text
  title: '<Title>',           // <title>, <h1>, OG headline
  description: '<One sentence.>',
  changeFrequency: 'monthly', // sitemap hint
  priority: 0.8,
},
```

If the page should exist but stay out of the header, add it to `unlistedEntries` instead of `navItems`.

## Step 2: Page — `app/<slug>/page.tsx`

Copy `app/about/page.tsx`. Change the `navEntry('/<slug>')` path and the body. Keep `PageShell` and `PageHeading`
so the heading matches the metadata. Export `metadata = navMetadata(page)`.

## Step 3: OG image — `app/<slug>/opengraph-image.tsx`

Copy `app/about/opengraph-image.tsx` and change the `navEntry` path. Nothing else; the card renders from the entry.

For a dynamic `[slug]` route, export `generateStaticParams` from both the page and the image, await `params` in the
image's default export, and call `notFound()` for unknown slugs.

## Step 4: Optional plain-text extras

If the page has content worth showing in a terminal, add a `'/<slug>'` key to `extras` in `app/plain/route.ts`.
Otherwise skip this; the route already renders the entry's title and description.

## Step 5: Verify

1. `npm run build` must prerender `/<slug>` and `/<slug>/opengraph-image` as static (○).
2. `npm run lint && npm run typecheck && npm run spell`.
3. Confirm the new URL appears in `.next/server/app/sitemap.xml.body` or in `/sitemap.xml` from `npm run start`.
4. Do not commit unless asked.
