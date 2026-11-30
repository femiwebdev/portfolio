import { ImageResponse } from 'next/og';
import { site } from '@/content/site';
import { ledCells, R } from '@/components/LedName';

export const alt = `${site.name}: software engineer and graphic designer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Social preview: the LED name sign from the home page, on black, with the
// green strip of light along the bottom.
export default function OpengraphImage() {
  const { lit, off, w, h } = ledCells('Olagoroye');
  const scale = 1056 / w;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#050605',
          color: '#eceae4',
          padding: '64px 72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700 }}>Femi Olagoroye</div>
        <svg width={w * scale} height={h * scale} viewBox={`0 0 ${w} ${h}`}>
          {off.map((d, i) => (
            <circle key={`o${i}`} cx={d.x} cy={d.y} r={R} fill="rgba(236,234,228,0.08)" />
          ))}
          {lit.map((d, i) => (
            <circle key={`l${i}`} cx={d.x} cy={d.y} r={R} fill="#46f57b" />
          ))}
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: 'rgba(236,234,228,0.7)' }}>
          <span>Software engineer and graphic designer</span>
          <span>{site.location}</span>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 8,
            background: '#46f57b',
            boxShadow: '0 0 40px 10px rgba(70,245,123,0.6)',
          }}
        />
      </div>
    ),
    size,
  );
}
