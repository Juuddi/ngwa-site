'use client';

import { useEffect } from 'react';
import { palette } from '@/lib/palette';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

// Replaces the root layout when it crashes, so globals.css and the design system may be unavailable.
// Inline styles only.
export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          background: palette.bg,
          color: palette.fg,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <div style={{ maxWidth: '32rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h1 style={{ fontSize: '2rem', margin: 0, fontWeight: 600 }}>Something went wrong</h1>
          <p style={{ color: palette.muted, margin: 0 }}>The app crashed before it could render. Try again.</p>
          {error.digest ? (
            <p style={{ color: palette.muted, margin: 0, fontSize: '0.875rem' }}>digest: {error.digest}</p>
          ) : null}
          <div>
            <button
              onClick={reset}
              style={{
                background: palette.fg,
                color: palette.bg,
                border: 0,
                padding: '0.5rem 0.875rem',
                fontFamily: 'inherit',
                fontWeight: 500,
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
            >
              Retry
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
