'use client';

import { useMotion } from './MotionProvider';

// The prototype's dock also had device/notes/replay toggles — those were design
// -review scaffolding. In production we keep one genuine control: motion on/off,
// which both respects and can override the OS prefers-reduced-motion setting.
export default function Dock() {
  const { reduced, toggle } = useMotion();
  return (
    <div className="dock">
      <button type="button" onClick={toggle} aria-pressed={reduced ? 'true' : 'false'}>
        {reduced ? 'motion: off' : 'motion: on'}
      </button>
    </div>
  );
}
