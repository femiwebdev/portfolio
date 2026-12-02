import { ledCells, R } from './LedName';

// Plays once per full page load (the site layout persists, so moving between pages
// never replays it): the LED board spells FEMI, then the curtain lifts on a green
// horizon line. Pure HTML and CSS in the first response, so it fetches nothing and
// waits for nothing; the page loads underneath the whole time, the curtain ignores
// clicks, and the hero name is already flying in as it lifts. Off with reduced motion.
export default function Preloader() {
  const { lit, off, w, h } = ledCells('Femi');
  return (
    <>
      <div className="pl" aria-hidden="true">
        <svg className="pl-led" viewBox={`0 0 ${w} ${h}`}>
          <g className="led-off">
            {off.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={R} />
            ))}
          </g>
          <g className="led-on pl-on">
            {lit.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={R} style={{ '--d': `${80 + d.c * 16}ms` } as React.CSSProperties} />
            ))}
          </g>
        </svg>
      </div>
    </>
  );
}
