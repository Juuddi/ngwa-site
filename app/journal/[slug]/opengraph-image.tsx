import { getPost, posts } from '@/lib/journal';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og-card';
import { siteName } from '@/lib/site';

export const alt = `Journal — ${siteName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return posts.map(post => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return renderOgImage({ title: post?.title ?? 'Journal', description: post?.displayDate, label: '/journal' });
}
