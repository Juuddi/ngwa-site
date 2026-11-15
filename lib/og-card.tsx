import { ImageResponse } from 'next/og';
import { loadGoogleFont } from '@/lib/og-fonts';
import { palette } from '@/lib/palette';
import { siteHost, siteName } from '@/lib/site';

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = 'image/png';

// Google Fonts family used on the cards. Change it with the fonts in app/layout.tsx.
const OG_FONT = 'Geist';

export type OgCardProps = {
  title: string;
  description?: string;
  /** Top-right label. Defaults to the site host. */
  label?: string;
};

// Every opengraph-image.tsx calls this, so the cards share one layout and one font load.
export async function renderOgImage({ title, description, label }: OgCardProps) {
  const corner = label ?? siteHost;
  const glyphs = [siteName, corner, title, description, siteHost].filter(Boolean).join('');
  const [regular, semibold] = await Promise.all([
    loadGoogleFont(OG_FONT, glyphs, 400),
    loadGoogleFont(OG_FONT, glyphs, 600),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 88px',
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: OG_FONT,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: palette.muted }}>
        <span>{siteName}</span>
        <span>{corner}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            display: 'flex',
            fontSize: 84,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </div>
        {description ? (
          <div style={{ display: 'flex', fontSize: 32, lineHeight: 1.3, color: palette.muted }}>{description}</div>
        ) : null}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 24, color: palette.muted }}>
        <div style={{ display: 'flex', width: 48, height: 3, backgroundColor: palette.fg }} />
        <span>{siteHost}</span>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: OG_FONT, data: regular, style: 'normal', weight: 400 },
        { name: OG_FONT, data: semibold, style: 'normal', weight: 600 },
      ],
    }
  );
}
