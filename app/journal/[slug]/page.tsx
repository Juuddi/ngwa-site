import { ArrowLeftIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui/button';
import { getPost, posts } from '@/lib/journal';
import { isHidden, navEntry } from '@/lib/nav';
import { siteLocale, siteName } from '@/lib/site';

export function generateStaticParams() {
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<'/journal/[slug]'>): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const card = { title: `${post.title} — ${siteName}`, description: post.body[0].slice(0, 155) };
  return {
    title: post.title,
    description: card.description,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: 'article',
      siteName,
      locale: siteLocale,
      url: `/journal/${post.slug}`,
      publishedTime: post.date,
      ...card,
    },
    twitter: { card: 'summary_large_image', ...card },
  };
}

// Reading params inside <Suspense> keeps client navigation instant under Cache Components; every slug is in
// generateStaticParams, so the whole post is still prerendered at build time.
export default function PostPage({ params }: PageProps<'/journal/[slug]'>) {
  if (isHidden(navEntry('/journal'))) notFound();

  return (
    <Suspense>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: { params: PageProps<'/journal/[slug]'>['params'] }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={`Journal · ${post.displayDate}`} title={post.title} />
      <article className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-5 py-20 text-xl leading-relaxed md:py-28">
        {post.body.map((p, i) => (
          <p
            key={p}
            className={
              i === 0
                ? 'first-letter:float-left first-letter:mr-3 first-letter:font-heading first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-pink'
                : undefined
            }
          >
            {p}
          </p>
        ))}
        <div className="flex flex-wrap gap-3 border-t border-border pt-10">
          <Button size="xl" render={<Link href="/walk-with-us" />} nativeButton={false}>
            Walk with us this Wednesday
          </Button>
          <Button size="xl" variant="ghost" render={<Link href="/journal" />} nativeButton={false}>
            <ArrowLeftIcon /> All posts
          </Button>
        </div>
      </article>
    </>
  );
}
