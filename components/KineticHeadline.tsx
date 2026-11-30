import type { ReactNode } from 'react';

type Variant = 'hero' | 'case' | 'about' | 'speed' | 'work' | 'lens';

/**
 * The signature element. Renders three stacked copies of the same text:
 * two colour channels (coral + mint) blended via mix-blend-mode:screen and
 * offset horizontally by scroll velocity, with the bone base on top. The
 * variable-font axes (weight/width/slant) and the channel offset are all
 * driven by the live --vel / --mo / --hv CSS vars — see globals.css .kinetic*.
 *
 * `hoverable` adds the .kinetic--hoverable modifier, whose :hover rule lifts
 * the local --hv so the split pulls open on pointer — the same pure-CSS
 * mechanism used by .project-row and .nf-num, no JS.
 */
export default function KineticHeadline({
  children,
  variant,
  hoverable = false,
  className = '',
}: {
  children: ReactNode;
  variant: Variant;
  hoverable?: boolean;
  className?: string;
}) {
  const classes = [
    'kinetic',
    `kinetic--${variant}`,
    hoverable ? 'kinetic--hoverable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <span aria-hidden="true" className="layer ghost a">
        {children}
      </span>
      <span aria-hidden="true" className="layer ghost b">
        {children}
      </span>
      <span className="layer base">{children}</span>
    </div>
  );
}
