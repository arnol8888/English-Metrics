import { ArrowRight, BookOpen, Dumbbell, GraduationCap, Headphones, Lock } from 'lucide-react';
import type { CSSProperties } from 'react';
import { BluStage } from '../components/Slime';
import Flag from '../components/Flag';
import { useProgress } from '../store/progress';

const PLAN = [
  { level: 'A1', name: 'Principiante', color: '#3ddc97' },
  { level: 'A2', name: 'Elemental', color: '#3fb6ff' },
  { level: 'B1', name: 'Intermedio', color: '#7c5cff' },
  { level: 'B2', name: 'Intermedio alto', color: '#ff7fb0' },
  { level: 'C1', name: 'Avanzado', color: '#ffb84d' },
  { level: 'C2', name: 'Maestría', color: '#ff5c7a' },
];

const COMING = [
  { icon: GraduationCap, text: 'Lecciones de gramática paso a paso' },
  { icon: BookOpen, text: 'Vocabulario con su pronunciación escrita' },
  { icon: Headphones, text: 'La voz de Blu en francés' },
  { icon: Dumbbell, text: 'Ejercicios y exámenes por tema' },
];

/** French has no lessons yet: this page says so and shows what is coming. */
export default function FrenchHome() {
  const update = useProgress((s) => s.updateSettings);
  return (
    <div className="page home fr-home">
      <BluStage mood="think" size={190} className="home-stage" say="frenchSoon">
        <div className="teacher-hello">
          <Flag lang="fr" size={30} /> Francés
        </div>
        Estoy preparando el curso de francés. Muy pronto tendrá sus lecciones, de A1 a C2.
      </BluStage>

      <div className="home-card card fr-card">
        <div className="home-card-label">Lo que viene</div>
        <div className="fr-levels">
          {PLAN.map((p, k) => (
            <div key={p.level} className="fr-level" style={{ '--c': p.color, '--k': k } as CSSProperties}>
              <span className="fr-level-id">{p.level}</span>
              <span className="fr-level-name">{p.name}</span>
              <Lock size={13} className="fr-lock" />
            </div>
          ))}
        </div>
        <ul className="fr-coming">
          {COMING.map(({ icon: Icon, text }) => (
            <li key={text}>
              <Icon size={16} /> {text}
            </li>
          ))}
        </ul>
        <button className="btn btn-primary btn-lg" onClick={() => update({ language: 'en' })}>
          <Flag lang="en" size={22} /> Mientras tanto, estudiar inglés <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
