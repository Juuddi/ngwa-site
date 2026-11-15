import { ImageResponse } from 'next/og';
import { loadGoogleFont } from '@/lib/og-fonts';
import { palette } from '@/lib/palette';
import { siteName } from '@/lib/site';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// First letter of the site name on a dark tile. Swap for a brand mark if you have one.
export default async function AppleIcon() {
  const letter = siteName.trim().charAt(0).toUpperCase() || '•';
  const font = await loadGoogleFont('Geist', letter, 600);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: 'Geist',
        fontSize: 112,
        fontWeight: 600,
        letterSpacing: '-0.04em',
      }}
    >
      {letter}
    </div>,
    { ...size, fonts: [{ name: 'Geist', data: font, style: 'normal', weight: 600 }] }
  );
}
