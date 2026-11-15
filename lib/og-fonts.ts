import { cacheLife } from 'next/cache';

// Fetches a glyph-subsetted TTF from Google Fonts for use with next/og. The legacy User-Agent coaxes
// Google into serving TTF instead of WOFF2, which satori (the engine behind ImageResponse) can't decode.
// Passing `text` subsets the font to just those glyphs, so each image downloads a few KB, not the family.
const LEGACY_UA =
  'Mozilla/5.0 (Windows NT 6.1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/41.0.2228.0 Safari/537.36';

export async function loadGoogleFont(family: string, text: string, weight = 400, italic = false): Promise<ArrayBuffer> {
  'use cache';
  cacheLife('max');

  const axis = italic ? `ital,wght@1,${weight}` : `wght@${weight}`;
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:${axis}&text=${encodeURIComponent(text)}`;

  const css = await fetch(cssUrl, { headers: { 'User-Agent': LEGACY_UA } }).then(r => r.text());
  const match = css.match(/src:\s*url\((.+?)\)\s*format\(['"]?(truetype|opentype|woff)['"]?\)/);
  if (!match) throw new Error(`Could not parse font URL for ${family} (${axis})`);

  const res = await fetch(match[1]);
  if (!res.ok) throw new Error(`Failed to download font for ${family}: ${res.status}`);
  return res.arrayBuffer();
}
