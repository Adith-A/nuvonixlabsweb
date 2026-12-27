import { useEffect, useRef, useState } from 'react';
import { createGrass, HERO_HILLS, type Hill } from './grass';
import { useFrame } from './useMotion';

export type Pointer = { x: number; y: number; used: boolean };

// A live strip of grass along the bottom of `host`. The gust follows the
// pointer across the host; on touch screens it drifts by itself.
export default function GrassField({ host, paused, hills = HERO_HILLS, className = '', onFrame }: {
  host: React.RefObject<HTMLElement | null>;
  paused: boolean;
  hills?: Hill[];
  className?: string;
  onFrame?: (p: Pointer) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const grass = useRef<ReturnType<typeof createGrass>>(null);
  const [plain, setPlain] = useState(false);
  const [restored, setRestored] = useState(0);
  const speed = useRef({ slow: 0, level: 0, n: 0 });
  const fitRef = useRef(() => {});
  // Pointer target and smoothed values, all 0 to 1 across the host.
  const p = useRef({ tx: 0.5, ty: 0.4, x: 0.5, y: 0.4, gx: -9, gy: -9, used: false, wind: 0.5 });

  const draw = (time: number, sway: number) => {
    const s = p.current;
    grass.current?.draw({ time, wind: s.wind, sway, px: s.gx, py: s.gy });
  };

  useEffect(() => {
    const c = canvas.current!;
    const el = host.current!;
    grass.current = createGrass(c, hills);
    if (!grass.current) {
      setPlain(true);
      return;
    }
    const fit = () => {
      const w = c.offsetWidth;
      grass.current?.resize(w, c.offsetHeight, speed.current.level ? 1 : Math.min(window.devicePixelRatio || 1, w > 1700 ? 1 : 1.6));
      draw(1, 0);
    };
    fitRef.current = fit;
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    const lost = (e: Event) => {
      e.preventDefault();
      setPlain(true);
    };
    // Phones drop the graphics of background tabs, then hand them back.
    const back = () => {
      setPlain(false);
      setRestored((n) => n + 1);
    };
    c.addEventListener('webglcontextlost', lost);
    c.addEventListener('webglcontextrestored', back);
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      const g = c.getBoundingClientRect();
      const s = p.current;
      s.used = true;
      s.tx = (e.clientX - r.left) / r.width;
      s.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / Math.min(r.height, window.innerHeight)));
      s.gx = (e.clientX - g.left) / g.width;
      s.gy = 1 - (e.clientY - g.top) / g.height;
    };
    const leave = () => {
      p.current.gx = -9;
      p.current.gy = -9;
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      ro.disconnect();
      c.removeEventListener('webglcontextlost', lost);
      c.removeEventListener('webglcontextrestored', back);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      grass.current?.destroy();
      grass.current = null;
    };
  }, [host, hills, restored]);

  useFrame(canvas, paused, (t, dt) => {
    const s = p.current;
    // Slow device: first drop the resolution, then draw every other frame.
    const q = speed.current;
    q.slow = dt > 0.03 ? q.slow + 1 : Math.max(0, q.slow - 1);
    if (q.slow > 45 && q.level < 2) {
      q.level += 1;
      q.slow = 0;
      fitRef.current();
    }
    q.n += 1;
    s.x += (s.tx - s.x) * 0.08;
    s.y += (s.ty - s.y) * 0.08;
    // Two slow sines keep the grass alive when the pointer rests.
    const idle = 0.09 * (0.6 * Math.sin(t * 0.7) + 0.4 * Math.sin(t * 1.13 + 1));
    const target = s.used ? s.x + idle : 0.5 + 0.38 * Math.sin(t * 0.32) + idle;
    s.wind += (target - s.wind) * 0.06;
    if (q.level < 2 || q.n % 2) draw(t, 1);
    canvas.current!.style.transform = `translate3d(${(0.5 - s.x) * 2.4}rem, ${(0.5 - s.y) * 0.8}rem, 0)`;
    onFrame?.(s);
  });

  return (
    <>
      <canvas ref={canvas} className={`gx-grass ${className}`} hidden={plain} aria-hidden="true" />
      {plain && <div className={`gx-grass gx-grass-plain ${className}`} aria-hidden="true" />}
    </>
  );
}
