# Forking checklist

Copy or "Use this template", then:

1. **Rename.** In `package.json`, set `name`.
2. **Configure.** Edit `lib/site.ts`: `productionUrl`, `siteName`, `siteDescription`, `siteAuthor`, `siteEmail`,
   `siteLinks`, and `siteLocale`/`siteLanguage` if not English.
3. **Pages.** Edit the entries in `lib/nav.ts`, then add or remove route folders under `app/` to match. Each page is
   a `page.tsx` plus an `opengraph-image.tsx`; copy `app/about/` as the starting point.
4. **Fonts.** Change the `next/font/google` loaders in `app/layout.tsx` and `OG_FONT` in `lib/og-card.tsx`. Keep the
   CSS variable names, or update the `--font-*` mapping in `app/globals.css` too.
5. **Colors.** Edit the tokens in `app/globals.css`. Mirror the background hexes into `lib/palette.ts` so OG images,
   icons, the manifest, and the viewport theme color match.
6. **Icons.** Replace `app/icon.svg`. `app/apple-icon.tsx` renders the first letter of the site name; swap in a mark
   if you have one.
7. **Content.** Replace the placeholder copy in `app/page.tsx`, `app/about/page.tsx`, and `app/contact/page.tsx`.
8. **Spelling.** Add your name and any jargon to `cspell.json`.
9. **Verify.** `npm run build && npm run lint && npm run typecheck && npm run spell`. Then `npm run start` and check
   `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and `curl -A curl http://localhost:3000/`.
10. **Deploy.** Push to GitHub and import into Vercel. No environment variables are required.
11. **Clean up.** Delete `docs/plans/` and this file, or keep them for the record.

Grep for `example.com`, `Your Name`, `your-handle`, and `Site Name` before you ship; nothing should match.
