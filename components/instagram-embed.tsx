'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

// Instagram's own post embed. The blockquote is the fallback link until embed.js swaps it for the iframe. The script
// loads once per page; each embed asks it to process again in case it mounted after the script ran.
export function InstagramEmbed({ url, className }: { url: string; className?: string }) {
  useEffect(() => {
    window.instgrm?.Embeds.process();
  }, [url]);

  return (
    <div className={cn('w-full [&_iframe]:!min-w-0 [&_iframe]:!rounded-3xl', className)}>
      <blockquote
        className="instagram-media !m-0 !w-full !max-w-none !min-w-0 rounded-3xl bg-card p-6 ring-1 ring-border"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
      >
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4">
          View this post on Instagram
        </a>
      </blockquote>
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onReady={() => window.instgrm?.Embeds.process()}
      />
    </div>
  );
}
