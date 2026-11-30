import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

// Shared Open Graph templates (1200x630). Night cards use Big Shoulders on
// black with the LED strip; day cards use Sporting Grotesque on paper with
// crop marks. Fonts load from local files at build time (Satori reads OTF/WOFF).

export const ogSize = { width: 1200, height: 630 };
const LED = '#46f57b';

async function fonts() {
  const [display, paper, prose] = await Promise.all([
    // literal paths so the build traces only these three files
    readFile(path.join(process.cwd(), 'node_modules/@fontsource/big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff')),
    readFile(path.join(process.cwd(), 'app/fonts/sporting-grotesque/SportingGrotesque-Regular.otf')),
    readFile(path.join(process.cwd(), 'node_modules/@fontsource/manrope/files/manrope-latin-500-normal.woff')),
  ]);
  return [
    { name: 'Display', data: display, weight: 900 as const, style: 'normal' as const },
    { name: 'Paper', data: paper, weight: 400 as const, style: 'normal' as const },
    { name: 'Prose', data: prose, weight: 500 as const, style: 'normal' as const },
  ];
}

/** Shrink long titles so they always fit the card. */
const fit = (title: string, big: number, small: number, limit: number) => (title.length > limit ? small : big);

export async function nightCard({ kicker, title, foot }: { kicker: string; title: string; foot: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px 72px',
          background: '#050605',
          color: '#eceae4',
          fontFamily: 'Prose',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26 }}>
          <span style={{ fontFamily: 'Display', fontSize: 34, textTransform: 'uppercase' }}>Femi Olagoroye</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'rgba(236,234,228,0.7)' }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: LED, boxShadow: `0 0 14px ${LED}` }} />
            {kicker}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Display',
            fontSize: fit(title, 150, 104, 22),
            lineHeight: 0.86,
            textTransform: 'uppercase',
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: 'rgba(236,234,228,0.7)', maxWidth: 1000 }}>{foot}</div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 8,
            background: LED,
            boxShadow: '0 0 40px 10px rgba(70,245,123,0.6)',
          }}
        />
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}

export async function dayCard({ kicker, title, foot }: { kicker: string; title: string; foot: string }) {
  const mark = 'rgba(11,11,12,0.5)';
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          padding: 40,
          background: '#e4e4e2',
          color: '#0b0b0c',
          fontFamily: 'Prose',
        }}
      >
        <div style={{ position: 'relative', display: 'flex', flex: 1 }}>
          {/* crop marks that run past the card's corners */}
          <div style={{ position: 'absolute', left: -24, right: -24, top: 0, height: 1, background: mark }} />
          <div style={{ position: 'absolute', left: -24, right: -24, bottom: 0, height: 1, background: mark }} />
          <div style={{ position: 'absolute', top: -24, bottom: -24, left: 0, width: 1, background: mark }} />
          <div style={{ position: 'absolute', top: -24, bottom: -24, right: 0, width: 1, background: mark }} />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
              padding: '44px 52px',
              background: '#f2f2f0',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#57575a' }}>
              <span>{kicker}</span>
              <span>{site.name}</span>
            </div>
            <div
              style={{
                display: 'flex',
                fontFamily: 'Paper',
                fontSize: fit(title, 96, 70, 34),
                lineHeight: 1,
                letterSpacing: '-0.06em',
                maxWidth: 1000,
              }}
            >
              {title}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#57575a' }}>
              <span>{foot}</span>
              <span>{site.url.replace(/^https?:\/\//, '')}</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
