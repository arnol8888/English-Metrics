/** Deterministic PRNG (mulberry32) so a question keeps the same option order while on screen. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function shuffle<T>(items: readonly T[], rnd: () => number = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Shuffle but make sure the result differs from the original order when possible. */
export function shuffleDifferent<T>(items: readonly T[], rnd: () => number = Math.random): T[] {
  if (items.length < 2) return items.slice();
  for (let tries = 0; tries < 8; tries++) {
    const s = shuffle(items, rnd);
    if (s.some((v, i) => v !== items[i])) return s;
  }
  const s = items.slice();
  [s[0], s[1]] = [s[1], s[0]];
  return s;
}

export function sample<T>(items: readonly T[], n: number, rnd: () => number = Math.random): T[] {
  return shuffle(items, rnd).slice(0, n);
}
