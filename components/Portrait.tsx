'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from './MotionProvider';

const W = 300;
const H = 375;
const CELL = 3;
const FRAMES = 8;

export default function Portrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reduced } = useMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let cancelled = false;
    const frames: HTMLCanvasElement[] = [];

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;

      // 1) draw the source cover-fit into a working canvas and read luminance
      const work = document.createElement('canvas');
      work.width = W;
      work.height = H;
      const wc = work.getContext('2d');
      if (!wc) return;
      // Crop to head and shoulders: in the full seated shot the dark shirt,
      // trousers and sofa merge into one dense blob of dots. A 4:5 window
      // centred on the face keeps the glasses, hairline and jaw legible.
      const sw = img.width * 0.42;
      const sh = sw * (H / W);
      const sx = (img.width - sw) / 2;
      const sy = img.height * 0.03;
      wc.fillStyle = '#fff';
      wc.fillRect(0, 0, W, H);
      wc.filter = 'contrast(1.25) brightness(1.08)';
      wc.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
      wc.filter = 'none';

      let data: Uint8ClampedArray;
      try {
        data = wc.getImageData(0, 0, W, H).data;
      } catch {
        return;
      }

      const cols = Math.floor(W / CELL);
      const rows = Math.floor(H / CELL);
      const lums = new Float32Array(cols * rows);
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const px = Math.min(W - 1, gx * CELL + (CELL >> 1));
          const py = Math.min(H - 1, gy * CELL + (CELL >> 1));
          const i = (py * W + px) * 4;
          lums[gy * cols + gx] = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255;
        }
      }

      // Stretch contrast to the subject's own tonal range. A fixed linear map
      // (the old `(1 - lum) * 1.4`) saturates deeper skin tones to "fully dark"
      // and erases the face; percentiles of the non-background pixels keep
      // eyes, glasses, nose and jaw readable for every skin tone.
      const subject = Array.from(lums).filter((l) => l < 0.82).sort((a, b) => a - b);
      const pct = (p: number) => subject[Math.floor((subject.length - 1) * p)] ?? 0;
      const lo = pct(0.04);
      const hi = Math.max(lo + 0.05, pct(0.97));
      const dark = new Float32Array(cols * rows);
      for (let k = 0; k < lums.length; k++) {
        const l = lums[k];
        if (l >= 0.82) continue; // the white studio wall stays empty
        let d = (hi - l) / (hi - lo);
        d = d < 0 ? 0 : d > 1 ? 1 : d;
        dark[k] = 0.12 + d * 0.88;
      }

      // 2) pre-render the stipple frames (void bg, bone dots, jittered)
      for (let f = 0; f < FRAMES; f++) {
        const fc = document.createElement('canvas');
        fc.width = W;
        fc.height = H;
        const x = fc.getContext('2d');
        if (!x) continue;
        x.fillStyle = '#07090A';
        x.fillRect(0, 0, W, H);
        x.fillStyle = '#F2EDE3';
        for (let gy = 0; gy < rows; gy++) {
          for (let gx = 0; gx < cols; gx++) {
            const d = dark[gy * cols + gx];
            if (d < 0.06) continue;
            if (Math.random() > d * 1.25) continue;
            const r = Math.max(0.5, Math.min(CELL * 0.6, d * CELL * 0.8));
            const jx = (Math.random() - 0.5) * CELL * 0.85;
            const jy = (Math.random() - 0.5) * CELL * 0.85;
            x.beginPath();
            x.arc(gx * CELL + CELL / 2 + jx, gy * CELL + CELL / 2 + jy, r, 0, 6.2832);
            x.fill();
          }
        }
        frames.push(fc);
      }

      // 3) cycle
      let tick = 0;
      let idx = 0;
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(frames[idx], 0, 0);
      };
      draw();
      const loop = () => {
        if (cancelled) return;
        tick++;
        if (!reducedRef.current && tick % 7 === 0) {
          idx = (idx + 1) % frames.length;
          draw();
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    img.src = '/me.webp';

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      aria-label="Portrait of Solomon Olagoroye, rendered as a moving stipple"
      role="img"
      className="portrait-canvas"
    />
  );
}
