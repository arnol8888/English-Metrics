import type { ReactNode } from 'react';
import { Lightbulb } from 'lucide-react';

/**
 * A tip box with a living light bulb: it switches on when the box appears, glows softly,
 * sends out little rays, and a ray of light sweeps across the box now and then.
 */
export default function Tip({ children, className = '', style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`tip tip-live ${className}`} style={style}>
      <span className="tip-bulb" aria-hidden>
        <span className="tip-halo" />
        <span className="tip-ray r1" />
        <span className="tip-ray r2" />
        <span className="tip-ray r3" />
        <Lightbulb size={17} strokeWidth={2.2} />
      </span>
      <div className="tip-text">{children}</div>
    </div>
  );
}
