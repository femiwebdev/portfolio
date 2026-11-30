import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { site } from '@/content/site';

export const alt = `${site.name}: software engineer and graphic designer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Social preview: the portrait on the right, the name on the left, and the
// mint underglow running across the bottom like the light under the sofa.
export default async function OpengraphImage() {
  const portrait = await readFile(path.join(process.cwd(), 'app/icon.png'));
  const src = `data:image/png;base64,${portrait.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#07090a',
          color: '#f2ede3',
          padding: '72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1 }}>
          <div style={{ fontSize: 28, color: '#2be8ae', marginBottom: 24 }}>software engineer & graphic designer</div>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.9, letterSpacing: -3 }}>Olagoroye</div>
          <div style={{ fontSize: 64, fontWeight: 300, marginTop: 8, opacity: 0.9 }}>S. Oluwafemi</div>
          <div style={{ fontSize: 26, marginTop: 36, opacity: 0.6 }}>Code and craft from Abuja · femibuilds</div>
        </div>
        <img
          src={src}
          width={360}
          height={360}
          style={{ borderRadius: 24, alignSelf: 'center', boxShadow: '0 40px 80px -20px rgba(43,232,174,.55)' }}
          alt=""
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 10,
            background: 'linear-gradient(90deg, rgba(43,232,174,0), #2be8ae 30%, #5cffd2 70%, rgba(43,232,174,0))',
          }}
        />
      </div>
    ),
    size,
  );
}
