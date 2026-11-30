// A 5×7 LED dot-matrix sign, rendered as static SVG on the server. Every cell
// of the panel is drawn; lit cells glow in the green of the LED strip under
// the sofa in the portrait. On load the columns light left to right once,
// pure CSS (see .led in globals.css), and reduced motion shows it lit at once.

const GLYPHS: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '10001', '11001', '10101', '10011', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '10101', '01010'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

export const PITCH = 10; // distance between dot centres in SVG units
export const R = 3.6;

/** Lay out a string on the 5×7 grid: lit and unlit cell centres, plus the panel size. */
export function ledCells(text: string) {
  const chars = text.toUpperCase().split('');
  const cols = chars.length * 6 - 1; // 5 columns per glyph + 1 gap
  const lit: { x: number; y: number; c: number }[] = [];
  const off: { x: number; y: number }[] = [];
  chars.forEach((ch, i) => {
    const g = GLYPHS[ch] ?? GLYPHS[' '];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 6; col++) {
        const c = i * 6 + col;
        if (c >= cols) continue;
        const x = c * PITCH + PITCH / 2;
        const y = row * PITCH + PITCH / 2;
        if (col < 5 && g[row][col] === '1') lit.push({ x, y, c });
        else off.push({ x, y });
      }
    }
  });
  return { lit, off, w: cols * PITCH, h: 7 * PITCH };
}

export default function LedName({
  text,
  label,
  className = '',
  animate = true,
}: {
  text: string;
  /** accessible text; defaults to `text` */
  label?: string;
  className?: string;
  animate?: boolean;
}) {
  const { lit, off, w, h } = ledCells(text);

  return (
    <svg
      className={`led${animate ? ' led--boot' : ''} ${className}`}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label ?? text}
      preserveAspectRatio="xMinYMid meet"
    >
      <g className="led-off">
        {off.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={R} />
        ))}
      </g>
      <g className="led-on">
        {lit.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={R} style={{ animationDelay: `${300 + d.c * 22}ms` }} />
        ))}
      </g>
    </svg>
  );
}
