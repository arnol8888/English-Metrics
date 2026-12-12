import { useMemo, type CSSProperties } from 'react';

const COLORS = ['#7c5cff', '#3fb6ff', '#3ddc97', '#ffd66b', '#ff7fb0', '#9ae8ff'];

/**
 * A burst of confetti and stars, drawn with plain elements and CSS.
 * Change `fire` to play it again. Hidden when the system asks for less motion.
 */
export default function Burst({ fire, count = 34, spread = 1 }: { fire: number; count?: number; spread?: number }) {
  const bits = useMemo(() => {
    let s = fire * 9301 + 49297;
    const rnd = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: count }, (_, k) => {
      const angle = (k / count) * Math.PI * 2 + rnd() * 0.5;
      const dist = (110 + rnd() * 150) * spread;
      return {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist * 0.75 - 40 * spread,
        r: Math.round(rnd() * 720 - 360),
        c: COLORS[k % COLORS.length],
        d: 0.9 + rnd() * 0.6,
        delay: rnd() * 0.12,
        star: k % 5 === 0,
        w: 6 + rnd() * 6,
      };
    });
  }, [fire, count, spread]);

  if (!fire) return null;
  return (
    <div className="burst" key={fire} aria-hidden>
      {bits.map((b, k) => (
        <i
          key={k}
          className={b.star ? 'star' : ''}
          style={
            {
              '--x': `${b.x}px`,
              '--y': `${b.y}px`,
              '--r': `${b.r}deg`,
              '--c': b.c,
              '--d': `${b.d}s`,
              '--w': `${b.w}px`,
              animationDelay: `${b.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
