'use client';

import Lenis from 'lenis';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type MotionCtx = { reduced: boolean; toggle: () => void };
const Ctx = createContext<MotionCtx>({ reduced: false, toggle: () => {} });
export const useMotion = () => useContext(Ctx);

export default function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(false);
  // ref mirror so the rAF loop reads the latest value without re-subscribing
  const reducedRef = useRef(false);
  reducedRef.current = reduced;

  // honour the OS preference on first paint
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.body.dataset.motion = reduced ? 'off' : 'on';
  }, [reduced]);

  useEffect(() => {
    const root = document.documentElement;

    const lenis = new Lenis({
      duration: 1.05,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    let vel = 0;
    let last = lenis.animatedScroll;
    let raf = 0;

    const frame = (time: number) => {
      lenis.raf(time);
      const cur = lenis.animatedScroll;
      const d = Math.abs(cur - last);
      last = cur;

      // velocity 0..1, normalised the same way as the prototype (delta / 55)
      if (!reducedRef.current) vel = Math.max(vel, Math.min(1, d / 55));
      vel *= 0.9;
      if (vel < 0.001) vel = 0;

      const r = reducedRef.current;
      root.style.setProperty('--vel', r ? '0' : vel.toFixed(3));
      root.style.setProperty('--mo', r ? '0' : '1');

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onPointer = (e: PointerEvent) => {
      root.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 100).toFixed(1) + '%');
      root.style.setProperty('--my', ((e.clientY / window.innerHeight) * 100).toFixed(1) + '%');
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      lenis.destroy();
    };
  }, []);

  return (
    <Ctx.Provider value={{ reduced, toggle: () => setReduced((v) => !v) }}>
      {children}
    </Ctx.Provider>
  );
}
