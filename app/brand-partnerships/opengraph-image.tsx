import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-card';
import { navAlt, navEntry } from '@/lib/nav';

const page = navEntry('/brand-partnerships');

export const alt = navAlt(page);
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ title: page.title, description: page.description, label: page.path });
}
