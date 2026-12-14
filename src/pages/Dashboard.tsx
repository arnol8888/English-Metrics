import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookA, Compass, PenLine } from 'lucide-react';
import { getUnit } from '../content';
import { useCourse } from '../lib/course';
import { lastUnitOf, placementOf } from '../store/progress';
import { useProgress } from '../store/progress';
import { nextRecommended, nextStep, STEP_LABEL, unitSteps } from '../lib/stats';
import { LevelChip, Stepper } from '../components/ui';
import { BluStage, TEACHER_NAME } from '../components/Slime';
import type { BluCue } from '../lib/bluVoice';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

let greeted = false;

/** The home screen: Blu's greeting and one clear next step. Charts and numbers live in "Mi progreso". */
export default function Dashboard() {
  const s = useProgress();
  const navigate = useNavigate();
  const course = useCourse();
  const lastId = lastUnitOf(s, course.lang);
  const placement = placementOf(s, course.lang);
  const last = lastId ? getUnit(lastId) : undefined;
  const unit = last && !s.units[last.id]?.passedAt ? last : nextRecommended(s.units, placement?.level, course.lang);
  // New to this course: nothing passed or started in it yet
  const isNew = !placement && !course.units.some((u) => s.units[u.id]);
  // Blu says hello out loud once each time the app opens
  const [hello] = useState<BluCue | undefined>(() => {
    if (greeted) return undefined;
    greeted = true;
    return isNew ? 'hello' : 'welcomeBack';
  });
  const name = s.settings.name ? `, ${s.settings.name}` : '';

  if (!unit) {
    return (
      <div className="page page-narrow home">
        <BluStage mood="happy" size={200} className="home-stage">
          <div className="teacher-hello">¡Felicidades{name}!</div>
          Aprobaste todos los temas de {course.info.name.toLowerCase()} que hay por ahora. Puedes repasar cualquier tema o el vocabulario cuando quieras.
        </BluStage>
        <div className="home-card card">
          <button className="btn btn-primary btn-lg home-go" onClick={() => navigate('/vocab')}>
            Repasar vocabulario <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  const level = course.getLevel(unit.level)!;
  const p = s.units[unit.id];
  const step = nextStep(unit, p);
  const stepId = step === 'done' ? 'lesson' : step;
  const go = () => navigate(`/unit/${unit.id}/${stepId}`);

  return (
    <div className="page page-narrow home">
      <BluStage mood="idle" size={200} tassel={level.color} className="home-stage" say={hello}>
        <div className="teacher-hello">
          ¡{greeting()}{name}!
        </div>
        {isNew ? (
          <>Soy {TEACHER_NAME}, tu maestro de {course.langName}. Te acompaño desde lo más básico hasta el nivel más avanzado. ¿Empezamos?</>
        ) : (
          <>Qué gusto verte. Hoy seguimos con <strong>{unit.titleEs}</strong>.</>
        )}
      </BluStage>

      <div className="home-card card glass rise" style={{ animationDelay: '.15s' }}>
        <div className="home-card-label">Tu misión de hoy</div>
        <div className="row" style={{ gap: 14 }}>
          <LevelChip id={level.id} color={level.color} size={48} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="small muted">Tu nivel: {level.id} · {level.nameEs}</div>
            <div className="home-unit">{unit.titleEs}</div>
          </div>
        </div>
        <Stepper steps={unitSteps(unit, p)} current={stepId} size="sm" />
        <div className="row" style={{ flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-lg home-go" onClick={go} autoFocus>
            {isNew ? 'Empezar la primera lección' : `Continuar: ${STEP_LABEL[stepId]}`} <ArrowRight size={18} />
          </button>
          {isNew && (
            <button className="btn btn-lg" onClick={() => navigate('/placement')}>
              <Compass size={18} /> Ya sé algo de {course.langName}: test de nivel
            </button>
          )}
        </div>
      </div>

      <div className="home-quick rise" style={{ animationDelay: '.3s' }}>
        <span className="muted small">¿Solo quieres practicar?</span>
        <button className="chip-btn" onClick={() => navigate('/practice/vocab')}>
          <BookA size={16} /> Vocabulario
        </button>
        <button className="chip-btn" onClick={() => navigate('/practice/grammar')}>
          <PenLine size={16} /> Gramática
        </button>
      </div>
    </div>
  );
}
