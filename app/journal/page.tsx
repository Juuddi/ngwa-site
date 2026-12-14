import { ArrowRightIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { posts } from '@/lib/journal';
import { isHidden, navEntry, navMetadata } from '@/lib/nav';

const page = navEntry('/journal');

export const metadata: Metadata = navMetadata(page);

export default function JournalPage() {
  if (isHidden(page)) notFound();

  return (
    <>
      <PageHero eyebrow="Notes from the trail" title={page.title}>
        <p className="max-w-xl text-lg text-cream/75">{page.description}</p>
      </PageHero>
      <Section>
        <ul className="flex flex-col border-t border-border">
          {posts.map(post => (
            <li key={post.slug}>
              <Link
                href={`/journal/${post.slug}`}
                className="group grid gap-4 border-b border-border py-10 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-10"
              >
                <time dateTime={post.date} className="eyebrow text-muted-foreground">
                  {post.displayDate}
                </time>
                <span className="flex flex-col gap-3">
                  <span className="font-heading text-3xl leading-tight transition-colors group-hover:text-berry md:text-5xl dark:group-hover:text-pink">
                    {post.title}
                  </span>
                  <span className="line-clamp-2 max-w-2xl text-lg text-muted-foreground">{post.body[0]}</span>
                </span>
                <ArrowRightIcon className="hidden size-7 text-pink transition-transform group-hover:translate-x-1 md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
