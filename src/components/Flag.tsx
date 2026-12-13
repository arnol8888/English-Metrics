import { useId } from 'react';
import type { LearnLanguage } from '../store/progress';

/** Small round-cornered flags drawn in SVG, so they look the same on every Windows. */
export default function Flag({ lang, size = 28 }: { lang: LearnLanguage; size?: number }) {
  const uid = useId().replace(/:/g, '');
  const h = Math.round((size * 2) / 3);
  return (
    <svg className="flag" width={size} height={h} viewBox="0 0 60 40" aria-hidden>
      <defs>
        <clipPath id={`${uid}-r`}>
          <rect width="60" height="40" rx="7" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-r)`}>
        {lang === 'fr' ? (
          <>
            <rect width="20" height="40" fill="#1f4fbf" />
            <rect x="20" width="20" height="40" fill="#f4f6fb" />
            <rect x="40" width="20" height="40" fill="#e23b4a" />
          </>
        ) : (
          <>
            <rect width="60" height="40" fill="#1f3d8f" />
            <path d="M0 0 L60 40 M60 0 L0 40" stroke="#f4f6fb" strokeWidth="8" />
            <path d="M0 0 L60 40 M60 0 L0 40" stroke="#e23b4a" strokeWidth="3" />
            <path d="M30 0 V40 M0 20 H60" stroke="#f4f6fb" strokeWidth="12" />
            <path d="M30 0 V40 M0 20 H60" stroke="#e23b4a" strokeWidth="7" />
          </>
        )}
        <rect width="60" height="40" rx="7" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="2" />
      </g>
    </svg>
  );
}
