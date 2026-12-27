import { useEffect, useRef } from 'react';

/** True while the built HTML is being made; content that waits for a scroll shows in full there. */
export const onServer = typeof window === 'undefined';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Calls fn every frame, but only while the element is on screen and motion
// isn't paused. fn gets seconds since start and the frame length.
export function useFrame(ref: React.RefObject<HTMLElement | null>, paused: boolean, fn: (t: number, dt: number) => void) {
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    const el = ref.current;
    if (!el || paused) return;
    let raf = 0;
    let last = 0;
    let visible = false;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      cb.current(now / 1000, dt);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) {
        visible = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!e.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, paused]);
}
