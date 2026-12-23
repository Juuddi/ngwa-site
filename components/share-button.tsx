'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

// Opens the phone's share sheet. Browsers without one copy the message and link instead.
export function ShareButton({ text, url, children }: { text: string; url: string; children: React.ReactNode }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ text, url });
        return;
      } catch (error) {
        // Closing the share sheet is not an error.
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <>
      <Button size="xl" variant="onPink" onClick={share}>
        {status === 'copied' ? 'Link copied!' : children}
      </Button>
      <span role="status" className={status === 'failed' ? 'text-sm' : 'sr-only'}>
        {status === 'copied' ? 'Link copied' : status === 'failed' ? url : ''}
      </span>
    </>
  );
}
