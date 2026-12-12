/**
 * Lets Blu's eyes follow the mouse pointer. One shared listener feeds every
 * Blu on screen, and each one updates two CSS variables on its own element,
 * so React never re-renders while the pointer moves.
 */
type Watcher = (x: number, y: number) => void;

const watchers = new Set<Watcher>();
let px = -1;
let py = -1;
let frame = 0;

function flush() {
  frame = 0;
  for (const w of watchers) w(px, py);
}

function onMove(e: PointerEvent) {
  px = e.clientX;
  py = e.clientY;
  if (!frame) frame = requestAnimationFrame(flush);
}

export function watchPointer(w: Watcher) {
  if (typeof window === 'undefined') return () => {};
  if (watchers.size === 0) window.addEventListener('pointermove', onMove, { passive: true });
  watchers.add(w);
  return () => {
    watchers.delete(w);
    if (watchers.size === 0) window.removeEventListener('pointermove', onMove);
  };
}

/** How far the eyes move toward a point, in SVG units, capped to a small circle. */
export function eyeOffset(cx: number, cy: number, x: number, y: number, max = 3.2) {
  const dx = x - cx;
  const dy = y - cy;
  const d = Math.hypot(dx, dy);
  if (!d) return { x: 0, y: 0 };
  const k = Math.min(1, d / 260) * max;
  return { x: (dx / d) * k, y: (dy / d) * k * 0.8 };
}
