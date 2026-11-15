// Hex colors for the places CSS variables can't reach: OG images, generated icons, the manifest,
// the viewport theme-color, and global-error.tsx (which renders without globals.css).
// Keep these in step with the tokens in app/globals.css.
export const palette = {
  bgLight: '#ffffff',
  bg: '#0a0a0a',
  fg: '#fafafa',
  muted: '#9a9a9a',
  dim: '#5f5f5f',
  border: '#262626',
} as const;
