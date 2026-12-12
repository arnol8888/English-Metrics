/**
 * App-wide motion: a soft light that follows the pointer on cards, a gentle 3D tilt on
 * clickable cards, a ripple where you click, and sections that rise in as you scroll.
 * Everything is skipped when the system asks for less motion or Ajustes is set to "Suaves".
 */

const GLOW = '.card, .unit-row, .option, .mode-card, .flashcard';
const TILT = '.card-hover, .mode-card';
const RIPPLE = '.btn, .option, .chip-btn, .token, .segmented button, .theme-toggle';
const REVEAL = '.lesson-section, .reveal';

const calm = () =>
  document.documentElement.dataset.motion === 'soft' ||
  !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

let started = false;

export function startMotion(): void {
  if (started || typeof window === 'undefined') return;
  started = true;

  // Pointer light and tilt
  let frame = 0;
  let last: PointerEvent | null = null;
  let tilted: HTMLElement | null = null;
  const untilt = () => {
    if (!tilted) return;
    tilted.style.removeProperty('--rx');
    tilted.style.removeProperty('--ry');
    tilted.classList.remove('tilting');
    tilted = null;
  };
  const paint = () => {
    frame = 0;
    const e = last;
    if (!e || !(e.target instanceof Element)) return;
    const glow = e.target.closest<HTMLElement>(GLOW);
    if (glow) {
      const r = glow.getBoundingClientRect();
      glow.style.setProperty('--mx', `${e.clientX - r.left}px`);
      glow.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
    const tilt = calm() ? null : e.target.closest<HTMLElement>(TILT);
    if (tilt !== tilted) untilt();
    if (tilt) {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
      tilt.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
      tilt.classList.add('tilting');
      tilted = tilt;
    }
  };
  window.addEventListener(
    'pointermove',
    (e) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    },
    { passive: true },
  );
  document.addEventListener('pointerleave', untilt);

  // Ripple where you click
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (calm() || !(e.target instanceof Element)) return;
      const host = e.target.closest<HTMLElement>(RIPPLE);
      if (!host || (host as HTMLButtonElement).disabled) return;
      const r = host.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement('span');
      dot.className = 'ripple';
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      host.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove());
      setTimeout(() => dot.remove(), 900);
    },
    { passive: true },
  );

  // Sections rise in as they scroll into view
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
  );
  const watch = (root: ParentNode) => {
    root.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
      if (el.dataset.reveal) return;
      el.dataset.reveal = '1';
      if (calm()) el.classList.add('in');
      else io.observe(el);
    });
  };
  watch(document);
  new MutationObserver((list) => {
    for (const m of list) m.addedNodes.forEach((n) => n instanceof Element && watch(n.parentNode ?? n));
  }).observe(document.body, { childList: true, subtree: true });
}
