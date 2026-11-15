import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-card';
import { navAlt, homeEntry } from '@/lib/nav';

export const alt = navAlt(homeEntry);
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ title: homeEntry.title, description: homeEntry.description });
}
