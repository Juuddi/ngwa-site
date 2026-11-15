// Hex colors for the places CSS variables can't reach: OG images, generated icons, the manifest,
// the viewport theme-color, and global-error.tsx (which renders without globals.css).
// Keep these in step with the tokens in app/globals.css.
export const palette = {
  bgLight: '#f5efe6', // warm cream
  bg: '#2b2520', // warm charcoal
  fg: '#f5efe6',
  pink: '#fe64c2',
  berry: '#b8338f',
  clay: '#e8c9a8',
  muted: '#b9ab98',
  dim: '#7a6d60',
  border: '#4a4038',
} as const;
