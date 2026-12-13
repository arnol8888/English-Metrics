import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { sfx } from '../lib/sfx';

type Geo = {
  top: number; // rail box, in px
  left: number;
  height: number;
  thumbTop: number; // thumb, relative to the rail
  thumbH: number;
  seen: number; // furthest point read, 0..1
  pos: number; // current position, 0..1
  more: boolean; // there is page left below the screen
};

const MIN_THUMB = 44;
const PAD = 10;

/**
 * An animated scroll bar for the main area. It replaces the plain scroll bar:
 * the glowing thumb shows where you are, the filled track shows how much of the
 * page you have already seen, a soft flow below the thumb says there is more,
 * and a bubble shows the percentage while you scroll.
 */
export default function ScrollRail() {
  const { pathname } = useLocation();
  const [geo, setGeo] = useState<Geo | null>(null);
  const [active, setActive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);
  const seen = useRef(0);
  const frame = useRef(0);
  const idle = useRef(0);
  const drag = useRef<{ y: number; scroll: number } | null>(null);

  const main = () => document.getElementById('main-scroll');

  const measure = useCallback((fromScroll = false) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const m = main();
      if (!m) return;
      const range = m.scrollHeight - m.clientHeight;
      if (range < 8) {
        setGeo(null);
        return;
      }
      const r = m.getBoundingClientRect();
      const height = r.height - PAD * 2;
      const thumbH = Math.max(MIN_THUMB, Math.round((m.clientHeight / m.scrollHeight) * height));
      const pos = Math.min(1, Math.max(0, m.scrollTop / range));
      // Remember the furthest scroll position, and turn it into "seen" with the
      // page's current size, so content that loads late doesn't skew it.
      const wasDone = seen.current >= range - 4;
      if (fromScroll) seen.current = Math.max(seen.current, m.scrollTop);
      const furthest = Math.max(seen.current, m.scrollTop);
      const seenRatio = Math.min(1, (furthest + m.clientHeight) / m.scrollHeight);
      if (fromScroll && !wasDone && seen.current >= range - 4) {
        setDone(true);
        sfx('tap');
      }
      setGeo({
        top: r.top + PAD,
        left: r.left + m.clientWidth,
        height,
        thumbTop: pos * (height - thumbH),
        thumbH,
        seen: seenRatio,
        pos,
        more: range - m.scrollTop > 40,
      });
      if (fromScroll) {
        setActive(true);
        window.clearTimeout(idle.current);
        idle.current = window.setTimeout(() => setActive(false), 1400);
      }
    });
  }, []);

  useEffect(() => {
    const m = main();
    if (!m) return;
    const onScroll = () => measure(true);
    const onChange = () => measure(false);
    m.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onChange);
    const ro = new ResizeObserver(onChange);
    ro.observe(m);
    const mo = new MutationObserver(onChange);
    mo.observe(m, { childList: true, subtree: true });
    return () => {
      m.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onChange);
      ro.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame.current);
      window.clearTimeout(idle.current);
    };
  }, [measure]);

  // A new page starts unread.
  useEffect(() => {
    seen.current = 0;
    setDone(false);
    setActive(false);
    measure(false);
    const t = window.setTimeout(() => measure(false), 600);
    return () => window.clearTimeout(t);
  }, [pathname, measure]);

  // Drag the thumb.
  const onThumbDown = (e: React.PointerEvent) => {
    const m = main();
    if (!m) return;
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, scroll: m.scrollTop };
    setDragging(true);
  };
  const onThumbMove = (e: React.PointerEvent) => {
    const m = main();
    if (!drag.current || !m || !geo) return;
    const range = m.scrollHeight - m.clientHeight;
    const per = range / Math.max(1, geo.height - geo.thumbH);
    m.scrollTop = drag.current.scroll + (e.clientY - drag.current.y) * per;
  };
  const onThumbUp = () => {
    drag.current = null;
    setDragging(false);
  };

  // Click on the track jumps there smoothly.
  const onTrackDown = (e: React.PointerEvent) => {
    const m = main();
    if (!m || !geo) return;
    const y = e.clientY - geo.top - geo.thumbH / 2;
    const ratio = Math.min(1, Math.max(0, y / Math.max(1, geo.height - geo.thumbH)));
    m.scrollTo({ top: ratio * (m.scrollHeight - m.clientHeight), behavior: 'smooth' });
  };

  // Wheel over the bar still scrolls the page.
  const onWheel = (e: React.WheelEvent) => main()?.scrollBy({ top: e.deltaY });

  if (!geo) return null;
  const pct = Math.round(geo.seen * 100);
  const bubbleTop = Math.min(geo.height - 30, Math.max(0, geo.thumbTop + geo.thumbH / 2 - 15));

  return (
    <div
      className={`scroll-rail${active ? ' is-active' : ''}${dragging ? ' is-dragging' : ''}${geo.more ? ' has-more' : ''}${geo.pos < 0.02 && geo.more ? ' at-start' : ''}${done ? ' is-done' : ''}`}
      style={{ top: geo.top, left: geo.left - 18, height: geo.height }}
      onWheel={onWheel}
    >
      <div className="rail-track" onPointerDown={onTrackDown} role="presentation">
        <div className="rail-seen" style={{ height: `${geo.seen * 100}%` }} />
        {geo.more && (
          <div
            className="rail-flow"
            style={{ top: geo.thumbTop + geo.thumbH + 4, bottom: 0 }}
          />
        )}
        <div
          className="rail-thumb"
          style={{ top: geo.thumbTop, height: geo.thumbH }}
          onPointerDown={onThumbDown}
          onPointerMove={onThumbMove}
          onPointerUp={onThumbUp}
          onPointerCancel={onThumbUp}
          role="scrollbar"
          aria-orientation="vertical"
          aria-valuenow={Math.round(geo.pos * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Desplazamiento de la página"
        >
          <i className="rail-grip" />
        </div>
      </div>
      <div className="rail-bubble" style={{ top: bubbleTop }} aria-live="polite">
        {done ? (
          <>
            <Check size={13} strokeWidth={3} /> Todo visto
          </>
        ) : (
          <>
            <b>{pct}%</b> visto
          </>
        )}
      </div>
    </div>
  );
}
