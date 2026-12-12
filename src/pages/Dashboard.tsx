import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { getLevel, getUnit } from '../content';
import { useProgress } from '../store/progress';
import { nextRecommended, nextStep, STEP_LABEL, unitSteps } from '../lib/stats';
import { LevelChip, Stepper } from '../components/ui';
import { TEACHER_NAME, Teacher } from '../components/Slime';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

/** The home screen: Blu's greeting and one clear next step. Charts and numbers live in "Mi progreso". */
export default function Dashboard() {
  const s = useProgress();
  const navigate = useNavigate();
  const last = s.lastUnit ? getUnit(s.lastUnit) : undefined;
  const unit = last && !s.units[last.id]?.passedAt ? last : nextRecommended(s.units, s.placement?.level);
  const isNew = s.xp === 0 && !s.placement;
  const name = s.settings.name ? `, ${s.settings.name}` : '';

  if (!unit) {
    return (
      <div className="page page-narrow home fade-in">
        <Teacher mood="happy" size={150}>
          <div className="teacher-hello">¡Felicidades{name}!</div>
          Aprobaste todos los temas de A1 a C2. Puedes repasar cualquier tema o el vocabulario cuando quieras.
        </Teacher>
        <div className="home-card card">
          <button className="btn btn-primary btn-lg home-go" onClick={() => navigate('/vocab')}>
            Repasar vocabulario <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  const level = getLevel(unit.level)!;
  const p = s.units[unit.id];
  const step = nextStep(unit, p);
  const stepId = step === 'done' ? 'lesson' : step;
  const go = () => navigate(`/unit/${unit.id}/${stepId}`);

  return (
    <div className="page page-narrow home fade-in">
      <Teacher mood="happy" size={150}>
        <div className="teacher-hello">
          ¡{greeting()}{name}!
        </div>
        {isNew ? (
          <>Soy {TEACHER_NAME}, tu maestro de inglés. Te acompaño desde lo más básico hasta el nivel más avanzado. ¿Empezamos?</>
        ) : (
          <>Qué gusto verte. Hoy seguimos con <strong>{unit.titleEs}</strong>.</>
        )}
      </Teacher>

      <div className="home-card card">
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
              <Compass size={18} /> Ya sé algo de inglés: test de nivel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
