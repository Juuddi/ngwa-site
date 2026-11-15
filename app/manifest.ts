import type { MetadataRoute } from 'next';
import { palette } from '@/lib/palette';
import { siteDescription, siteName } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: 'NGWA',
    description: siteDescription,
    start_url: '/',
    display: 'standalone',
    background_color: palette.bgLight,
    theme_color: palette.pink,
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
