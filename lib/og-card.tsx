import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cacheLife } from 'next/cache';
import { ImageResponse } from 'next/og';
import { loadGoogleFont } from '@/lib/og-fonts';
import { palette } from '@/lib/palette';
import { siteHost, siteName } from '@/lib/site';

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = 'image/png';

export type OgCardProps = {
  title: string;
  description?: string;
  /** Top-right label. Defaults to the site host. */
  label?: string;
};

// Hawkins is licensed and self-hosted, so it is read from disk (satori can't decode woff2, hence the TTF copy in
// lib/fonts/). DM Mono comes from Google Fonts for the small labels.

export async function loadBrandAssets(glyphs: string) {
  'use cache';
  cacheLife('max');

  const [hawkins, mono, logo] = await Promise.all([
    readFile(join(process.cwd(), 'lib/fonts/hawkins-regular.ttf')),
    loadGoogleFont('DM Mono', glyphs, 500),
    readFile(join(process.cwd(), 'public/ngwa-logo.png')),
  ]);
  return {
    hawkins: hawkins.buffer.slice(hawkins.byteOffset, hawkins.byteOffset + hawkins.byteLength) as ArrayBuffer,
    mono,
    logoSrc: `data:image/png;base64,${logo.toString('base64')}`,
  };
}

// Every opengraph-image.tsx calls this, so the cards share one layout and one font load.
export async function renderOgImage({ title, description, label }: OgCardProps) {
  const corner = (label ?? siteHost).toUpperCase();
  const { hawkins, mono, logoSrc } = await loadBrandAssets(`${siteName}${corner}${siteHost}`.toUpperCase());

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 80px',
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: 'Hawkins',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'DM Mono',
          fontSize: 22,
          letterSpacing: '0.2em',
          color: palette.pink,
        }}
      >
        <span>{siteName.toUpperCase()}</span>
        <span>{corner}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 760 }}>
          <div style={{ display: 'flex', fontSize: 92, lineHeight: 1.02 }}>{title}</div>
          {description ? (
            <div style={{ display: 'flex', fontSize: 32, lineHeight: 1.3, color: palette.muted }}>{description}</div>
          ) : null}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- satori renders plain img only */}
        <img src={logoSrc} width={220} height={220} alt="" />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: 'DM Mono', fontSize: 22 }}>
        <div style={{ display: 'flex', width: 64, height: 6, borderRadius: 3, backgroundColor: palette.pink }} />
        <span style={{ color: palette.muted, letterSpacing: '0.2em' }}>{siteHost.toUpperCase()}</span>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Hawkins', data: hawkins, style: 'normal', weight: 400 },
        { name: 'DM Mono', data: mono, style: 'normal', weight: 500 },
      ],
    }
  );
}
