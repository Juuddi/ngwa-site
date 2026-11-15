import { ImageResponse } from 'next/og';
import { loadBrandAssets } from '@/lib/og-card';
import { palette } from '@/lib/palette';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// The circular NGWA badge on warm cream.
export default async function AppleIcon() {
  const { logoSrc } = await loadBrandAssets('NGWA');

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: palette.bgLight,
      }}
    >
      <img src={logoSrc} width={156} height={156} alt="" />
    </div>,
    size
  );
}
