import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/* 1200x630 link-preview picture in the studio colours, showing the page's own
   title. Fira Sans Condensed (OFL), cut down to Latin characters in assets/og. */

let fonts: Promise<{ name: string; data: Buffer; weight: 600 | 800; style: 'normal' }[]> | null = null;
function loadFonts() {
  fonts ??= Promise.all([
    readFile(join(process.cwd(), 'assets/og/FiraSansCondensed-ExtraBold.ttf')),
    readFile(join(process.cwd(), 'assets/og/FiraSansCondensed-SemiBold.ttf')),
  ]).then(([b, s]) => [
    { name: 'Fira', data: b, weight: 800 as const, style: 'normal' as const },
    { name: 'Fira', data: s, weight: 600 as const, style: 'normal' as const },
  ]);
  return fonts;
}

export async function ogCard({ kicker, title }: { kicker: string; title: string }) {
  const size = title.length > 70 ? 64 : title.length > 45 ? 76 : 88;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#FAF4DF', fontFamily: 'Fira', color: '#03200C' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, padding: '56px 72px 40px' }}>
          <div style={{ display: 'flex' }}>
            <div style={{ display: 'flex', background: '#FBDA26', border: '3px solid #03200C', borderRadius: 999, padding: '8px 22px', fontSize: 26, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
              {kicker}
            </div>
          </div>
          <div style={{ display: 'flex', marginTop: 34, fontSize: size, fontWeight: 800, lineHeight: 1.04, letterSpacing: -1.5, maxWidth: 1040 }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#204C39', borderTop: '8px solid #FBDA26', padding: '26px 72px', color: '#FAF4DF' }}>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 800 }}>
            Rachna Builds<span style={{ color: '#FBDA26' }}>.</span>
          </div>
          <div style={{ display: 'flex', fontSize: 28, fontWeight: 600 }}>rachnabuilds.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: await loadFonts(),
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400' },
    },
  );
}
